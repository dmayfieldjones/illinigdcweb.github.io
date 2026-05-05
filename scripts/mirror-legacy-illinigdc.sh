#!/usr/bin/env bash
# Download a static snapshot of the legacy club site for migration / inventory work.
# Output is gitignored; do not publish crawled HTML wholesale (copyright, stale layout).
#
# Requires: wget (brew install wget)
#
# Usage:
#   ./scripts/mirror-legacy-illinigdc.sh
#   DEPTH=8 ./scripts/mirror-legacy-illinigdc.sh   # deeper crawl (slower)

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="${ROOT}/legacy-site-mirror/wget-mirror"
BASE="${BASE_URL:-https://www.illinigreatdaneclub.com/}"
DEPTH="${DEPTH:-6}"

mkdir -p "$OUT"

echo "Mirroring: $BASE"
echo "Output:    $OUT"
echo "Max depth: $DEPTH (set DEPTH=N to change)"
echo ""

wget \
  --mirror \
  --convert-links \
  --adjust-extension \
  --page-requisites \
  --no-parent \
  --span-hosts \
  --domains=www.illinigreatdaneclub.com,illinigreatdaneclub.com \
  --level="$DEPTH" \
  --wait=0.4 \
  --random-wait \
  --user-agent="IlliniGDC-local-archive/1.0 (migration inventory; +https://github.com/IlliniGDCWeb)" \
  -P "$OUT" \
  "$BASE"

echo ""
echo "Done. Open: file://${OUT}/www.illinigreatdaneclub.com/index.html"
echo "Or:   cd ${OUT}/www.illinigreatdaneclub.com && python3 -m http.server 8766"
