// Checks a server running the site: redirects, headers, cache, errors, password.
//
// Usage: node tests/server/check-server.mjs <host>
// CONNECT_TO=127.0.0.1 HTTP_PORT HTTPS_PORT: reach a local server instead of <host>
// BASIC_USER and BASIC_PASSWORD: the site is expected to require them
import http from 'node:http';
import https from 'node:https';
import { readFileSync } from 'node:fs';

const host = process.argv[2];
if (!host) throw new Error('missing host');
const { CONNECT_TO, HTTP_PORT = 80, HTTPS_PORT = 443, BASIC_USER, BASIC_PASSWORD } = process.env;
const origin = `https://${host}`;
const isMainHost = host === 'juliendelrio.fr';
const auth = BASIC_USER ? `${BASIC_USER}:${BASIC_PASSWORD}` : undefined;
const { posts, tags, images } = JSON.parse(readFileSync(new URL('./old-urls.json', import.meta.url), 'utf8'));

let count = 0;
const errors = [];
function expect(name, actual, expected) {
  count += 1;
  const matches = expected instanceof RegExp ? expected.test(actual ?? '') : actual === expected;
  if (!matches) errors.push(`${name}: got ${JSON.stringify(actual)}, expected ${expected}`);
}

function get(path, { secure = true, hostname = host, credentials = auth, headers = {} } = {}) {
  return new Promise((resolve, reject) => {
    const request = (secure ? https : http).request(
      {
        host: CONNECT_TO ?? hostname,
        port: secure ? HTTPS_PORT : HTTP_PORT,
        path,
        auth: credentials ?? undefined,
        servername: hostname,
        // Only the local test server uses a self-signed certificate.
        rejectUnauthorized: !CONNECT_TO,
        timeout: 15000,
        headers: { Host: hostname, 'User-Agent': 'Mozilla/5.0 (site checks)', ...headers },
      },
      (response) => {
        let body = '';
        response.setEncoding('latin1');
        response.on('data', (chunk) => (body += chunk));
        response.on('end', () => resolve({ status: response.statusCode, headers: response.headers, body }));
      },
    );
    request.on('timeout', () => request.destroy(new Error('timeout')));
    request.on('error', (error) => reject(new Error(`${path}: ${error.message}`)));
    request.end();
  });
}

async function redirects(from, to, options) {
  const response = await get(from, options);
  const name = `${options?.secure === false ? 'http ' : ''}${options?.hostname ?? ''}${from}`;
  expect(`${name} status`, response.status, 301);
  expect(`${name} target`, response.headers.location, origin + to);
}

if (auth) {
  const anonymous = await get('/', { credentials: null });
  expect('no password: status', anonymous.status, 401);
  expect('no password: X-Robots-Tag', anonymous.headers['x-robots-tag'], /noindex/);
  const renewal = await get('/.well-known/acme-challenge/test', { credentials: null, secure: false });
  // The hosting may answer these requests itself.
  expect('certificate renewal without password', String(renewal.status), /^(200|404)$/);
  expect('password file hidden', String((await get('/.htpasswd')).status), /^40[34]$/);
}

// Pages
const home = await get('/', { headers: { 'Accept-Encoding': 'gzip' } });
if (home.status !== 200) {
  // Everything else would fail for the same reason: show what came back.
  const names = ['server', 'content-type', 'location', 'www-authenticate', 'retry-after', 'x-robots-tag'];
  const shown = names.filter((name) => home.headers[name]).map((name) => `${name}: ${home.headers[name]}`);
  console.error([...errors, `home page of ${host}: got ${home.status}, expected 200`, ...shown].join('\n'));
  process.exit(1);
}
expect('home compression', home.headers['content-encoding'], 'gzip');
expect('home cache', home.headers['cache-control'], 'no-cache');
expect('home type', home.headers['content-type'], /^text\/html; ?charset=utf-8$/i);
expect('home X-Robots-Tag', home.headers['x-robots-tag'], auth ? /noindex/ : undefined);
for (const path of ['/articles/', '/conferences/', '/cv/', '/contact/', '/mentions-legales/', '/sitemap.xml', '/index.xml']) {
  expect(path, (await get(path)).status, 200);
}
// The pages online are the ones just generated, not those of a previous version.
for (const path of ['/', '/articles/', '/conferences/', '/cv/', '/contact/', '/mentions-legales/']) {
  const built = readFileSync(new URL(`../../public${path}index.html`, import.meta.url), 'latin1');
  expect(`${path} is the generated version`, (await get(path)).body === built, true);
}
const modified = home.headers['last-modified'];
// The hosting removes this date from HTML pages only: they are then sent in full.
if (CONNECT_TO) expect('home last modification date', modified, /GMT$/);
if (modified) {
  const fresh = await get('/', { headers: { 'If-Modified-Since': modified } });
  expect('home revalidation', fresh.status, 304);
}

// Headers, on a normal page and on an error page
const missing = await get('/this-page-does-not-exist/');
expect('404 status', missing.status, 404);
expect('404 page', missing.body, /Erreur 404/);
for (const [name, response] of [['home', home], ['404', missing]]) {
  expect(`${name} CSP`, response.headers['content-security-policy'], /default-src 'none'; script-src 'self' https:\/\/stats\.juliendelrio\.fr\/script\.js; .*frame-ancestors 'none'/);
  expect(`${name} CSP strict`, /unsafe/.test(response.headers['content-security-policy']), false);
  expect(`${name} nosniff`, response.headers['x-content-type-options'], 'nosniff');
  expect(`${name} frames`, response.headers['x-frame-options'], 'DENY');
  expect(`${name} referrer`, response.headers['referrer-policy'], 'strict-origin-when-cross-origin');
  expect(`${name} permissions`, response.headers['permissions-policy'], /camera=\(\)/);
}

