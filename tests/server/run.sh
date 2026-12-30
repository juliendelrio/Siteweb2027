#!/usr/bin/env bash
# Serves public/ with a real Apache in Docker, then checks it.
# Same layout as the hosting: WordPress in www, the new site in subfolders,
# with the routing used before, then after the switch-over.
set -euo pipefail
cd "$(dirname "$0")/../.."

image="httpd@sha256:1d8c9f08f254f0c26dd44956602919754ee47cc82290f6ab57ea8b89ee9490fc" # 2.4
work="$(mktemp -d)"
trap 'docker rm -f site-test >/dev/null 2>&1 || true; rm -rf "$work"' EXIT
openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj "/CN=localhost" \
  -keyout "$work/key.pem" -out "$work/cert.pem" 2>/dev/null
chmod 644 "$work/key.pem"

root="$work/www"
mkdir "$root"
# As tools/deploy.sh leaves them on the server.
cp -R "${PROD_DIR:?folder produced by tests/deploy.test.sh}" "$root/_site"
cp -R "${PREPROD_DIR:?folder produced by tests/deploy.test.sh}" "$root/_preprod"
echo 'former WordPress' > "$root/index.php"
mkdir -p "$root/.well-known/acme-challenge" "$root/wp-content"
echo renewal > "$root/.well-known/acme-challenge/token"
echo upload > "$root/wp-content/upload.txt"

serve() {
  # Same rules as the real file below the routing, with example addresses.
  sed 's#/home/SFTP_USER/#/home/test/#' "$1" | cat - /dev/fd/3 > "$root/.htaccess" 3<<'CONF'
RewriteEngine On
RewriteCond %{HTTPS} !=on
RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [R=301,L]
<Limit GET POST>
    Order Allow,Deny
    Allow from all
    Deny from 192.0.2.0/24
</Limit>
# BEGIN WordPress
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]
RewriteBase /
RewriteRule ^index\.php$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.php [L]
</IfModule>
# END WordPress
CONF
  chmod -R a+rX "$root"
  docker rm -f site-test >/dev/null 2>&1 || true
  docker run -d --name site-test -p 127.0.0.1:8080:80 -p 127.0.0.1:8443:443 \
    -v "$PWD/tests/server/httpd.conf:/usr/local/apache2/conf/httpd.conf:ro" \
    -v "$work:/tls:ro" -v "$root:/site:ro" -v "$root:/home/test/www:ro" "$image" >/dev/null
  for _ in $(seq 20); do curl -ks -o /dev/null https://127.0.0.1:8443/ && return; sleep 0.5; done
  docker logs site-test; return 1
}
failed() { echo "FAILED: $*" >&2; docker logs --tail 20 site-test; exit 1; }
wordpress() {
  for path in / /articles/ '/?p=312' /wp-login.php; do
    curl -ks -H "Host: $1" "https://127.0.0.1:8443$path" | grep -qx 'former WordPress' || failed "$1$path must reach WordPress"
  done
  echo "ok: $1 reaches WordPress"
}
former_site() {
  local host=site2023.juliendelrio.fr path status
  for path in / /articles/ /wp-login.php /index.php /wp-content/upload.txt /_site/ /_preprod/; do
    status="$(curl -ks -o "$work/body" -D "$work/headers" -w '%{http_code}' -H "Host: $host" "https://127.0.0.1:8443$path")"
    [[ "$status" == 401 || "$path" == /_* && "$status" == 404 ]] || failed "$host$path readable without password ($status)"
    if grep -q 'former WordPress\|upload' "$work/body"; then failed "$host$path: content sent without password"; fi
  done
  curl -ks -D "$work/headers" -u visitor:example -H "Host: $host" https://127.0.0.1:8443/articles/ | grep -qx 'former WordPress' || failed "$host must reach WordPress with the password"
  grep -qi '^x-robots-tag: noindex' "$work/headers" || failed "$host must be hidden from search engines"
  curl -ks -H "Host: $host" https://127.0.0.1:8443/.well-known/acme-challenge/token | grep -qx renewal || failed "$host: certificate renewal needs a password"
  # The hosting may give the site other names: they must not open WordPress either.
  status="$(curl -ks -o /dev/null -w '%{http_code}' -H 'Host: other.example.net' https://127.0.0.1:8443/)"
  [[ "$status" == 401 ]] || failed "WordPress readable from an unknown address ($status)"
  echo "ok: $host needs a password"
}
new_site_hidden() {
  local path status
  for path in /_site/ /_site/index.html /_site/cv/ /_site/robots.txt; do
    status="$(curl -ks -o /dev/null -w '%{http_code}' -H 'Host: juliendelrio.fr' "https://127.0.0.1:8443$path")"
    [[ "$status" == 404 ]] || failed "juliendelrio.fr$path reachable before the switch-over ($status)"
  done
  echo 'ok: the new site is hidden before the switch-over'
}
preproduction() {
  BASIC_USER=visitor BASIC_PASSWORD=example node tests/server/check-server.mjs preprod.juliendelrio.fr || failed preproduction
  local status
  status="$(curl -ks -o /dev/null -w '%{http_code}' -H 'Host: site2023.juliendelrio.fr' https://127.0.0.1:8443/_preprod/)"
  [[ "$status" == 401 || "$status" == 404 ]] || failed "preproduction readable from another host ($status)"
}
export CONNECT_TO=127.0.0.1 HTTP_PORT=8080 HTTPS_PORT=8443
chmod 755 "$work"

echo "== before the switch-over"
serve hosting/routing-before.htaccess
wordpress juliendelrio.fr
wordpress www.juliendelrio.fr
if curl -ksI -H 'Host: juliendelrio.fr' https://127.0.0.1:8443/ | grep -qi '^x-robots-tag'; then failed 'juliendelrio.fr hidden from search engines'; fi
former_site
new_site_hidden
preproduction

echo "== after the switch-over"
serve hosting/routing-after.htaccess
former_site
preproduction
node tests/server/check-server.mjs juliendelrio.fr || failed production

echo "== back to WordPress"
serve hosting/routing-before.htaccess
wordpress juliendelrio.fr
