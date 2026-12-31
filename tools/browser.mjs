// Shared by the browser checks: serves the generated site like the hosting does
// (compression, security headers) and starts the Chrome already installed.
import { createServer } from 'node:http';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';
import puppeteer from 'puppeteer-core';

export const root = resolve(process.argv[2] ?? 'public');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};
const headers = [...readFileSync('static/.htaccess', 'utf8').matchAll(/^Header always set (\S+) "([^"]+)"/gm)];

export const pages = readdirSync(root, { recursive: true })
  .map((name) => name.split(sep).join('/'))
  .filter((name) => name.endsWith('.html'))
  .map((name) => `/${name.replace(/(^|\/)index\.html$/, '$1')}`)
  .sort();
// Audience measurement: replaced or blocked in the checks, which must neither
// depend on that server nor send it anything.
export const AUDIENCE = 'https://stats.juliendelrio.fr';
export const latestPost = pages.filter((path) => /^\/\d{4}\//.test(path)).at(-1);

export async function serve() {
  const server = createServer((request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');
    let file = join(root, decodeURIComponent(pathname));
    if (pathname.endsWith('/')) file = join(file, 'index.html');
    if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) {
      response.statusCode = 404;
      file = join(root, '404.html');
    }
    for (const [, name, value] of headers) response.setHeader(name, value);
    const type = types[extname(file)] ?? 'application/octet-stream';
    response.setHeader('Content-Type', type);
    let body = readFileSync(file);
    if (/^text|xml/.test(type)) {
      body = gzipSync(body);
      response.setHeader('Content-Encoding', 'gzip');
    }
    response.setHeader('Content-Length', body.length);
    response.end(body);
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  return { origin: `http://localhost:${server.address().port}`, close: () => server.close() };
}

export function launch() {
  const executablePath = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
  ].find((path) => path && existsSync(path));
  if (!executablePath) throw new Error('Chrome not found: set CHROME_PATH');
  return puppeteer.launch({ executablePath, defaultViewport: null, ignoreDefaultArgs: ['--enable-automation'] });
}

export function finish(errors, message) {
  if (errors.length > 0) {
    console.error(errors.join('\n'));
    console.error(`${errors.length} error(s)`);
    process.exit(1);
  }
  console.log(message);
}
