#!/usr/bin/env bash
# Validate the stored rating artwork and its dependency-free distribution.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SOURCE="$ROOT/src/css/primitives/rating.css"
ICONS="$ROOT/src/css/icons/webblocks-icons.css"
RATING_MASK=$(sed -n 's/^  --wb-rating-star-mask: //p' "$SOURCE")
ICON_MASK=$(awk '/^\.wb-icon-star-filled \{/ { found = 1; next } found && /--wb-icon-mask:/ { sub(/^  --wb-icon-mask: /, ""); print; exit }' "$ICONS")
[ -n "$RATING_MASK" ] && [ "$RATING_MASK" = "$ICON_MASK" ] || { echo 'Rating artwork differs from the filled star icon.' >&2; exit 1; }
for file in "$SOURCE" "$ROOT/dist/webblocks-ui.css"; do
  for declaration in '--wb-rating-star-mask:' '.wb-rating-input button:not(.is-busy)::before {' 'mask-size: 100% 100%;' ':where(button)' 'mask-size: 1em 1em;' 'mask-repeat: repeat-x;' '.wb-rating-stars:dir(rtl)::after {' 'clip-path: inset(0 calc(100% - clamp(0%, var(--wb-rating-value), 100%)) 0 0);'; do
    grep -Fq -- "$declaration" "$file" || { echo "Missing rating contract in $file: $declaration" >&2; exit 1; }
  done
  if grep -Fq 'content: "★★★★★"' "$file"; then echo 'Rating still draws font glyphs.' >&2; exit 1; fi
done
printf 'Rating validation passed: filled icon geometry, self-contained source/dist masks fractional LTR/RTL clipping and native SVG input with busy feedback compatibility.\n'
