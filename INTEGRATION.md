# WebBlocks UI — Integration & Layout Rules (Canonical)

## Purpose

This document is the **single source of truth** for:

* integration rules
* layout system
* decision tree
* AI enforcement behavior

For downstream AI usage rules and review checklists, also see `ai/contract.md`.

The locally approved 2026-11-26 browser-title, product-favicon and semantic-icon
rules are documented in the [admin product brand standard](docs/admin-product-brand.md)
and [AI contract](ai/contract.md#browser-page-titles--approved-2026-11-26).
They supplement older pinned contracts without changing their available APIs
or icons. Check names in the actual pin's registry and shipped icon CSS, preserve
the documented public-site/host/native/game exceptions, and treat release and
consumer updates as separate operations requiring fresh operator approval.

If this file conflicts with shipped source, shipped source wins.

---

# Table sorting

Use `WBTableSort` on `table.wb-table[data-wb-table-sort="client|server"]` with
`th[data-wb-sort="key"] > .wb-table-sort`. UI owns controls, direction indicators,
keyboard focus, `aria-sort`, and local comparisons. Paginated lists use server
mode; hosts own allowlisted queries, filtered data and pagination. Do not copy
sorting handlers into consuming apps. See the
[sorting contract](packages/webblocks/INTEGRATION.md#table-sorting) and
[runnable examples](docs/table-sort.html).

# Desktop sidebar visibility

Desktop sidebar hiding is opt-in. Add `data-wb-sidebar-desktop="collapsible"`
to the `wb-sidebar`, and use `wb-navbar-toggle` with `data-wb-sidebar-desktop-toggle` on an external
sidebar toggle in `wb-dashboard-body` or the opt-in `wb-dashboard-header`. Keep `data-wb-toggle="sidebar"`, the
explicit target, localized accessible name, `aria-controls` and initial
`aria-expanded`. Keep the restoring control outside the sidebar.

Optional `data-wb-sidebar-storage="host.scope"` remembers expanded/collapsed
state in this browser under `wb-sidebar:host.scope`. Hosts choose a stable,
product-specific key; omit it for no persistence. UI owns storage reads/writes,
`is-collapsed`, `inert`, `aria-hidden`, trigger state and focus return. Blocked
or unavailable storage falls back to in-memory interaction. Do not copy the
controller into consumers or store mobile open state as a desktop preference.

Above 768 CSS px, collapsing removes the entire sidebar and releases its space;
there is no backdrop or body scroll lock. At 768 px and below, the existing
mobile drawer, backdrop, Escape and navigation-link closing remain. Changing
between desktop and mobile closes the mobile drawer, restores scroll and
reapplies the independent desktop preference. Reopening retains native
navigation group state and content/form values. Existing sidebars without the
opt-in keep their visible desktop and mobile-only API behavior.

`WBSidebar.open`, `close`, `toggle` and `isOpen` follow the current viewport for
opted-in sidebars. `WBSidebar.init(sidebar)` initializes newly inserted sidebars;
`WBSidebar.init()` initializes all opt-ins, without rereading saved state for
already initialized nodes. Existing `wb:sidebar:open` / `close` events remain.
Keep native keyboard activation on real buttons. Pin UI v2.48.0 or later before
enabling this API in a consumer; older releases do not contain this feature.

For an arrowless state indicator (v2.48.1+), use
`i.wb-icon.wb-icon-panel-left.wb-icon-lg[data-wb-sidebar-icon="panel"]` inside
the trigger. The existing panel outline gains a filled sidebar pane while
`aria-expanded="true"`; other icons are unchanged. No new icon library is needed.
Supply localized `data-wb-sidebar-label-expanded="Hide sidebar"` and
`data-wb-sidebar-label-collapsed="Show sidebar"` on the button. UI synchronizes
`aria-label` and an existing `data-wb-tooltip` with the current viewport state,
including initialization, restored desktop preference and breakpoint changes.
Omit both label hooks to retain a static authored accessible name.
After host transient-state cleanup, call `WBSidebar.init(sidebar)` to reconcile
desktop visibility, trigger ARIA and labels; use `WBSidebar.close(sidebar)` to
close a mobile drawer through the controller and release its scroll ownership.


## Brand-first persistent header (v2.50.1+)

For new product panels, prefer `wb-dashboard-header wb-dashboard-header--split`
as the direct header in `wb-dashboard-shell wb-dashboard-shell--header`.
Its first direct child is `a.wb-navbar-brand.wb-dashboard-header-brand`, with the
project-owned inline SVG and visible product name. Its second is
`div.wb-navbar.wb-navbar-stacked.wb-dashboard-header-navbar`, containing the
existing `wb-navbar-row`, `wb-navbar-start` and `wb-navbar-end` anatomy.
Place the external sidebar toggle first in the navbar, after the brand column;
never place it before the product mark or inside the collapsible navigation.

The brand column uses the shell's `--wb-sidebar-w` (260px by default). Set a
custom width token on the shell so the brand and sidebar inherit the same value.
The entire header, brand width, navbar position and full-width bottom divider
remain unchanged when desktop navigation collapses. Only navigation and its
footer below that divider disappear, releasing their space to the main content.
Do not duplicate the brand inside the sidebar or add a host controller.

At 640px and below, the brand occupies a separate full-width row above the
navbar. Navbar actions wrap as needed without hiding the product name or
overlapping the toggle. Extra navbar rows remain inside the navbar column.
The mobile drawer and backdrop start below the actual combined header height;
the existing 768px mobile sidebar breakpoint, independent desktop preference,
focus, Escape and backdrop lifecycle remain owned by `WBSidebar`.

Keep one static `wb-icon-panel-left wb-icon-lg` without `data-wb-sidebar-icon`.
The toggle retains a pointer cursor, localized show/hide names and tooltip state.
The earlier v2.50.0 single-row/stacked header anatomy below remains supported
with the same rendering; this modifier does not reinterpret existing markup.
Pin v2.50.1 or later before adopting the split anatomy. Published v2.50.0 assets
are unchanged. Never patch a vendored runtime or copy the shared CSS to a host.

## Persistent dashboard header (v2.50.0+)

Opt in with `wb-dashboard-shell wb-dashboard-shell--header`. Render a single
`header.wb-navbar.wb-dashboard-header` as a direct shell child, before the
backdrop, sidebar and `wb-dashboard-body`. Put the product's inline SVG and
visible product name in `a.wb-navbar-brand` in that header, beside the external
sidebar toggle. A direct SVG uses the shared 3rem logo slot; retain the product
mark's approved aspect ratio and artwork viewBox. Do not duplicate the brand inside the sidebar. Keep the main
content in `wb-dashboard-body > main.wb-dashboard-main`.

The header spans the viewport and stays in place when the sidebar is hidden;
only navigation and content below it change width. On mobile, the drawer and
backdrop begin below the header, including stacked/wrapped headers. A stacked
header may use `wb-navbar-row`, `wb-navbar-start` and `wb-navbar-end`. Keep their sizing; do not
add competing flex-basis helpers such as `wb-flex-1` to `wb-navbar-start`. Below
641 px its identity and actions wrap onto separate rows. Retain accessible
controls and a visible product name; use `wb-truncate` on long text only.

Use a static `i.wb-icon.wb-icon-panel-left.wb-icon-lg[aria-hidden="true"]`
without `data-wb-sidebar-icon`. The icon remains an outline in both states;
localized Show/Hide labels and `aria-expanded` still follow the shared sidebar
controller. Sidebar buttons in this header use the pointer cursor even with
a tooltip. The existing filled-pane indicator remains optional for other
layouts. Existing unmodified shells and mobile overlays retain their behavior.
This is a CSS-only composition; do not copy it or measure header heights in
host JavaScript. Pin v2.50.0 or later before adopting this API.

# 1. Core Principle

**Do not reach for custom CSS first.**

All layout must be expressed using WebBlocks primitives.

---

# 2. Core Model

WebBlocks is a controlled system:

1. Foundation
2. Layout helpers
3. UI primitives
4. Surfaces
5. Patterns
6. Interactive hooks

---

# 3. Start From Patterns

Always start from:

* `wb-dashboard-shell`
* `wb-content-shell`
* `wb-auth-shell`
* `wb-settings-shell`
* `wb-slider` for media/content carousel sections
* `wb-cookie-consent` for reusable public-site consent UI
* `wb-language-switcher`, `wb-auth-entry`, and `wb-user-menu` for canonical dashboard topbar controls

---

# 4. Layout Decision Tree (MANDATORY)

## 4.1 Horizontal

→ `wb-cluster`

## 4.2 Vertical

→ `wb-stack`

## 4.3 Left / Right

→ `wb-cluster wb-cluster-between`

⚠️ Container MUST be full-width

---

## 4.4 Centering

* Layout → primitives
* Text → `text-align` ONLY for typography

---

## 4.5 Multi-column

→ `wb-grid`, `wb-grid-auto`, `wb-split`

---

## 4.6 Spacing

→ `wb-stack-*`, `wb-cluster-*`

---

## 4.7 🚨 Red Flag

If using:

* `text-align`
* `margin-left: auto`
* inline styles
* spacer div
* custom flex

→ STOP → return to primitives

---

# 5. Canonical Header Pattern

```html
<div class="wb-card-header wb-cluster wb-cluster-between wb-cluster-2">
  <strong>Title</strong>
  <a href="#" class="wb-btn wb-btn-primary">Action</a>
</div>
```

Rules:

* no inner wrapper
* must be full width
* layout on same element

---

# 6. Layout Helpers

Allowed:

* `wb-container`
* `wb-section`
* `wb-stack`
* `wb-cluster`
* `wb-split`
* `wb-grid`

Cookie consent rule:

* use `wb-cookie-consent` plus shipped primitives when a project needs consent UI
* do not write project-local cookie banners when WebBlocks UI already ships the pattern
* preference centers must use the existing `wb-modal` primitive
* always include a reopen trigger such as `data-wb-cookie-consent-open`

Slider rule:

* use `wb-slider` for hero sliders, split-section sliders, and contained media/content carousels
* keep the canonical anatomy: `wb-slider` -> `wb-slider-viewport` -> `wb-slider-track` -> `wb-slide`
* keep media and content separate with `wb-slide-media` and `wb-slide-content`
* use real `img` or `picture` media with `object-fit: cover` before falling back to CSS background images
* do not write project-local slider JavaScript when `WBSlider` fits the behavior

Topbar menu rule:

* use `wb-language-switcher` with one explicit `--code`, `--icon`, or `--icon-code` variant; `--code` (code + chevron) is the recommended default
* give every language item the same anatomy: a `wb-language-switcher-item-code` code span followed by the language's own name — never code-only, never name-only
* use `wb-auth-entry` with one explicit `--icon`, `--label`, or `--icon-label` variant for guests
* use `wb-user-menu` with one explicit `--full`, `--compact`, or `--avatar` variant for authenticated users; add `--responsive` when narrow screens should collapse it
* reuse `wb-dropdown`; do not create a second language/user dropdown runtime
* hosts own locale URLs and labels, guest/authenticated state, login URLs, user identity and authorization, CSRF, and POST logout behavior
* language codes are content-defined and must not depend on CSS casing transforms

❌ Do NOT invent wrappers

---

# 7. Surfaces

Only generic surface:

```html
wb-card
```

❌ Forbidden:

* `wb-panel`
* `wb-box`

---

# 8. Sidebar Anatomy

```
wb-sidebar
  ├── wb-sidebar-brand
  ├── wb-sidebar-nav
  └── wb-sidebar-footer
```

---

# 9. Dashboard Shell Rules

Required structure:

* `wb-dashboard-shell`
* `wb-sidebar`
* `wb-dashboard-body`
* `wb-navbar`
* `wb-dashboard-main`

❌ No custom shell CSS

---

# 10. Responsibilities

* HTML → structure
* CSS → visuals
* JS → behavior

Canonical build and validation tooling must remain dependency-free: shell and
standard system tools only. Do not add Node, npm, Playwright, or another package
runtime without explicit project-owner approval.

Table sizing is automatic by default. Opt in to `wb-table-fixed` for native
fixed layout, `wb-table-col` with `--wb-table-col-width` on `col`/first-row cells
for widths, and `wb-table-fit` on cells for compact automatic columns. Choose
`wb-table-wrap-text`, `wb-table-nowrap`, or a text-only `wb-table-truncate`
child for overflow. Fixed layout removes the intrinsic width hints from
fit/key/action cells; explicitly allocate those columns enough space. No option
clips text by default. See the complete
[table sizing contract](packages/webblocks/INTEGRATION.md#table-layout-column-widths-and-text-overflow).

For semantic key/value or key/value/context tables, keep `table`, `th`, and `td`
markup and apply `wb-table-key` to each key `th`. The class keeps the key column
at its intrinsic content width instead of imposing a fixed percentage. Keys are
not truncated; `wb-table-wrap` owns horizontal overflow when the complete table
cannot fit. Do not replace a semantic table with `dl`, `dt`, and `dd` solely to
obtain this visual layout.

Description lists use `dl.wb-detail-list` with direct `div.wb-detail-row` groups,
each containing `dt.wb-detail-label` followed by `dd.wb-detail-value`.
New and rewritten markup must use those native elements. Deprecated div/span
markup retains its original v2 styling for compatibility. The native default is
horizontal with separators; use `wb-detail-list--borderless` for horizontal
without separators or `wb-detail-list--stacked` for a term above an indented
description. Keep these classes on the same `dl` root as `wb-detail-list`.
Use a description list for term/description or independent name/value
associations; use a semantic table for field/value table summaries and
comparable records. Page type and visual layout do not decide semantics.
See the [detail list contract](packages/webblocks/INTEGRATION.md#semantic-detail-lists-and-tables).

---

# 11. Feedback Standard

Use the shipped feedback primitives without inventing wrappers or classes.

* acknowledgements that can expire → `wb-toast` outside normal layout flow, preferably inside `#wb-overlay-root.wb-overlay-root`
* operation results that need to stay visible → inline `wb-alert`; panels may keep all action results inline
* validation errors and user-correctable failures → inline contextual feedback near the related form, card, or section, usually `wb-alert`
* persistent warnings or blocking failures → inline in the related card or section
* page-global alerts → only truly global/system-level states
* no-JS fallback → contextual inline alert

Canonical toast container:

```html
<div id="wb-overlay-root" class="wb-overlay-root">
  <div class="wb-toast-container wb-toast-container-top-right" aria-live="polite" aria-atomic="true">
    <div class="wb-toast wb-toast-success" role="status">
      <div class="wb-toast-body">
        <strong class="wb-toast-title">Message sent</strong>
        <span>Thanks for your message.</span>
      </div>
      <button type="button" class="wb-toast-close" aria-label="Dismiss">×</button>
    </div>
  </div>
</div>
```

Toasts are not modals: no backdrop, focus trap, body scroll lock, or page interaction blocking.

---

# 12. New Class Rule

Add ONLY if:

1. primitives fail
2. reusable
3. clear role
4. not duplicate
5. correct layer

---

# 13. Violations

❌ inline styles
❌ layout via text-align
❌ margin hacks
❌ spacer divs
❌ custom wrappers

---

# 14. Final Checklist

* Is this layout or styling?
* Is there a primitive?
* Am I breaking shell?

---

# 15. 🔒 AI ENFORCEMENT PROMPT (CRITICAL)

Use this prompt in ALL AI integrations:

---

## SYSTEM PROMPT

You are working inside WebBlocks UI.

STRICT RULES:

1. NEVER use custom CSS for layout unless explicitly approved
2. ALWAYS solve layout using:

   * wb-stack
   * wb-cluster
   * wb-grid
   * wb-split
3. NEVER use:

   * inline styles
   * text-align for layout
   * margin hacks
   * spacer divs
4. ALWAYS apply layout classes to the correct container:

   * not inner wrappers
   * must respect full-width requirement
5. FOLLOW the Layout Decision Tree EXACTLY
6. If unsure:

   * DO NOT invent solution
   * fallback to primitives
7. If primitives cannot solve it:

   * explain WHY before proposing custom CSS

---

## OUTPUT RULES

* produce clean WebBlocks UI markup only
* no extra wrappers
* no custom classes unless necessary
* no inline styles

---

## FAILURE CONDITIONS (MUST AVOID)

* adding `<div style="...">`
* using `text-align: right` for layout
* wrapping layout inside inner div
* ignoring `wb-cluster-between` full-width rule

---

## SUCCESS CRITERIA

* layout expressed purely with primitives
* matches WebBlocks vocabulary
* no hacks
* no overrides

---

# 16. Key Insight

WebBlocks is:

✔ composition system
❌ utility system
❌ CSS playground

---

# END


### Labelled filter forms

Use `wb-filter-bar wb-filter-bar--fields` with one `wb-filter-bar-fields` flow.
Put every labelled control in a direct `wb-field` child; do not combine fields
with `wb-stack` or gap utilities. The field gap is `--wb-s1`; the gap between
wrapped field rows is `--wb-s5`. Fields stretch within each flex line and place
labels above equal-height controls. Controls and action buttons use 2.75rem
block sizing, so their centers align without empty labels or offsets.

The complete action group participates at its intrinsic width. It stays beside
fields when space permits and moves together to the next line otherwise,
always at the inline end. Only a group wider than the entire container may wrap
its buttons. No field-column width or forced new row constrains the actions.
Search uses `wb-filter-bar-search`: full row below 70rem of container width,
then a flexible 18rem basis with twice the growth of other fields. Other fields
use a flexible 10rem basis, bounded by the available width. Native selects stay
within their field regardless of option text length. The layout needs only CSS
Flexbox, field grids, and container queries; no measurement JavaScript.

```html
<form class="wb-filter-bar wb-filter-bar--fields" method="get">
  <div class="wb-filter-bar-fields">
    <div class="wb-field wb-filter-bar-search">
      <label class="wb-label" for="filter-search">Search</label>
      <input class="wb-input" id="filter-search" name="search" type="search">
    </div>
    <div class="wb-field is-filtered">
      <label class="wb-label" for="filter-status">Status</label>
      <select class="wb-filter-select" id="filter-status" name="status">
        <option value="">All statuses</option>
        <option value="published" selected>Published</option>
      </select>
    </div>
    <div class="wb-filter-bar-actions">
      <div class="wb-action-group">
        <button class="wb-btn wb-btn-primary" type="submit">Filter</button>
        <a class="wb-btn wb-btn-secondary" href="?">Reset</a>
      </div>
    </div>
  </div>
</form>
```

Hosts retain localized labels, values, URLs and default-state detection. Use
Filter and Reset labels, translated for the current locale. Show Reset only
when it restores default filters or a non-default sort that it controls, and
preserve access scope and parent context in its URL. Live search uses the
search input's built-in clear control. Do not add empty labels, spacer
elements, manual action offsets or downstream alignment styles.

For a selected filter value that differs from its scoped default, add
`is-filtered` to its `wb-field` inside `wb-filter-bar`. UI supplies the accent
border and soft fill using the current theme; the host owns default detection
and class updates on selection, reset and search clearing. It adds no status
text or filter chips and does not imply a completed request. Disabled/error
controls and focus rings retain their existing styles. See the
[selected filter contract](packages/webblocks/INTEGRATION.md#selected-filter-fields).

## Chart integration

`wb-chart` provides dependency-free, table-driven SVG line and grouped bar charts.
Use the [package Chart contract](packages/webblocks/INTEGRATION.md#chart) for
source-table anatomy, limits, keyboard behavior, lifecycle and ownership rules.
Live local examples: [Chart](docs/chart.html).

## Bounded measurements

Use native `meter.wb-meter` for bounded values such as poll percentages. See the
[package meter contract](packages/webblocks/INTEGRATION.md#meter) and
[examples](docs/meter.html). Hosts own values and accessible localized text; UI
owns the native track/fill styling. Loading progress keeps its existing contract.

## Action feedback

Product-owned actions use the shared WebBlocks Action Feedback standard.
See [the public contract](docs/action-feedback.md) and the package integration
reference. Do not fork generic request locks/feedback templates downstream.
Existing detailed update modals, stages, elapsed time and recovery remain owned
by the update host/Publisher Client.

Small outcomes can opt into `data-wb-action-feedback="adjacent"` and the
`wb-action-feedback`/`wb-action-result` composition. The shared runtime renders
pending/success/error beside the unchanged control. Explicit verified outcomes
go to `finish({status, message})` or `WBActionFeedback.result`; plain `finish()`
never implies success. Copy/generation reuse the same renderer when opted in.
Existing default feedback, validation alerts and detailed job flows remain
compatible. See [live examples](docs/action-feedback.html) and the public contract
for localization, slots, persistence and stateful controls.
