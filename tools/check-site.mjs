// Checks the generated site: internal links, third-party requests, inline code,
// images, titles, descriptions, share tags and structured data.
// Usage: node tools/check-site.mjs [folder]
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const SITE = 'https://juliendelrio.fr';
// The only third-party resource allowed: our own audience measurement, with its privacy settings.
const AUDIENCE = /<script defer src="https:\/\/stats\.juliendelrio\.fr\/script\.js" data-website-id="[0-9a-f-]{36}" data-domains="juliendelrio\.fr,www\.juliendelrio\.fr" data-exclude-search="true" data-do-not-track="true"><\/script>/g;
const root = resolve(process.argv[2] ?? 'public');
const errors = [];

const files = readdirSync(root, { recursive: true })
  .map((name) => join(root, name))
  .filter((path) => statSync(path).isFile());
const pages = files.filter((path) => path.endsWith('.html'));
const html = new Map(pages.map((path) => [path, readFileSync(path, 'utf8')]));

if (pages.length === 0) errors.push('no HTML page found');

const urlOf = (path) =>
  `${SITE}/${relative(root, path).split(sep).join('/').replace(/(^|\/)index\.html$/, '$1')}`;

function fileFor(url) {
  const path = join(root, decodeURIComponent(url.pathname));
  if (url.pathname.endsWith('/')) return join(path, 'index.html');
  return path;
}

function checkTarget(source, value, base, isResource) {
  if (value.startsWith('data:')) return;
  let url;
  try {
    url = new URL(value, base);
  } catch {
    errors.push(`${source}: invalid URL "${value}"`);
    return;
  }
  if (url.origin !== SITE) {
    if (isResource) errors.push(`${source}: third-party resource "${value}"`);
    return;
  }
  const target = fileFor(url);
  if (!existsSync(target) || !statSync(target).isFile()) {
    errors.push(`${source}: broken link "${value}"`);
    return;
  }
  const id = decodeURIComponent(url.hash.slice(1));
  if (id && html.has(target) && !html.get(target).includes(`id="${id}"`)) {
    errors.push(`${source}: missing anchor "${value}"`);
  }
}

const unescape = (text) => text.replaceAll('&amp;', '&').replaceAll('&#43;', '+');

for (const [path, page] of html) {
  const source = relative(root, path);
  const base = urlOf(path);
  const measured = page.match(AUDIENCE)?.length ?? 0;
  if (measured !== 1) errors.push(`${source}: ${measured} audience script(s) with the expected settings`);
  const content = page.replace(AUDIENCE, '');
  for (const [, tag, attributes] of content.matchAll(/<([a-z][a-z0-9-]*)((?:\s+[^\s=>]+(?:="[^"]*")?)*)\s*\/?>/g)) {
    const attribute = (name) => attributes.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
    if (tag === 'img') {
      for (const name of ['width', 'height', 'alt']) {
        if (attribute(name) === undefined) errors.push(`${source}: image without ${name}: ${attribute('src')}`);
      }
    }
    if (attribute('style') !== undefined) errors.push(`${source}: inline style on <${tag}>`);
    if (/\son[a-z]+=/.test(attributes)) errors.push(`${source}: inline event handler on <${tag}>`);
    if (tag === 'style') errors.push(`${source}: inline <style>`);
    if (tag === 'script' && attribute('src') === undefined && attribute('type') !== 'application/ld+json') {
      errors.push(`${source}: inline <script>`);
    }
    const isLink = tag === 'a' || (tag === 'link' && /canonical|alternate/.test(attribute('rel') ?? ''));
    for (const name of ['href', 'src', 'poster']) {
      const value = attribute(name);
      if (value !== undefined) checkTarget(source, unescape(value), base, !isLink);
    }
    for (const candidate of attribute('srcset')?.split(',') ?? []) {
      checkTarget(source, unescape(candidate.trim().split(/\s+/)[0]), base, true);
    }
  }
}

// Search and sharing. The 404 page has no address of its own, and the next pages
// of the list share its description.
const seen = new Map();
for (const [path, content] of html) {
  const source = relative(root, path).split(sep).join('/');
  if (source === '404.html') continue;
  const meta = (name) => content.match(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`))?.[1];
  const values = { title: content.match(/<title>([^<]*)<\/title>/)?.[1] };
  if (!source.includes('/page/')) values.description = meta('description');
  for (const [name, value] of Object.entries(values)) {
    if (!value) errors.push(`${source}: missing ${name}`);
    const key = `${name} ${value}`;
    if (seen.has(key)) errors.push(`${source}: same ${name} as ${seen.get(key)}`);
    seen.set(key, source);
  }
  for (const rel of ['icon', 'apple-touch-icon']) {
    if (!content.includes(`<link rel="${rel}"`)) errors.push(`${source}: missing ${rel}`);
  }
  const titles = content.match(/<h1[\s>]/g)?.length ?? 0;
  if (titles !== 1) errors.push(`${source}: ${titles} h1 titles`);
  if (meta('robots') !== 'max-image-preview:large') errors.push(`${source}: wrong robots tag: ${meta('robots')}`);
  for (const name of ['og:title', 'og:description', 'og:image', 'og:image:alt']) {
    if (!meta(name)) errors.push(`${source}: missing ${name}`);
  }
  checkTarget(source, unescape(meta('og:image') ?? ''), urlOf(path), true);
  const data = [...content.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(([, text]) => JSON.parse(text)['@type']);
  const expected = source === 'index.html' ? 'Person' : /^\d{4}\//.test(source) ? 'BlogPosting,BreadcrumbList' : '';
  if (data.join() !== expected) errors.push(`${source}: structured data: got ${data}, expected ${expected}`);
}

for (const path of files.filter((name) => name.endsWith('.css'))) {
  const source = relative(root, path);
  const css = readFileSync(path, 'utf8');
  for (const [, url] of css.matchAll(/url\(\s*["']?([^"')]+)/g)) checkTarget(source, url, urlOf(path), true);
  if (/@import/.test(css)) errors.push(`${source}: @import left in CSS`);
}

// Images: WebP or AVIF only, except share images and site icons, without the metadata of the original file.
for (const path of files.filter((name) => /\.(jpe?g|png|gif|tiff?|bmp|webp|avif)$/i.test(name))) {
  const source = relative(root, path);
  const data = readFileSync(path);
  if (/\.webp$/i.test(path)) {
    for (let offset = 12; offset + 8 <= data.length; ) {
      const chunk = data.toString('latin1', offset, offset + 4);
      if (chunk === 'EXIF' || chunk === 'XMP ') errors.push(`${source}: metadata left in the image`);
      const size = data.readUInt32LE(offset + 4);
      offset += 8 + size + (size % 2);
    }
  } else if (/\.avif$/i.test(path)) {
    if (/Exif|application\/rdf\+xml/.test(data.toString('latin1'))) errors.push(`${source}: metadata left in the image`);
  } else if (/^partage\.jpg$/.test(path.split(sep).at(-1))) {
    if (/Exif\0|http:\/\/ns\.adobe\.com/.test(data.toString('latin1'))) errors.push(`${source}: metadata left in the image`);
  } else if (/^icon_hu_[0-9a-f]+\.png$/.test(path.split(sep).at(-1))) {
    if (/eXIf|tEXt|iTXt|zTXt/.test(data.toString('latin1'))) errors.push(`${source}: metadata left in the image`);
  } else {
    errors.push(`${source}: original image published`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  console.error(`${errors.length} error(s)`);
  process.exit(1);
}
console.log(`${pages.length} pages checked, no error`);
