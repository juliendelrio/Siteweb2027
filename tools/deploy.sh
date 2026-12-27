#!/usr/bin/env bash
# Sends the generated site to the hosting over SFTP.
#
# Order: configuration, assets, pages, then deletion of obsolete files, so an
# interrupted run never leaves pages pointing to missing assets.
#
# Safety: a non-empty remote folder is refused unless it holds a .deploy-target
# file naming this target. This prevents wiping another site.
#
# Required: SFTP_HOST SFTP_USER SFTP_PASSWORD SFTP_KNOWN_HOSTS REMOTE_DIR TARGET
# Optional: SFTP_PORT (22), SITE_DIR (public),
#           BASIC_USER and BASIC_PASSWORD (required when TARGET=preproduction)
set -euo pipefail

: "${SFTP_HOST:?}" "${SFTP_USER:?}" "${SFTP_PASSWORD:?}" "${SFTP_KNOWN_HOSTS:?}" "${REMOTE_DIR:?}" "${TARGET:?}"
site="${SITE_DIR:-public}"

fail() { echo "deploy: $*" >&2; exit 1; }

[[ "$REMOTE_DIR" =~ ^[A-Za-z0-9_-]+$ ]] || fail "REMOTE_DIR must be a single folder name"
[[ "$TARGET" =~ ^(preproduction|production)$ ]] || fail "unknown TARGET"
[[ -f "$site/index.html" && -f "$site/.htaccess" ]] || fail "no generated site in $site"

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
umask 077
cp -R "$site" "$work/site"
printf '%s\n' "$SFTP_KNOWN_HOSTS" > "$work/known_hosts"

if [[ "$TARGET" == preproduction ]]; then
  : "${BASIC_USER:?}" "${BASIC_PASSWORD:?}"
  printf '%s:%s\n' "$BASIC_USER" "$(openssl passwd -apr1 -stdin <<< "$BASIC_PASSWORD")" > "$work/site/.htpasswd"
  {
    cat <<CONF
AuthType Basic
AuthName "Preproduction"
AuthUserFile "/home/$SFTP_USER/$REMOTE_DIR/.htpasswd"
Require valid-user
<If "%{REQUEST_URI} =~ m#^/\.well-known/acme-challenge/#">
  Require all granted
</If>
Header always set X-Robots-Tag "noindex, nofollow"

CONF
    cat "$site/.htaccess"
  } > "$work/site/.htaccess"
fi

export RCLONE_CONFIG="$work/rclone.conf"
: > "$RCLONE_CONFIG"
export RCLONE_CONFIG_SITE_TYPE=sftp
export RCLONE_CONFIG_SITE_HOST="$SFTP_HOST"
export RCLONE_CONFIG_SITE_PORT="${SFTP_PORT:-22}"
export RCLONE_CONFIG_SITE_USER="$SFTP_USER"
RCLONE_CONFIG_SITE_PASS="$(rclone obscure - <<< "$SFTP_PASSWORD")"
export RCLONE_CONFIG_SITE_PASS
export RCLONE_CONFIG_SITE_KNOWN_HOSTS_FILE="$work/known_hosts"
export RCLONE_CONFIG_SITE_SHELL_TYPE=none
remote="site:$REMOTE_DIR"

# rclone exits with 3 when the folder does not exist yet.
status=0
listing="$(rclone lsf "$remote" --max-depth 1)" || status=$?
[[ $status -eq 0 || $status -eq 3 ]] || fail "cannot read the remote folder"

if grep -qx '\.deploy-target' <<< "$listing"; then
  [[ "$(rclone cat "$remote/.deploy-target")" == "$TARGET" ]] || fail "the remote folder belongs to another target"
elif [[ -n "$(grep -vx '\.ovhconfig' <<< "$listing" || true)" ]]; then
  fail "the remote folder is not empty and has no .deploy-target file: refusing to touch it"
else
  printf '%s' "$TARGET" | rclone rcat "$remote/.deploy-target"
fi

# Files never uploaded, and never deleted from the server.
keep=(--filter '- /.deploy-target' --filter '- /.ovhconfig' --filter '- /.well-known/acme-challenge/**')
versioned=(--filter '+ *.css' --filter '+ *.woff2' --filter '+ *_hu_*')

echo "1/4 configuration"
rclone copy "$work/site" "$remote" --ignore-times --filter '+ /.htpasswd' --filter '+ /.htaccess' --filter '- **'
echo "2/4 assets"
rclone copy "$work/site" "$remote" --size-only "${keep[@]}" "${versioned[@]}" --filter '- **'
rclone copy "$work/site" "$remote" --ignore-times "${keep[@]}" --filter '- *.css' --filter '- *.woff2' --filter '- *_hu_*' --filter '- *.html' --filter '- *.xml' --filter '- /.ht*'
echo "3/4 pages"
rclone copy "$work/site" "$remote" --ignore-times "${keep[@]}" --filter '+ *.html' --filter '+ *.xml' --filter '- **'
echo "4/4 obsolete files"
rclone sync "$work/site" "$remote" --size-only --delete-after --max-delete 1000 "${keep[@]}"
echo "deployed to $TARGET"
