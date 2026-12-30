#!/usr/bin/env bash
# Runs tools/deploy.sh against a local SFTP server (rclone).
set -euo pipefail
cd "$(dirname "$0")/.."

work="$(mktemp -d)"
port=20222
mkdir -p "$work/server" "$work/site/css"
ssh-keygen -q -t ed25519 -N '' -f "$work/hostkey"
ssh-keygen -q -t ed25519 -N '' -f "$work/otherkey"
# The server keeps its folder list in memory: restart it after changing its
# folder directly. Shortening that cache makes it freeze with many folders.
server=
stop_server() { [[ -z "$server" ]] || { kill "$server" 2>/dev/null; wait "$server" 2>/dev/null; } || true; }
start_server() {
  stop_server
  rclone serve sftp "$work/server" --addr "127.0.0.1:$port" --user test --pass test --key "$work/hostkey" >>"$work/server.log" 2>&1 &
  server=$!
  sleep 1
}
trap 'stop_server; rm -rf "$work"' EXIT
start_server

export SFTP_HOST=127.0.0.1 SFTP_PORT=$port SFTP_USER=test SFTP_PASSWORD=test
SFTP_KNOWN_HOSTS="[127.0.0.1]:$port $(cut -d' ' -f1,2 "$work/hostkey.pub")"
export SFTP_KNOWN_HOSTS SITE_DIR="$work/site" TARGET=preproduction REMOTE_DIR=www/_preprod
export BASIC_USER=visitor BASIC_PASSWORD=example

echo 'Options -Indexes' > "$work/site/.htaccess"
echo one > "$work/site/index.html"
echo a > "$work/site/css/a.css"
echo old > "$work/site/old.html"

ok() { echo "ok: $1"; }
ko() { echo "FAILED: $1" >&2; exit 1; }
check() { local name="$1"; shift; if "$@"; then ok "$name"; else ko "$name"; fi; }
refused() { local name="$1"; shift; if env "$@" bash tools/deploy.sh >"$work/out" 2>&1; then ko "$name"; else ok "$name"; fi; }

mkdir -p "$work/server/www/_other"
echo wordpress > "$work/server/www/index.php"
echo other > "$work/server/www/_other/index.php"
refused "WordPress folder" REMOTE_DIR=www
refused "unknown non-empty folder" REMOTE_DIR=www/_other
check "  reason given" grep -q 'refusing to touch it' "$work/out"
check "  content untouched" test "$(ls -A "$work/server/www/_other")" = index.php
refused "path outside the folder" REMOTE_DIR=www/_preprod/..
refused "wrong host key" SFTP_KNOWN_HOSTS="[127.0.0.1]:$port $(cut -d' ' -f1,2 "$work/otherkey.pub")"
check "  because of the key" grep -qi 'knownhosts: key mismatch' "$work/out"
refused "preproduction without password" BASIC_PASSWORD=
check "  nothing sent" test ! -e "$work/server/www/_preprod"

mkdir "$work/server/www/_preprod"
echo hosting > "$work/server/www/_preprod/.ovhconfig"
start_server
bash tools/deploy.sh
check "page sent" grep -qx one "$work/server/www/_preprod/index.html"
check "password required" grep -q 'Require valid-user' "$work/server/www/_preprod/.htaccess"
check "site configuration kept" grep -q 'Options -Indexes' "$work/server/www/_preprod/.htaccess"
check "password hashed" grep -q '^visitor:\$apr1\$' "$work/server/www/_preprod/.htpasswd"

# Same size as before: must still be updated.
echo two > "$work/site/index.html"
rm "$work/site/old.html"
bash tools/deploy.sh
check "page updated" grep -qx two "$work/server/www/_preprod/index.html"
check "obsolete page deleted" test ! -e "$work/server/www/_preprod/old.html"
check "asset kept" test -f "$work/server/www/_preprod/css/a.css"
check "hosting file kept" grep -qx hosting "$work/server/www/_preprod/.ovhconfig"
check "WordPress untouched" grep -qx wordpress "$work/server/www/index.php"
refused "folder of another target" TARGET=production

TARGET=production REMOTE_DIR=www/_site BASIC_USER='' BASIC_PASSWORD='' bash tools/deploy.sh
check "production sent" grep -qx two "$work/server/www/_site/index.html"
check "production without password" cmp -s "$work/site/.htaccess" "$work/server/www/_site/.htaccess"
check "  no password file" test ! -e "$work/server/www/_site/.htpasswd"
check "preproduction untouched" grep -q 'Require valid-user' "$work/server/www/_preprod/.htaccess"
refused "production folder used for preproduction" REMOTE_DIR=www/_site

# Optional: leave deployed copies of the real site for tests/server/run.sh.
if [[ -n "${PREPROD_DIR:-}" ]]; then
  rm -rf "$work/server/www/_preprod"
  start_server
  SITE_DIR=public bash tools/deploy.sh
  cp -R "$work/server/www/_preprod" "$PREPROD_DIR"
  chmod -R a+rX "$PREPROD_DIR"
fi
if [[ -n "${PROD_DIR:-}" ]]; then
  rm -rf "$work/server/www/_site"
  start_server
  SITE_DIR=public TARGET=production REMOTE_DIR=www/_site bash tools/deploy.sh
  cp -R "$work/server/www/_site" "$PROD_DIR"
  chmod -R a+rX "$PROD_DIR"
fi
