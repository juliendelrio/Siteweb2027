// Lighthouse on a mobile: home page, latest post and CV.
// Usage: node tools/check-lighthouse.mjs [folder]
import lighthouse from 'lighthouse';
import { AUDIENCE, finish, latestPost, launch, serve } from './browser.mjs';

const MINIMUM = { performance: 95, accessibility: 100, 'best-practices': 100, seo: 100 };
const RUNS = 3; // The machine may be slow for a moment: a failed run is tried again.

// Our security policy stops Lighthouse from reading robots.txt, which
// tests/server/check-server.mjs checks.
const flags = { onlyCategories: Object.keys(MINIMUM), skipAudits: ['robots-txt'], logLevel: 'error', blockedUrlPatterns: [`${AUDIENCE}/*`] };

const errors = [];
const { origin, close } = await serve();
const browser = await launch();
for (const path of ['/', latestPost, '/cv/']) {
  let failures;
  for (let run = 1; run <= RUNS; run += 1) {
    const page = await browser.newPage();
    const { lhr } = await lighthouse(origin + path, flags, undefined, page);
    await page.close();
    const scores = Object.entries(MINIMUM).map(([id, minimum]) => ({ id, minimum, score: Math.round(lhr.categories[id].score * 100) }));
    const lcp = lhr.audits['largest-contentful-paint'].displayValue;
    const cls = lhr.audits['cumulative-layout-shift'].displayValue;
    console.log(`${path} ${scores.map(({ id, score }) => `${id} ${score}`).join(', ')}, LCP ${lcp}, CLS ${cls}`);
    failures = scores.filter(({ score, minimum }) => score < minimum).map(({ id, score, minimum }) => {
      const audits = lhr.categories[id].auditRefs.filter((ref) => ref.weight > 0 && (lhr.audits[ref.id].score ?? 1) < 0.9).map((ref) => ref.id);
      return `${path}: ${id} ${score}, expected ${minimum} (${audits.join(', ')})`;
    });
    if (lhr.runtimeError) failures.push(`${path}: ${lhr.runtimeError.message}`);
    if (failures.length === 0) break;
  }
  errors.push(...failures);
}
await browser.close();
close();
finish(errors, 'Lighthouse: every score reached');
