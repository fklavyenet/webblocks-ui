# WebBlocks UI — Primitive Boundary Map

## Purpose

This file defines what counts as a primitive, what does not, and where the current shipped families belong.

Source of truth:

- `packages/webblocks/src/css/`
- `packages/webblocks/src/js/`
- `packages/webblocks/build.sh`

## Classification Model

WebBlocks uses these buckets:

1. Foundation
2. Layout helpers
3. UI primitives
4. Surfaces
5. Patterns
6. Interactive hooks

## Foundation

Foundation is not a primitive layer.

Foundation includes:

- tokens
- dark mode overrides
- accent, preset, radius, density, shadow, font, border axes
- reset
- global element styling

Foundation sets system rules. It does not provide page building blocks by itself.

## Layout Helpers

Layout helpers are not UI primitives.

They solve structure and flow only.

Canonical layout helpers:

- `wb-container*`
- `wb-section*`
- `wb-stack*`
- `wb-cluster*`
- `wb-split`
- `wb-grid*`
- `wb-grid-auto*`
- `wb-row`
- `wb-col-*`

## UI Primitives

A primitive is a reusable UI building block with a clear local contract.

Canonical primitive families include:

- button
- badge
- background media
- media
- form controls and field system
- table
- modal
- dropdown
- tabs
- accordion
- collapse
- breadcrumb
- pagination
- avatar
- toast
- divider
- popover
- drawer
- radio-card
- rating
- meter
- action controls
- local editorial body copy
- icons

Examples:

- `wb-btn`
- `wb-media`
- `wb-input`
- `wb-file`
- `wb-color`
- `wb-range`
- `wb-table`
- `wb-modal`
- `wb-dropdown`
- `wb-tabs`
- `wb-pagination`
- `wb-rich-text`
- `wb-marker-list`

Primitives are controls and local UI contracts.

They are not framed content regions.

`wb-rich-text` is a CSS-only scoped typography primitive for sanitized editorial body copy.

`wb-marker-list` is the hand-authored counterpart: a `ul` or `ol` that keeps its bullets or numbers. The global reset drops markers on every list so structural lists — nav, breadcrumb, pagination — do not each have to opt out, and `wb-rich-text` opts editor output back in. Anything hand-written outside a rich-text wrapper opts in through this class.

`wb-background-media` is an opt-in visual primitive for an existing semantic root. It does not create a surface, change the root's layout, or make `wb-section` background-aware by default.

```html
<section
  class="wb-section wb-background-media wb-background-media--overlay-medium"
  style="--wb-background-media-image: url('/media/section.webp'); --wb-background-media-position: center;"
>
  ...
</section>
```

Boundary rules for `wb-background-media`:

- the host owns media selection, URL safety, and the semantic root
- the image is decorative; accessible content remains real child markup
- no overlay modifier means the soft default
- supported modifiers are `wb-background-media--overlay-none`, `wb-background-media--overlay-medium`, and `wb-background-media--overlay-strong`
- `--wb-background-media-position` defaults to `center`; hosts should allowlist accepted CSS positions
- do not add it when no background image custom property is present

Boundary rules for `wb-rich-text`:

- it is not a layout helper or a replacement for `wb-stack`
- it is not a pattern and it is not a WYSIWYG/editor contract
- it scopes body-copy rules to one wrapper instead of changing global typography
- headings, media, tables, buttons, figures, and larger composition blocks stay in their own primitives, surfaces, or patterns

```html
<ul class="wb-marker-list">
  <li>Pin an explicit tag, never <code>@master</code></li>
  <li>Improve shared primitives upstream
    <ul>
      <li>Never copy design-system CSS down</li>
    </ul>
  </li>
</ul>
```

Boundary rules for `wb-marker-list`:

- it goes on the `ul` or `ol` itself, never on a wrapper
- nested lists inherit it; do not repeat the class on a child list
- markers use `list-style: revert`, so the browser's `disc` → `circle` → `square` ladder is deliberate — do not pin a single marker type in host CSS
- it is redundant inside `wb-rich-text`, which already restores markers
- it is not a surface: it has no frame, background, or padding of its own
- structural lists — nav, breadcrumb, pagination, tabs, `wb-inline-list` — stay marker-less and must not use it
- do not confuse it with `wb-list`, which is the framed list-group surface built from `wb-list-item` rows

Overlay boundary inside primitives:

