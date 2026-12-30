#!/usr/bin/env bash
# Builds the site with extra posts: invalid ones must be refused with a clear
# message, and the list must be split into pages.
# HUGO=path/to/hugo when it is not in the PATH.
set -euo pipefail
cd "$(dirname "$0")/.."
hugo="${HUGO:-hugo}"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

# post <case> <front matter> <body>
post() {
  local folder="$work/$1/articles/test-post"
  mkdir -p "$work/$1"
  cp -R content/. "$work/$1/"
  mkdir -p "$folder"
  cp design/maquette/images/billet-chatgpt-1.jpg "$folder/small.jpg"
  printf -- '---\n%b\n---\n\n%b\n' "$2" "$3" > "$folder/index.md"
}
build() {
  "$hugo" --panicOnWarning --contentDir "$work/$1" --destination "$work/$1-public" "${@:2}" > "$work/$1.log" 2>&1
}
refused() {
  post "$1" "$3" "$4"
  if build "$1"; then echo "FAILED: $1 was accepted" >&2; exit 1; fi
  grep -qF -- "$2" "$work/$1.log" || { echo "FAILED: $1, wrong message:" >&2; cat "$work/$1.log" >&2; exit 1; }
  echo "ok: refused, $1"
}
failed() { echo "FAILED: $*" >&2; exit 1; }

title='title: Test'
date='date: 2025-01-01'
description='description: Text'
cover='cover: small.jpg\ncoverAlt: Text'
valid="$title\n$date\n$description\n$cover"

refused no-title 'missing field "title"' "$date\n$description\n$cover" 'Text'
refused no-date 'missing field "date"' "$title\n$description\n$cover" 'Text'
refused no-description 'missing field "description"' "$title\n$date\n$cover" 'Text'
refused no-cover 'missing field "cover"' "$title\n$date\n$description\ncoverAlt: Text" 'Text'
refused no-cover-alt 'missing field "coverAlt"' "$title\n$date\n$description\ncover: small.jpg" 'Text'
refused cover-not-found 'cover image "none.jpg" not found' "$title\n$date\n$description\ncover: none.jpg\ncoverAlt: Text" 'Text'
refused wrong-linkedin '"linkedin" must start with' "$valid\nlinkedin: https://example.com/" 'Text'
refused image-without-alt 'has no alternative text' "$valid" '![](small.jpg)'
refused image-not-found 'image "none.jpg" not found' "$valid" '![Text](none.jpg)'
refused one-column 'needs 2 or 3 parts' "$valid" '{{< columns >}}\nOne\n{{< /columns >}}'

# A valid post using every element, in a list of two posts per page.
post valid "$valid\nsearchTitle: Search title\nlinkedin: https://www.linkedin.com/posts/test" \
  'Quoi ? « Oui »\n\n`a ? b`\n\n![Text](small.jpg)\n\n![](small.jpg)\n{decorative=true}\n\n| A | B |\n|---|--:|\n| 1 | 2 |\n\n| | C |\n|---|---|\n| 3 | 4 |\n\n```\n<b>\n```\n\n{{< columns >}}\nOne\n\n![Text](small.jpg)\n\n---\n\nTwo\n\n---\n\nThree\n{{< /columns >}}'
HUGO_PAGINATION_PAGERSIZE=2 build valid || { cat "$work/valid.log" >&2; failed 'valid post refused'; }
page="$work/valid-public/2025/01/01/test-post/index.html"
has() { grep -qF -- "$2" "$1" || failed "missing in ${1#"$work"/}: $2"; }
has "$page" 'href="https://www.linkedin.com/posts/test"'
has "$page" '<title>Search title</title>'
has "$page" '<h1>Test</h1>'
has "$page" 'width="543" height="362" alt=""'
has "$page" '<td class="is-right">2</td>'
has "$page" '<td></td><th scope="col">C</th>'
has "$page" '<code>&lt;b&gt;'
has "$page" $'Quoi\xc2\xa0? «\xc2\xa0Oui\xc2\xa0»'
has "$page" '<code>a ? b</code>'
has "$page" 'class="columns cols-3 wide"'
if grep -q 'class="wide"' "$page"; then failed 'small image enlarged'; fi
second="$work/valid-public/articles/page/2/index.html"
has "$second" '<link rel="canonical" href="https://juliendelrio.fr/articles/page/2/">'
has "$second" '<title>Mes billets, page 2'
has "$second" 'aria-current="page" aria-label="Page 2"'
has "$second" 'rel="prev">Page précédente'
has "$work/valid-public/articles/index.html" 'href="/articles/page/2/" rel="next">Page suivante'
node tools/check-site.mjs "$work/valid-public"
npx html-validate --config .htmlvalidate.json "$work/valid-public" || failed 'invalid HTML'
echo 'ok: valid post and pagination'
