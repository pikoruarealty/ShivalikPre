#!/usr/bin/env bash
# After a merge: waits until Vercel has published the commit, then checks the live site.
#   bash scripts/seo-live-check.sh <commit>
# Every sitemap page, redirect, title, canonical and link (scripts/audit-seo.mjs), plus
# the enquiry buttons, analytics and phone link on key pages.
set -euo pipefail
commit="$1"
repo="${GITHUB_REPOSITORY:-pikoruarealty/ShivalikPre}"
site="https://www.shivalikpresente.com"

state=pending
for _ in $(seq 1 90); do
  state="$(gh api "repos/$repo/commits/$commit/status" \
    --jq '[.statuses[] | select(.context | startswith("Vercel"))][0].state // "pending"' || echo pending)"
  [ "$state" = pending ] || break
  sleep 10
done
[ "$state" = success ] || { echo "[live-check] FAIL: Vercel did not publish this version ($state)"; exit 1; }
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
check || { echo "[live-check] trying once more"; sleep 30; check; } || { echo "[live-check] FAIL"; exit 1; }
echo "[live-check] PASS: the live website shows the new version and works"