- `wb-modal` = canonical top-layer primitive for confirms, forms, action dialogs, and content-first viewer usage
- `wb-overlay-root` is shared runtime infrastructure, not a public page-level primitive to author directly
- gallery viewer behavior belongs to `wb-modal` usage, while `wb-gallery` itself belongs to patterns
- slider behavior belongs to the `wb-slider` pattern plus interactive hooks, not to a primitive
- cookie consent preference centers also belong to `wb-modal` usage, while `wb-cookie-consent` itself belongs to patterns plus interactive hooks

Overlay Stack Standard:

- `wb-modal` remains the canonical public top-layer primitive for focused dialog-like experiences
- `wb-overlay-root` remains shared runtime infrastructure and is not authored as a public page primitive
- runtime-owned overlays that can escape normal flow must mount, portal, or hoist into `#wb-overlay-root` when enhanced JS behavior is active
- nested overlays must not remain clipped by local containers, cards, drawers, or parent modal bodies
- a nested modal, picker, or dialog must render above the opener overlay, not inside its visual clipping context
- only the topmost overlay receives pointer and keyboard interaction
- Escape closes the topmost overlay first
- body scroll locking must be stack-aware
- focus should return to the opener of the overlay that just closed when practical
- `wb:overlay:close-request` is the canonical overlay-level hook for unsaved-change guards before user-initiated overlay close attempts
- host apps own dirty-state policy and any follow-up confirmation UI; a save/discard-confirmed programmatic close should not trigger `wb:overlay:close-request`
- backdrop and modal stacking must be deterministic rather than relying only on incidental DOM order
- do not introduce a public `wb-overlay` primitive or a second lightbox/viewer primitive beside `wb-modal`
- do not teach `panel` as a generic public noun; `panel` may remain only in scoped internal names such as `wb-popover-panel`, `wb-collapse-panel`, or `wb-auth-panel`

Feedback and toast standard:

- acknowledgements that can expire may use a toast outside normal layout flow, without pushing the topbar, page header, main content, cards or forms downward
- operation results that need to stay visible use inline `wb-alert`; panels may keep all action results inline
- validation errors and user-correctable failures belong inline at the top of the related form, card, or section using contextual feedback primitives such as `wb-alert`
- persistent warnings or blocking failures belong inline in the related card or section
- page-global alerts are reserved for truly global or system-level states
- toasts are not modals: no backdrop, focus trap, body scroll lock, or page interaction blocking
- toast containers should stay outside normal layout flow, preferably inside `#wb-overlay-root.wb-overlay-root`
- `.wb-overlay-layer.wb-overlay-layer--toast` is optional for applications that already manage overlay layers; it is not required for simple app markup
- dismiss controls must be real buttons with accessible labels

Canonical toast markup:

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

Compact single-message toast:

```html
<div class="wb-toast wb-toast-success" role="status">
  <div class="wb-toast-body">
    <span>Message sent. Thanks for your message.</span>
  </div>
  <button type="button" class="wb-toast-close" aria-label="Dismiss">×</button>
</div>
```

Link list leading visual standard:

- use `ul.wb-link-list` or `ol.wb-link-list` with direct `li` children; each linked row is `li > a.wb-link-list-item`
- `wb-link-list-item` is a two-column row: `wb-link-list-main` beside `wb-link-list-desc`
- a row with a leading thumbnail or icon must also carry `wb-link-list-item--media`, which adds the leading column; without it the visual consumes the main column
- `wb-link-list-thumb` is the square image slot, `wb-link-list-icon` the icon slot; use one or the other, not both
- the host owns the `<img>`, its `src`, and its alt text
- below 960px the row keeps the leading column and the description spans the full width

```html
<ul class="wb-link-list">
  <li>
    <a class="wb-link-list-item wb-link-list-item--media" href="/games/blockfall">
      <img class="wb-link-list-thumb" src="/media/blockfall.jpg" alt="">
      <div class="wb-link-list-main">
        <span class="wb-link-list-title">Blockfall</span>
        <span class="wb-link-list-meta">Arcade puzzle</span>
      </div>
      <div class="wb-link-list-desc">Turn, stack, and clear glowing rows.</div>
    </a>
  </li>
</ul>
```

Promo split standard:

- `wb-promo` is the promo/hero panel: copy on one side, actions on the other
- `wb-promo--split` switches it to copy beside a foreground image and left-aligns the actions
- the image column is `wb-promo-media`; the host owns the `<img>`, its `src`, and its alt text
- use `wb-promo--split` for a foreground image; keep the plain `wb-promo` when the image is a background
- the split grid collapses to one column at 900px

