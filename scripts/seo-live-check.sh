#!/usr/bin/env bash
# After a merge: waits until the live website shows the commit, then checks it.
#   bash scripts/seo-live-check.sh <commit>
# Every sitemap page, redirect, title, canonical and link (scripts/audit-seo.mjs), plus
# the enquiry buttons, analytics and phone link on key pages.
set -euo pipefail
commit="$1"
repo="${GITHUB_REPOSITORY:-pikoruarealty/ShivalikPre}"
site="https://www.shivalikpresente.com"

# Ask the website itself. GitHub's "Vercel" status is not enough: two Vercel accounts build
# this repository and report under the same name, and only one of them runs the website.
version=none
live() {
  version="$(curl -fsSI -m 20 "$site/" | tr -d '\r' | awk 'tolower($1) == "x-site-version:" { print $2 }')" || return 1
  [ -n "$version" ] || version=none
  [ "$version" != "$commit" ] || return 0
  # A newer version that contains this commit is fine too.
  [[ "$version" =~ ^[0-9a-f]{40}$ ]] || return 1
  [ "$(gh api "repos/$repo/compare/$commit...$version" --jq .status 2>/dev/null)" = ahead ]
}
published=false
for _ in $(seq 1 "${SEO_TRIES:-90}"); do
  if live; then published=true; break; fi
  sleep "${SEO_WAIT_SECONDS:-10}"
done
[ "$published" = true ] || { echo "[live-check] FAIL: the live website does not show this version (it shows: $version)"; exit 1; }
sleep "${SEO_SETTLE_SECONDS:-20}"

check() {
  node scripts/audit-seo.mjs "$site" || return 1
  local path html
  for path in / /shivalik-presente-price /4-bhk-apartments-gift-city /6-bhk-penthouse-gift-city; do
    html="$(curl -fsS -m 30 "$site$path")" || { echo "$path does not load"; return 1; }
    for marker in lead-button "tel:" "G-E99GZNFQ4K"; do
      grep -q -- "$marker" <<< "$html" || { echo "$path lost: $marker"; return 1; }
    done
  done
}
# One more try after a pause, so a hiccup does not take a good change back.
check || { echo "[live-check] trying once more"; sleep "${SEO_RETRY_SECONDS:-30}"; check; } || { echo "[live-check] FAIL"; exit 1; }
echo "[live-check] PASS: the live website shows the new version and works"
