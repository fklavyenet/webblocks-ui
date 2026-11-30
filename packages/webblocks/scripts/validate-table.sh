#!/usr/bin/env bash

set -Eeuo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SOURCE="${ROOT}/src/css/primitives/table.css"
DIST="${ROOT}/dist/webblocks-ui.css"

for fragment in '.wb-table th.wb-table-key {' 'width: 1%;' 'white-space: nowrap;'; do
  if ! grep -Fq "${fragment}" "${SOURCE}"; then
    printf 'Table validation failed: source is missing %s\n' "${fragment}" >&2
    exit 1
  fi

  if ! grep -Fq "${fragment}" "${DIST}"; then
    printf 'Table validation failed: dist is missing %s\n' "${fragment}" >&2
    exit 1
  fi
done

for fragment in '.wb-table.wb-table-fixed {' 'table-layout: fixed;' '.wb-table :is(th, td).wb-table-fit {' '.wb-table :is(col, th, td).wb-table-col {' 'width: var(--wb-table-col-width, auto);' '.wb-table :is(th, td).wb-table-wrap-text {' '.wb-table :is(th, td).wb-table-nowrap {' '.wb-table .wb-table-truncate {' 'text-overflow: ellipsis;'; do
  for file in "${SOURCE}" "${DIST}"; do
    if ! grep -Fq "${fragment}" "${file}"; then
      printf 'Table validation failed: %s is missing %s\n' "${file}" "${fragment}" >&2
      exit 1
    fi
  done
done

for fragment in '.wb-table-sort {' '.wb-table-sort:focus-visible {' '.wb-table-sort-icon {' '.wb-table th[aria-sort] > .wb-table-sort {'; do
  for file in "${SOURCE}" "${DIST}"; do
    if ! grep -Fq "${fragment}" "${file}"; then
      printf 'Table validation failed: %s is missing %s\n' "${file}" "${fragment}" >&2
      exit 1
    fi
  done
done

RUNTIME="${ROOT}/src/js/table-sort.js"
for fragment in 'window.WBTableSort = { init: init, sort: sort, update: update, destroy: destroy }' 'wb:table-sort:' 'Intl.Collator' 'data-wb-sort-value' 'invalid-structure' 'aria-sort' 'wb-icon-arrow-up-down' 'wb-icon-arrow-up' 'wb-icon-arrow-down'; do
  for file in "${RUNTIME}" "${ROOT}/dist/webblocks-ui.js"; do
    if ! grep -Fq "${fragment}" "${file}"; then
      printf 'Table validation failed: %s is missing %s\n' "${file}" "${fragment}" >&2
      exit 1
    fi
  done
done

if grep -Eq '(^|[^[:alnum:]_])(require\(|import[[:space:]].*from|fetch\(|XMLHttpRequest)' "${RUNTIME}"; then
  printf 'Table validation failed: runtime contains an external module or network dependency.\n' >&2
  exit 1
fi

for file in "${ROOT}/INTEGRATION.md" "${ROOT}/../../docs/table-sort.html" "${ROOT}/../../docs/tr/table-sort.html" "${ROOT}/../../docs/de/table-sort.html"; do
  for fragment in 'data-wb-table-sort="client"' 'data-wb-table-sort="server"' 'wb:table-sort:request' 'WBTableSort.update'; do
    if ! grep -Fq "${fragment}" "${file}"; then
      printf 'Table validation failed: %s is missing %s\n' "${file}" "${fragment}" >&2
      exit 1
    fi
  done
done

if [ ! -s "${ROOT}/tests/table-sort.html" ]; then
  printf 'Table validation failed: browser behavior fixture is missing.\n' >&2
  exit 1
fi

for file in "${ROOT}/INTEGRATION.md" "${ROOT}/../../docs/primitives.html" "${ROOT}/../../docs/tr/primitives.html" "${ROOT}/../../docs/de/primitives.html" "${ROOT}/tests/table-layout.html"; do
  for fragment in 'wb-table-fixed' 'wb-table-col' '--wb-table-col-width' 'wb-table-fit' 'wb-table-wrap-text' 'wb-table-nowrap' 'wb-table-truncate'; do
    if ! grep -Fq -- "${fragment}" "${file}"; then
      printf 'Table validation failed: %s is missing %s\n' "${file}" "${fragment}" >&2
      exit 1
    fi
  done
done

printf 'Table validation passed: layout, widths, overflow, key columns, sorting, built assets, localized examples and browser fixtures match.\n'