```html
<section class="wb-card wb-promo wb-promo--split">
  <div class="wb-card-body wb-promo-copy wb-stack wb-gap-3">
    <h1 class="wb-promo-title">Ship faster</h1>
    <p class="wb-promo-text">Composable content operations.</p>
    <div class="wb-promo-actions wb-cluster wb-cluster-2">
      <a class="wb-btn wb-btn-primary" href="/signup">Get started</a>
    </div>
  </div>
  <figure class="wb-promo-media"><img src="/media/hero.jpg" alt=""></figure>
</section>
```

Rating standard:

- `wb-rating` is the canonical star rating primitive, split into a read-only average display and an interactive input
- `wb-rating-stars` is the read-only average: five fixed SVG stars matching `wb-icon-star-filled`, with a partial gold fill driven by `--wb-rating-value` (a percentage), plus `role="img"` and an `aria-label` carrying the numeric average
- the empty span markup stays unchanged; the self-contained masks require neither icon CSS nor JavaScript. Fill starts at the writing direction's inline start, and values are visually clamped to 0–100%. The input uses the same SVG mask and retains its original `★` text as a no-CSS fallback.
- `wb-rating-input` is a no-JavaScript input where each star is its own submit control; enabled hover previews the pointed star and every star before it, overriding the saved selection until pointer leave, and `aria-pressed="true"` on a star persists a chosen value on re-render
- the input degrades safely without JavaScript because each star is a real submit button; enhanced JS is optional, not required
- colors and size are host-overridable per instance with `--wb-rating-color` (filled), `--wb-rating-empty` (unfilled, defaults to `--wb-border`), and `--wb-rating-size`
- `wb-rating` carries no form logic, endpoints, storage, or CSRF; the host owns the form action, hidden fields, submission, aggregation, and any per-visitor rules
- it is a primitive, not a pattern: it does not own a visible heading, card chrome, or summary copy — compose those with neighboring primitives and surfaces

Canonical read-only average:

```html
<span class="wb-rating-stars" style="--wb-rating-value: 86%"
      role="img" aria-label="Average 4.3 out of 5"></span>
```

Canonical interactive input:

```html
<form class="wb-rating-input" method="post" action="/ratings">
  <button type="submit" name="rating_value" value="1" aria-label="1 star">★</button>
  <button type="submit" name="rating_value" value="2" aria-label="2 stars">★</button>
  <button type="submit" name="rating_value" value="3" aria-label="3 stars">★</button>
  <button type="submit" name="rating_value" value="4" aria-label="4 stars">★</button>
  <button type="submit" name="rating_value" value="5" aria-label="5 stars">★</button>
</form>
```

## Selected filter fields

