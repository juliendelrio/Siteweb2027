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
cp -R public "$root/_site"
# As tools/deploy.sh leaves it on the server.
cp -R "${PREPROD_DIR:?folder produced by tests/deploy.test.sh}" "$root/_preprod"
echo 'former WordPress' > "$root/index.php"

serve() {
  cat "$1" - > "$root/.htaccess" <<'CONF'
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
wordpress site2023.juliendelrio.fr
preproduction

echo "== after the switch-over"
serve hosting/routing-after.htaccess
wordpress site2023.juliendelrio.fr
preproduction
node tests/server/check-server.mjs juliendelrio.fr || failed production
