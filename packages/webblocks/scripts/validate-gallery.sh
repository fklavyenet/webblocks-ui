#!/usr/bin/env bash
# Shell-only validation of the opt-in automatic physical gallery contract.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REPO="$(cd "$ROOT/../.." && pwd)"
require() {
  if ! grep -Fq -- "$2" "$1"; then
    echo "Gallery validation failed: $1 lacks $2" >&2
    exit 1
  fi
}
for file in "$ROOT/src/js/gallery.js" "$ROOT/dist/webblocks-ui.js"; do
  for hook in wb-gallery--physical-auto data-wb-gallery-physical-width data-wb-gallery-physical-height updatePhysicalAuto ResizeObserver MutationObserver stoppedAuto; do require "$file" "$hook"; done
done
for file in "$ROOT/src/css/patterns/gallery.css" "$ROOT/dist/webblocks-ui.css"; do
  require "$file" 'data-wb-gallery-layout-ready="physical-auto"'
  require "$file" 'object-fit: contain'
done
for file in "$ROOT/INTEGRATION.md" "$ROOT/README.md" "$REPO/PATTERNS.md" "$REPO/ai/contract.md" "$ROOT/dist/ai/contract.md"; do
  require "$file" 'wb-gallery--physical-auto'
done
for locale in '' de/ tr/; do
  require "$REPO/docs/${locale}pattern-gallery.html" 'id="physical-auto"'
  require "$REPO/docs/${locale}pattern-gallery.html" 'data-gallery-physical-demo'
  require "$REPO/docs/${locale}pattern-gallery.html" 'gallery-physical-auto.js'
done
require "$ROOT/tests/gallery-physical-auto.js" '100:1 area'
require "$ROOT/tests/gallery-physical-auto.js" 'Adding a direct item automatically repacks'
require "$ROOT/tests/gallery-physical-auto.js" 'Removing an item restores its owned styles and repacks'
require "$ROOT/tests/gallery-physical-auto.html" 'Source CSS/JS'
echo 'Gallery source/dist, documentation and browser-fixture contract checks passed.'