Use `wb-field is-filtered` inside `wb-filter-bar` for a selected filter value
that differs from its scoped default. Direct `wb-input`, `wb-select` and
`wb-filter-select` controls use the current accent border and soft background.
Hosts own the class and default detection; UI adds no status text or chip row.
Disabled/error and focus styles remain intact. See the
[filter contract](packages/webblocks/INTEGRATION.md#selected-filter-fields).

## Surfaces

Surfaces are visible structured regions that are larger than a single primitive but smaller than a full page pattern.

Canonical surfaces include:

- `wb-card`
- `wb-stat`
- `wb-toolbar`
- `wb-filter-bar`
- `wb-callout`
- `wb-empty`
- `wb-list`
- `wb-link-list`
- `wb-promo`
- `wb-page-header`
- `wb-settings-section`

Boundary rules:

- `wb-card` is a surface, not a primitive
- `wb-card` is the canonical global container surface and the only generic framed surface noun
- dashboard work areas still use `wb-card`
- `wb-page-header` is a page-context surface, not a generic layout helper
- `wb-settings-section` belongs to settings-shell vocabulary
- page-header titles and page-intro titles are family-specific contracts, not one shared generic title primitive

## Framed Surface Naming Rule

- `wb-card` is the ONLY generic framed surface.
- `wb-panel` is forbidden as a generic class.
- `wb-box` is forbidden as a generic class.
- `*-panel` naming is allowed ONLY for component-internal parts such as `wb-popover-panel`, `wb-collapse-panel`, `wb-auth-panel`, or other scoped pattern/component structures.

DO:

```html
<div class="wb-card">...</div>
```

DO NOT:

```html
<div class="wb-panel">...</div>
<div class="wb-box">...</div>
```

## What Is Not A Primitive

These are not primitives even if they are reusable:

- `wb-card`
- `wb-callout`
- `wb-stat`
- `wb-toolbar`
- `wb-filter-bar`
- `wb-empty`
- `wb-list`
- `wb-link-list`

They are surfaces because they group content as visible framed regions.

## Patterns

Patterns are screen-level or page-level compositions.

Canonical pattern families:

- `wb-auth-shell`
- `wb-dashboard-shell`
- `wb-settings-shell`
- `wb-content-shell`
- `wb-cookie-consent`
- `wb-slider`
- `wb-page-intro`
- marketing families such as `wb-hero` and footer structures
- topbar compositions such as `wb-language-switcher`, `wb-auth-entry`, and `wb-user-menu`

Topbar menu boundary:

- `wb-dropdown`, `wb-topbar-action`, `wb-topbar-user`, and `wb-avatar` remain the underlying primitives
- `wb-language-switcher`, `wb-auth-entry`, and `wb-user-menu` only standardize their composition inside application topbars
- WebBlocks UI owns layout, variants, responsive presentation, and dropdown interaction
- host applications own locale URLs, current-language copy, user data, authorization, menu visibility, CSRF, and logout behavior

Patterns are what users should usually start from for real pages.

## Interactive Hooks

Some shipped behavior contracts are not class-first.

Examples:

- `data-wb-toggle`
- `data-wb-target`
- `data-wb-dismiss`
- `data-wb-tooltip`
- `data-wb-collapse`
- `data-wb-nav-group`
- `data-wb-ajax-toggle`
- `data-wb-password-toggle`
- `data-wb-password-generate`
- `data-wb-copy`
- `data-wb-slider`
- `data-wb-slider-prev`
- `data-wb-slider-next`
- `data-wb-slider-dots`
- `data-wb-cookie-consent`
- `data-wb-cookie-consent-open`
- `data-wb-cookie-consent-accept`
- `data-wb-cookie-consent-reject`
- `data-wb-cookie-consent-save`
- `data-wb-update-indicator`
- `data-wb-update-indicator-url`
- `data-wb-update-indicator-label`

These are not UI primitives.
They are interaction hooks owned by shipped JS and attribute-driven CSS behavior.

Password generation ownership rule:

- use `data-wb-password-generate` on a `wb-input-addon-btn` button with `data-wb-target`
- use `data-wb-password-confirm` when generation should also fill a confirmation input
- WebBlocks UI owns secure random generation, localized live announcements, and password-toggle synchronization

Clipboard ownership rule:

- use `data-wb-copy` with `data-wb-target` for password fields, API keys, URLs, code, identifiers, and other copyable UI values
- WebBlocks UI copies form-control values or ordinary element text, owns the empty-target disabled state, Clipboard API failure handling, and localized live announcements
- downstream projects must not copy either behavior into page JavaScript; use `WBPasswordGenerator.init(root)` or `WBClipboard.init(root)` after inserting modal content when an explicit resync is useful

Nav-group ownership rule:

- put `data-wb-nav-group` on `.wb-nav-group`
- use `.wb-nav-group-toggle` on the existing button or a first-child summary in a native details root
- keep items in `.wb-nav-group-items` for either form
- use `open` for native state and `data-wb-nav-group-open` or an active child for runtime initialization
- WebBlocks UI owns legacy state, sibling accordion behavior, the `WBNavGroup` API, and `wb:navgroup:*` events
- downstream projects must not add a parallel toggle attribute or reimplement nav-group JavaScript

Tabs ownership rule:

- pair each `[data-wb-tab="panel-id"]` control with a tabs panel carrying that `id`
- WebBlocks UI owns `is-active`, `hidden`, `aria-hidden`, `aria-selected`, and keyboard focus state when tabs change
- hosts may render the initial inactive panels with `hidden` and `aria-hidden="true"`; the shared runtime removes those states when a panel is activated

Cookie Consent classification rule:

- Cookie Consent is not a primitive
- it is a pattern plus interactive hooks
- it composes `wb-card`, `wb-btn`, form controls, layout primitives, and one `wb-modal` preference center

Slider classification rule:

- Slider is not a primitive
- it is a pattern plus interactive hooks
- it composes media, buttons, icons, layout helpers, and normal content inside each `wb-slide-content` slot
- `wb-slider-viewport` and `wb-slider-track` are pattern anatomy for movement, not generic layout helpers

## What Is Not Canonical Primitive Vocabulary

Do not treat these as current canonical primitive contracts:

- `wb-page`
- `wb-page-center`
- `wb-btn-block`
- `wb-stack-sm`
- `wb-stack-md`
- `wb-align-center`
- `wb-checkbox`
- a second framed-surface noun beside `wb-card`
- a generic page-title class shared across page-header and page-intro contexts

## Alias Rules

Aliases may ship, but they are not equal canonical vocabulary.

Examples:

- `wb-shell*` is legacy compatibility for dashboard shell
- `wb-sidebar-header` is an older alias beside `wb-sidebar-brand`
- old tab names remain compatible but should not be the first documented path

## Practical Rule

When choosing between two valid nouns:

- prefer the more global, clearer, more reusable canonical family
- prefer `wb-card` over any second framed-surface synonym
- prefer shell vocabulary only inside its shell boundary

## Final Model

WebBlocks is not primitive-first in usage.

It is:

- pattern-first for real pages
- primitive-based for composition
- utility-supported for small adjustments
- enforced by shipped source, not by invented examples

## Table layout

`wb-table` retains automatic native column sizing. Optional `wb-table-fixed`
uses fixed layout; `wb-table-col` applies `--wb-table-col-width` on `col` or
cells (first-row cells in fixed layout). `wb-table-fit` keeps automatic columns
compact. Fixed tables need explicit widths for compact/key/action columns.
Use `wb-table-wrap-text` or `wb-table-nowrap` on cells, or
`wb-table-truncate` on a text-only child with a route to its full value.
Sizing never opts into clipping. See the
[integration contract](packages/webblocks/INTEGRATION.md#table-layout-column-widths-and-text-overflow)
and [live examples](docs/primitives.html#table-layout).

## Table sorting

`wb-table-sort` is the native button (or server link) inside a sortable
`th[data-wb-sort="key"]`. Opt in on the existing `wb-table` with
`data-wb-table-sort="client"` for complete local datasets or `"server"` for remote
lists. `WBTableSort` owns accessible direction state and controls; hosts own data,
filters and pagination. No extra table wrapper or surface is needed. See
[sorting examples](docs/table-sort.html) and the
[integration contract](packages/webblocks/INTEGRATION.md#table-sorting).

## Detail list

New detail lists use `wb-detail-list` on a native `dl`. Deprecated div/span
markup retains its original v2 styling for compatibility. Each direct
`div.wb-detail-row` groups `dt.wb-detail-label` and `dd.wb-detail-value`.
The default is horizontal with row separators. Add `wb-detail-list--borderless`
for horizontal without separators, or `wb-detail-list--stacked` for a term above
an indented description without separators. Horizontal forms stack at 640 px.
`wb-detail-value-mono` styles a `dd` that holds machine strings.

Use it for term/description or independent name/value associations. Use
`table.wb-table` with `th[scope="row"].wb-table-key` and `td` for field/value
table summaries and comparable records. A detail page does not imply a detail
list; visual rows and separators do not determine HTML semantics. See the
[contract](packages/webblocks/INTEGRATION.md#semantic-detail-lists-and-tables)
and [three live examples](docs/pattern-admin-standards.html#detail-lists).

## Chart

`wb-chart` is an interactive data-visualization component, not a generic surface.
Use `wb-card` around it when a framed surface is needed. It enhances semantic
tables into SVG line or grouped bar charts without external dependencies. Hosts
keep data collection, authorization, aggregation and table/modal ownership.
See [Chart examples](docs/chart.html) and the
[Chart integration contract](packages/webblocks/INTEGRATION.md#chart).

## Meter

`wb-meter` styles a native, read-only `<meter>` with a bounded `min`, `max` and
`value`. Use it for poll percentages and other measurements, with an accessible
name and visible formatted value. It needs no JavaScript or inline CSS. Hosts own
measurement data; UI owns its themed track and fill. See
[the contract](packages/webblocks/INTEGRATION.md#meter).


## Native Accordion

`wb-accordion` supports native `details.wb-accordion-item` with a first-child
`summary.wb-accordion-trigger` and a `wb-accordion-body` (direct or wrapped in
`wb-accordion-content`). Use `open` for state and a shared, group-unique `name`
for single-open groups without JavaScript. Existing button/div structures remain
supported. The runtime API accepts either trigger type; native toggle events are
asynchronous. See [the accordion contract](packages/webblocks/INTEGRATION.md#accordion).


## Native Progress

`progress.wb-progress-bar` represents task completion with native `value` and
`max`; omit `value` for indeterminate work. Provide an accessible name and visible
status text. The existing color and thin/thick modifiers also apply to native
bars, without JavaScript or a child fill. Legacy div/fill progress bars and their
width-based updates remain supported. See [examples](docs/progress.html) and
[the contract](packages/webblocks/INTEGRATION.md#progress-bar).


## Native Collapse Panel

`details.wb-collapse-panel` with a first-child `summary.wb-collapse-trigger`
provides native disclosure. Use `open` for state and keep one `wb-collapse-body`,
optionally inside the existing `wb-collapse` wrapper. Native interaction and
natural content height need no JavaScript. Existing div/button panels and
standalone collapse remain supported. `WBCollapse` accepts the details root id;
optional external `data-wb-collapse` controls use that same id. See
[examples](docs/collapse.html) and
[the contract](packages/webblocks/INTEGRATION.md#collapse).

Accordion and collapse panel headings receive a UI-owned inline-end chevron.
Remove manually supplied disclosure icons when upgrading; content icons do not
control or replace the built-in indicator. No icon stylesheet or JavaScript is
required for the native indicator.


## Native Modal and Drawer

Opt in with `dialog.wb-modal` or `dialog.wb-drawer`, keeping the existing inner
anatomy, modifiers, data hooks, lifecycle events and WBModal/WBDrawer APIs.
Open via WebBlocks so the shared manager can call `showModal()` and coordinate
native modality, close guards, nested layers, native forms and focus return.
Do not author `open`, `is-open`, a root tabindex or a parallel dialog controller.
Existing div roots remain supported. See [examples](docs/native-dialog.html) and
[the native integration contract](packages/webblocks/INTEGRATION.md#overlays-modals-and-confirmation-dialogs).


## Native Dropdown and Popover

Add `popover="manual"` to the existing `wb-dropdown-menu` or `wb-popover-panel`
to use the native Popover API. Keep wrappers, hooks, modifiers and public APIs.
Native panels remain non-modal and normally in source DOM; UI owns positioning, shared
policies and state reconciliation. Existing markup without the attribute keeps
its legacy path. Use manual state for persistent/guarded panels. See
[before/after examples](docs/native-overlays.html) and
[the contract](packages/webblocks/INTEGRATION.md#native-popover-api-for-dropdown-and-popover).


## Semantic statistics and command results

Use `dl.wb-stat > dt.wb-stat-label + dd` for independent statistic name/value
pairs. Keep `wb-stat-value` and optional `wb-stat-delta` inside that single `dd`.
The shared CSS preserves the existing layout; legacy div/span cards remain
supported. Use tables for comparable records and columns.

Command palettes keep native labelled inputs and links/buttons. Group new
results in `ul.wb-cmd-group > li`; legacy div groups still work. Arrow navigation
moves actual DOM focus; Tab, Enter and Space retain native control behavior.
Typing from a result resumes search. Hosts must not add competing focus or
selection handlers. See the package integration guide for the complete anatomy.

Related radio controls use `fieldset.wb-fieldset` with a first-child `legend`.
Every input/select/textarea needs its own label; placeholders and names on a
surrounding search region or dialog do not replace that label. For input groups,
use a separate `label[for]` and matching control id, not a div inside a label.

## Action feedback

`WBActionFeedback` composes busy buttons, compact spinners, native progress and
overlay guards. It owns one transient request registry, not transport or durable
job results. Opt-in `wb-action-feedback` and `wb-action-result` compose compact
adjacent outcomes without replacing the invoked control. Verified success/error
is explicit; plain cleanup never implies success. Copy and generation reuse
the same renderer when opted in. See [Action Feedback](docs/action-feedback.md)
and [live examples](docs/action-feedback.html).

## Outlined administration choices

Use `wb-radio-card--outline`, `wb-radio-card-title`, `wb-radio-card-indicator`
and `wb-radio-card-value` for neutral administration selections. Add
`wb-radio-group--grid` for responsive equal-sized choices. See the
[selection-card contract](packages/webblocks/INTEGRATION.md#administration-selection-cards)
and [live examples](docs/selection-cards.html). Legacy filled cards remain supported.

## Visible radio and checkbox cards

Use `wb-radio-card--control` for compact selection cards with a visible native
radio or checkbox and immediate checked/focus styling. Rich content keeps its
native label separate from independent image controls. Existing hidden-control
cards remain compatible. See the [package integration contract](packages/webblocks/INTEGRATION.md#visible-selection-controls-v2520) and the
[source/dist regression fixture](packages/webblocks/tests/visible-choice.html).
