#!/usr/bin/env bash
# Serves public/ with a real Apache in Docker, then checks it.
# Runs twice: as production, then as preproduction (password required).
set -euo pipefail
cd "$(dirname "$0")/../.."

image="httpd@sha256:1d8c9f08f254f0c26dd44956602919754ee47cc82290f6ab57ea8b89ee9490fc" # 2.4
work="$(mktemp -d)"
trap 'docker rm -f site-test >/dev/null 2>&1 || true; rm -rf "$work"' EXIT
openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj "/CN=localhost" \
  -keyout "$work/key.pem" -out "$work/cert.pem" 2>/dev/null
chmod 644 "$work/key.pem"

serve() {
  docker rm -f site-test >/dev/null 2>&1 || true
  docker run -d --name site-test -p 127.0.0.1:8080:80 -p 127.0.0.1:8443:443 \
    -v "$PWD/tests/server/httpd.conf:/usr/local/apache2/conf/httpd.conf:ro" \
    -v "$work:/tls:ro" -v "$1:/site:ro" -v "$1:/home/test/preprod:ro" "$image" >/dev/null
  for _ in $(seq 20); do curl -ks -o /dev/null https://127.0.0.1:8443/ && return; sleep 0.5; done
  docker logs site-test; return 1
}
export CONNECT_TO=127.0.0.1 HTTP_PORT=8080 HTTPS_PORT=8443
chmod 755 "$work"

serve "$PWD/public"
node tests/server/check-server.mjs juliendelrio.fr || { docker logs --tail 20 site-test; exit 1; }

# Same files, as tools/deploy.sh leaves them on the server.
serve "${PREPROD_DIR:?folder produced by tests/deploy.test.sh}"
BASIC_USER=visitor BASIC_PASSWORD=example node tests/server/check-server.mjs preprod.juliendelrio.fr \
  || { docker logs --tail 20 site-test; exit 1; }
