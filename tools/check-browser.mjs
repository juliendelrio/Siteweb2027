// Opens every generated page in Chrome: accessibility (axe), keyboard, layout,
// third-party requests, cookies and page weight.
// Usage: node tools/check-browser.mjs [folder]
import { AxePuppeteer } from '@axe-core/puppeteer';
import { AUDIENCE, finish, latestPost, launch, pages, serve } from './browser.mjs';

const WIDTHS = [320, 390, 768, 1000, 1280];
const AXE_WIDTHS = [390, 1280];
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const MAX_WEIGHT = 300 * 1024; // first display, deferred images excluded
const TABS = 4;

const errors = [];
const { origin, close } = await serve();
const browser = await launch();

// Stands for the audience server. Its real script is not run here.
async function replaceAudience(page) {
  await page.setRequestInterception(true);
  page.on('request', (request) => {
    if (!request.url().startsWith(`${AUDIENCE}/`)) return request.continue();
    return request.respond({ status: 200, contentType: 'text/javascript', headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' }, body: '' });
  });
}

// Runs in the page. Smooth scrolling and deferred images are not at stake here.
const overflow = () => {
  const width = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth <= width) return null;
  const guilty = [...document.querySelectorAll('body *')].find((element) => element.getBoundingClientRect().right > width + 1);
  return guilty ? `${guilty.tagName.toLowerCase()}.${guilty.className}` : 'unknown element';
};

// Goes through the page with the Tab key: every link must take the focus, in
// the order of the page, and show it.
async function checkKeyboard(page, path) {
  const expected = await page.evaluate(() => {
    const visible = (element) => element.checkVisibility();
    window.targets = [...document.querySelectorAll('a[href], button, summary, [tabindex="0"]')].filter(visible);
    document.activeElement?.blur();
    return window.targets.length;
  });
  for (let index = 0; index < expected; index += 1) {
    await page.keyboard.press('Tab');
    const state = await page.evaluate((position) => {
      const element = document.activeElement;
      const style = getComputedStyle(element);
      const box = element.getBoundingClientRect();
      return {
        position: window.targets.indexOf(element),
        name: `${element.tagName.toLowerCase()} "${element.textContent.trim().slice(0, 40)}"`,
        wanted: window.targets[position].textContent.trim().slice(0, 40),
        outlined: style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 2,
        onScreen: box.bottom > 0 && box.top < innerHeight && box.right > 0 && box.left < innerWidth,
      };
    }, index);
    if (state.position !== index) {
      errors.push(`${path}: Tab ${index + 1} reaches ${state.name}, expected "${state.wanted}"`);
      return;
    }
    if (!state.outlined) errors.push(`${path}: no visible focus on ${state.name}`);
    if (!state.onScreen) errors.push(`${path}: focus out of the screen on ${state.name}`);
  }
}

async function checkPage(page, path) {
  const requests = new Map();
  let phase = 'first display';
  const onRequest = (request) => {
    const url = request.url();
    if (url === `${AUDIENCE}/script.js`) return;
    if (!url.startsWith(origin) && !url.startsWith('data:')) errors.push(`${path}: third-party request ${url}`);
  };
  const onResponse = (response) => {
    if (phase === 'first display') requests.set(response.url(), Number(response.headers()['content-length'] ?? 0));
    if (response.status() >= 400 && response.request().resourceType() !== 'document') {
      errors.push(`${path}: ${response.status()} for ${response.url()}`);
    }
  };
  const onConsole = (message) => {
    // The browser reports the 404 page itself as an error.
    if (message.type() === 'error' && path !== '/404.html') errors.push(`${path}: console: ${message.text()}`);
  };
  // Leave the previous page first: resizing it would load images counted here.
  await page.goto('about:blank');
  page.on('request', onRequest);
  page.on('response', onResponse);
  page.on('console', onConsole);

  // Twice the pixels: images are then as heavy as on a phone.
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.goto(origin + path, { waitUntil: 'networkidle0' });
  phase = 'after';
  const lazy = new Set(await page.$$eval('img[loading="lazy"]', (images) => images.map((image) => image.currentSrc)));
  const weight = [...requests].filter(([url]) => !lazy.has(url)).reduce((sum, [, size]) => sum + size, 0);
  if (weight > MAX_WEIGHT) errors.push(`${path}: ${Math.round(weight / 1024)} KB at first display`);

  const scripts = await page.$$eval('script:not([type="application/ld+json"])', (elements) => elements.map((element) => element.src));
  const allowed = path === '/mentions-legales/' ? 2 : 1; // the button to refuse the measurement
  if (scripts.length !== allowed || !scripts.includes(`${AUDIENCE}/script.js`)) errors.push(`${path}: unexpected scripts: ${scripts}`);
  const stored = await page.evaluate(() => document.cookie.length + localStorage.length + sessionStorage.length);
  if (stored > 0) errors.push(`${path}: cookie or local storage used`);

  for (const width of WIDTHS) {
    await page.setViewport({ width, height: 900 });
    const guilty = await page.evaluate(overflow);
    if (guilty) errors.push(`${path}: wider than the screen at ${width}px (${guilty})`);
    if (AXE_WIDTHS.includes(width)) {
      const { violations } = await new AxePuppeteer(page).withTags(AXE_TAGS).analyze();
      for (const { id, help, nodes } of violations) {
        errors.push(`${path}: ${id} at ${width}px: ${help} (${nodes.length}x, ${nodes[0].target.join(' ')})`);
      }
    }
  }
  // Text twice as large on a computer, as with the zoom of the browser.
  await page.setViewport({ width: 640, height: 450, deviceScaleFactor: 2 });
  const zoomed = await page.evaluate(overflow);
  if (zoomed) errors.push(`${path}: wider than the screen with a 200% zoom (${zoomed})`);

  await page.setViewport({ width: 1280, height: 900 });
  await checkKeyboard(page, path);
  page.off('request', onRequest);
  page.off('response', onResponse);
  page.off('console', onConsole);
  return weight;
}

const weights = new Map();
const queue = [...pages];
await Promise.all(
  Array.from({ length: TABS }, async () => {
    // One window each: the keyboard only works in the front tab.
    const context = await browser.createBrowserContext();
    const page = await context.newPage();
    await page.setBypassCSP(true); // axe is injected in the page
    await replaceAudience(page);
    for (let path = queue.shift(); path; path = queue.shift()) {
      try {
        weights.set(path, await checkPage(page, path));
      } catch (error) {
        errors.push(`${path}: ${error.message}`);
      }
    }
    await context.close();
  }),
);

// Three columns as soon as the panel offers 720px.
const page = await browser.newPage();
await replaceAudience(page);
for (const [width, columns] of [[768, 1], [890, 3], [1020, 3]]) {
  await page.setViewport({ width, height: 900 });
  await page.goto(`${origin}/articles/`);
  const found = await page.evaluate(() => {
    const list = [...document.querySelectorAll('main *')].find((element) => getComputedStyle(element).display === 'grid');
    return getComputedStyle(list).gridTemplateColumns.split(' ').length;
  });
  if (found !== columns) errors.push(`/articles/: ${found} columns at ${width}px, expected ${columns}`);
}

// With the security policy in force, nothing must be blocked.
page.on('console', (message) => errors.push(`security policy: ${message.text()}`));
for (const path of ['/', '/articles/', '/cv/', latestPost, '/mentions-legales/']) await page.goto(origin + path, { waitUntil: 'networkidle0' });
const sent = await page.evaluate((url) => fetch(url, { method: 'POST', body: '{}', headers: { 'Content-Type': 'application/json' } }).then((response) => response.ok, () => false), `${AUDIENCE}/api/send`);
if (!sent) errors.push('security policy: the audience server cannot be reached');

// Refusing the audience measurement, then accepting it again.
const choice = () => page.evaluate(() => [localStorage.getItem('umami.disabled'), document.querySelector('#audience-choice button').textContent].join());
for (const expected of [',Refuser la mesure', '1,Accepter la mesure', ',Refuser la mesure']) {
  const found = await choice();
  if (found !== expected) errors.push(`/mentions-legales/: audience choice is "${found}", expected "${expected}"`);
  await page.click('#audience-choice button');
}
await page.reload({ waitUntil: 'networkidle0' });
if ((await choice()) !== '1,Accepter la mesure') errors.push('/mentions-legales/: audience choice lost when the page is loaded again');

await browser.close();
close();
const [heaviest] = [...weights].sort((a, b) => b[1] - a[1]);
finish(errors, `${pages.length} pages checked in Chrome, no error. Heaviest: ${heaviest[0]}, ${Math.round(heaviest[1] / 1024)} KB`);