// Assets
const page = (await get('/')).body;
for (const [name, pattern, type] of [
  ['CSS', /href="(\/css\/[^"]+)"/, /^text\/css/],
  ['font', /href="(\/fonts\/[^"]+)"/, /^font\/woff2/],
]) {
  const asset = await get(page.match(pattern)?.[1] ?? '/missing');
  expect(`${name} status`, asset.status, 200);
  expect(`${name} type`, asset.headers['content-type'], type);
  expect(`${name} cache`, asset.headers['cache-control'], /max-age=31536000, immutable/);
}

const script = await get((await get('/mentions-legales/')).body.match(/src="(\/js\/[^"]+)"/)?.[1] ?? '/missing');
expect('script status', script.status, 200);
expect('script type', script.headers['content-type'], /javascript/);
expect('script cache', script.headers['cache-control'], /max-age=31536000, immutable/);

const icon = await get(page.match(/<link rel="icon"[^>]* href="([^"]+)"/)?.[1] ?? '/missing');
expect('icon status', icon.status, 200);
expect('icon type', icon.headers['content-type'], 'image/png');
expect('icon cache', icon.headers['cache-control'], /max-age=31536000, immutable/);

// Posts, from the list to the page and its image
const list = (await get('/articles/')).body;
const post = list.match(/href="(\/\d{4}\/\d{2}\/\d{2}\/[^"]+\/)"/)?.[1] ?? '/missing/';
const builtPost = readFileSync(new URL(`../../public${post}index.html`, import.meta.url), 'latin1');
expect(`${post} is the generated version`, (await get(post)).body === builtPost, true);
await redirects(post.slice(0, -1), post);
const image = await get(list.match(/<img src="([^"]+)"/)?.[1] ?? '/missing');
expect('image status', image.status, 200);
expect('image type', image.headers['content-type'], 'image/webp');
expect('image cache', image.headers['cache-control'], /max-age=31536000, immutable/);
const feed = await get('/index.xml');
expect('feed holds the posts', feed.body.includes(`<link>https://juliendelrio.fr${post}</link>`), true);

// Files read by search engines and security researchers
const robots = await get('/robots.txt');
expect('robots.txt', robots.body, /Sitemap: https:\/\/juliendelrio\.fr\/sitemap\.xml/);
expect('robots.txt type', robots.headers['content-type'], /^text\/plain/);
const security = await get('/.well-known/security.txt');
expect('security.txt', security.body, /^Contact: https:/);
expect('security.txt still valid', Date.parse(security.body.match(/^Expires: (.+)$/m)?.[1]) > Date.now(), true);

// Hidden files, folder listing, former WordPress entry points
for (const path of ['/.htaccess', '/.deploy-target', '/.git/config', '/wp-login.php', '/wp-admin/', '/xmlrpc.php']) {
  const { status } = await get(path);
  expect(`${path} unreachable`, status === 403 || status === 404, true);
}
// Subfolders holding the sites. Asking for the preproduction password is fine too.
expect('/_site/ unreachable', (await get('/_site/')).status, 404);
for (const path of ['/_preprod/', '/_preprod/cv/', '/%5Fpreprod/']) {
  expect(`${path} unreachable`, String((await get(path)).status), auth ? /^404$/ : /^40[14]$/);
}
expect('/css/ listing', (await get('/css/')).status, 403);

// Canonical address, in a single redirect
await redirects('/cv', '/cv/');
await redirects('/cv/', '/cv/', { secure: false });
await redirects('/cv', '/cv/', { secure: false });
await redirects('/tag/ia/', '/articles/', { secure: false });
if (isMainHost) {
  await redirects('/cv/', '/cv/', { hostname: 'www.juliendelrio.fr' });
  await redirects('/tag/ia/', '/articles/', { hostname: 'www.juliendelrio.fr', secure: false });
}

// Former WordPress addresses
for (const tag of tags) await redirects(`/tag/${tag}/`, '/articles/');
await redirects('/tag/ia/feed/', '/articles/');
for (const path of ['/category/blog/', '/category/non-classe/', '/category/blog/page/2/', '/2025/', '/2025/11/', '/2025/11/20/']) {
  await redirects(path, '/articles/');
}
for (const path of ['/author/admin7878/', '/element_category/post_cards/', '/fusion_tb_category/footer/']) await redirects(path, '/');
for (const path of ['/feed/', '/feed', '/comments/feed/']) await redirects(path, '/index.xml');
for (const path of ['/sitemap_index.xml', '/wp-sitemap.xml', '/wp-sitemap-posts-post-1.xml']) await redirects(path, '/sitemap.xml');
await redirects('/?page_id=97', '/contact/');
await redirects('/?p=11', '/articles/');
for (const [id, path] of Object.entries(posts)) {
  await redirects(`/?p=${id}`, path);
  await redirects(`${path}feed/`, path);
  expect(path, (await get(path)).status, 200);
}
for (const [path, target] of Object.entries(images)) {
  await redirects(path, target);
  await redirects(path.replace(/(?:-scaled)?(\.[a-z]+)$/, '-300x200$1'), target);
  const shared = await get(target);
  expect(`${target} status`, shared.status, 200);
  expect(`${target} type`, shared.headers['content-type'], 'image/jpeg');
}
expect('unknown short link', (await get('/?p=99999')).status, 200);

if (errors.length > 0) {
  console.error(errors.join('\n'));
  console.error(`${errors.length} of ${count} checks failed on ${host}`);
  process.exit(1);
}
console.log(`${count} checks passed on ${host}`);
if (!modified) console.log('Note: the server gives no modification date for pages, so browsers download them on each visit.');
