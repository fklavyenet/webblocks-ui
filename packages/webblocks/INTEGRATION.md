# WebBlocks UI - Integration Reference

Implementation-accurate integration guide for developers and AI agents using shipped WebBlocks UI assets.

This document is sourced from `packages/webblocks/src/` and `packages/webblocks/build.sh`, not from docs pages.

---

## Installation

### Local dist files

Production builds use the standard dist files:

```html
<link rel="stylesheet" href="dist/webblocks-ui.css">
<link rel="stylesheet" href="dist/webblocks-icons.css">
<script src="dist/webblocks-ui.js" defer></script>
```

Minified dist artifacts are not published by the canonical build.

Readable local development usage uses the same files:

```html
<link rel="stylesheet" href="dist/webblocks-ui.css">
<link rel="stylesheet" href="dist/webblocks-icons.css">
<script src="dist/webblocks-ui.js" defer></script>
```

### CDN

Production CDN usage uses the standard dist files:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/fklavyenet/webblocks-ui@v<VERSION>/packages/webblocks/dist/webblocks-ui.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/fklavyenet/webblocks-ui@v<VERSION>/packages/webblocks/dist/webblocks-icons.css">
<script src="https://cdn.jsdelivr.net/gh/fklavyenet/webblocks-ui@v<VERSION>/packages/webblocks/dist/webblocks-ui.js" defer></script>
```

Minified CDN paths are not part of the canonical package output.

Readable CDN files for development use the same paths:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/fklavyenet/webblocks-ui@v<VERSION>/packages/webblocks/dist/webblocks-ui.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/fklavyenet/webblocks-ui@v<VERSION>/packages/webblocks/dist/webblocks-icons.css">
<script src="https://cdn.jsdelivr.net/gh/fklavyenet/webblocks-ui@v<VERSION>/packages/webblocks/dist/webblocks-ui.js" defer></script>
```

Notes:

- `webblocks-icons.css` is optional unless you use `<i class="wb-icon wb-icon-*">`
- `webblocks-ui.css` includes WebBlocks tokens, UI primitive source output, layouts, utilities, and patterns; game-specific classes now live in the standalone WebGames UI package
- `webblocks-ui.js` exposes `window.*` APIs and data-attribute behavior for interactive patterns
- `.min.css` / `.min.js` artifacts are not published by the canonical build
- replace `<VERSION>` with the value from `packages/webblocks/VERSION` when linking a tagged CDN release

---

## Starting Point

Start from patterns, not primitives.

Use [`../../PATTERNS.md`](../../PATTERNS.md) to choose a canonical auth, dashboard, form, or marketing starting point first. Use this file after that to confirm the shipped primitive, shell, utility, and API names.

---

## Core Rules

- every public class uses the `wb-` prefix
- use semantic HTML first, then apply WebBlocks classes
- compose layouts with shipped primitives first: `wb-stack`, `wb-cluster`, `wb-split`, `wb-grid`, `wb-grid-auto`
- introduce custom wrapper classes only as a last resort after primitive composition is exhausted
- use design tokens and shipped utilities instead of hardcoded colors, radii, or spacing
- interactive behavior is opt-in through `data-wb-*` attributes or `window.WB*` APIs
- build order is strict: foundation -> base -> UI primitive source files -> layouts -> patterns -> utilities
- if you modify source CSS, JS, or icons in this package, rebuild `dist/` with `./build.sh`

### Table layout, column widths and text overflow

The default `wb-table` remains a full-width native table with automatic layout.
Existing headers, body wrapping, key/action columns and `wb-table-break` keep
their behavior. All options below are CSS-only and opt-in.

| Option | Placement and behavior |
| --- | --- |
| `wb-table-fixed` | On `table.wb-table`: use native `table-layout: fixed`. Widths come from `colgroup`, then first-row cells; unspecified columns share the remaining space. Without widths, columns share it equally. |
| `wb-table-col` | On `col`, `th` or `td`: set `--wb-table-col-width` to a CSS length or percentage, e.g. `9rem` or `25%`. Prefer `colgroup` for a whole column. In fixed layout, cell widths must be in the first row. |
| `wb-table-fit` | On `th`/`td` in automatic layout: keep a column compact and its text unbroken, like a short ID, status or date. Put it on the header and relevant body cells. |
| `wb-table-wrap-text` | On `th`/`td`: allow wrapping, including inside an unbroken URL/hash. Overrides the default unbroken header and compact-cell text behavior. |
| `wb-table-nowrap` | On `th`/`td`: keep text on one line without clipping it. The wrapper can scroll. The existing `wb-nowrap` utility is also supported. |
| `wb-table-truncate` | On a text-only child such as `span`: single-line ellipsis within an allocated width. Use fixed layout for predictable sizing. Never apply it to a cell, sort button or action container. |

Automatic layout treats explicit widths as sizing hints; content can require
more space. Fixed layout does not measure body content to determine widths.
In that mode, `wb-table-fit`, `wb-table-key` and `wb-table-actions` stop applying
their intrinsic width hints, but retain existing text and control behavior. Assign enough width
through `colgroup` for their complete labels and controls. A first-row cell
using `wb-table-col` and the width variable also works with these classes.
Leave at least one content column unspecified to absorb the remaining space.
Native tables do not provide a flex ratio API or grid-style min/max guarantees.

```html
<div class="wb-table-wrap">
  <table class="wb-table wb-table-fixed" style="min-width: 32rem">
    <caption>Documents</caption>
    <colgroup>
      <col>
      <col class="wb-table-col" style="--wb-table-col-width: 25%">
      <col class="wb-table-col" style="--wb-table-col-width: 8rem">
    </colgroup>
    <thead><tr>
      <th scope="col">Document</th><th scope="col">Status</th><th scope="col">Actions</th>
    </tr></thead>
    <tbody><tr>
      <td><span class="wb-table-truncate">Annual planning and delivery report</span></td>
      <td class="wb-table-nowrap">Published</td>
      <td class="wb-table-actions"><a class="wb-action-link" href="/documents/annual-report">Open report</a></td>
    </tr></tbody>
  </table>
</div>
```

Choose one text policy per cell. Layout and width classes never automatically
clip content. Truncation needs a constrained width; in automatic layout it may
still widen the column. Keep the complete text in the DOM and provide a visible,
keyboard-accessible route to the full value, such as the example's Open report
link. Do not rely on `title` alone. Do not truncate keys or row actions.
For narrow fixed tables, allocate readable column widths and, when needed,
a host-owned table `min-width`; keep `wb-table-wrap` as the scrolling surface.
Do not use cell clipping to hide a control that does not fit.

See the [live examples](../../docs/primitives.html#table-layout) and the
dependency-free [browser checks](tests/table-layout.html).

### Intrinsic table key columns

For semantic tables whose row headers act as compact keys, add `wb-table-key` to
each key `th`. The key column uses its intrinsic content width instead of a fixed
percentage. Keys remain unbroken; if a key and its values cannot fit, the owning
`wb-table-wrap` provides horizontal scrolling rather than truncating either cell.

```html
<div class="wb-table-wrap">
  <table class="wb-table">
    <tbody>
      <tr><th scope="row" class="wb-table-key">Version</th><td>2.26.3</td></tr>
      <tr><th scope="row" class="wb-table-key">Release channel</th><td>Stable</td></tr>
    </tbody>
  </table>
</div>
```

Use `table`, `th`, and `td` when the content is tabular. Do not change tabular
content to `dl`, `dt`, and `dd` solely to obtain a particular visual layout.

### Semantic detail lists and tables

Use `dl.wb-detail-list` for term/description or name/value associations, such as
a glossary, questions and answers, or independent metadata facts. Use native
`dt.wb-detail-label` and `dd.wb-detail-value`; each direct `div.wb-detail-row`
groups one term and one description. A description may contain several
paragraphs, links, or other appropriate content. The grouping div has no semantic
replacement role. In new or rewritten markup, do not put these classes on div/span substitutes for `dl`,
`dt`, or `dd`, and do not add table, heading, or list roles to simulate semantics.

The same markup supports three CSS-only presentations:

| Root classes | Presentation |
| --- | --- |
| `wb-detail-list` | Horizontal term/description pairs with row separators (default) |
| `wb-detail-list wb-detail-list--borderless` | Horizontal pairs without row separators |
| `wb-detail-list wb-detail-list--stacked` | Term above an indented description, without row separators |

Choose one presentation. Both horizontal forms stack at viewport widths of
640 px or less. The stacked form retains its logical inline-start indentation
in LTR and RTL. Terms and descriptions share the normal text size; terms use
medium weight. `dd.wb-detail-value-mono` remains available for machine strings.

```html
<dl class="wb-detail-list wb-detail-list--stacked">
  <div class="wb-detail-row">
    <dt class="wb-detail-label">Draft</dt>
    <dd class="wb-detail-value">Unpublished content that can still be edited.</dd>
  </div>
</dl>
```

For a field/value record summary presented as a table, including installation
details and assignment summaries, use `table.wb-table` with
`th[scope="row"].wb-table-key` and `td` inside `wb-table-wrap`. Keep comparable
records and column-based datasets in native tables. Give each table an
accessible name with a caption or `aria-labelledby`/`aria-label`. A read-only
summary needs no invented `Actions` column. A detail page does not automatically
require a description list, and a two-column appearance alone does not decide
the element. Description lists may describe metadata too; choose by the
information relationships, not by the requested styling.

Compatibility: existing div/span-only detail lists retain their original v2
styling, including small muted labels, original columns and 640 px stacking.
This authoring style is deprecated; use `dl`/`dt`/`dd` in new or rewritten
description lists, or migrate tabular summaries to native tables. The three
new presentation variants apply to native markup; legacy markup retains its
historical presentation. CSS does not repair semantics and no JavaScript
migration or ARIA substitute is provided. Removing compatibility would require
a future breaking release. See the
[three live examples](../../docs/pattern-admin-standards.html#detail-lists).

### Canonical Vocabulary

Use these nouns first in examples, reviews, and generated markup:

- shells: `wb-auth-shell`, `wb-dashboard-shell`, `wb-settings-shell`, `wb-content-shell`
- layout helpers: `wb-container`, `wb-section`, `wb-stack`, `wb-cluster`, `wb-split`, `wb-grid`, `wb-grid-auto`, `wb-row`, `wb-col-*`
- background media: opt-in `wb-background-media` with host-owned image and position custom properties plus allowlisted overlay modifiers
- global surfaces: `wb-card`, `wb-stat`, `wb-toolbar`, `wb-filter-bar`, `wb-callout`, `wb-empty`, `wb-list`
- shell-local surfaces: `wb-page-header`, `wb-settings-section`
- controls: `wb-btn`, `wb-input`, `wb-select`, `wb-textarea`, `wb-file`, `wb-color`, `wb-range`, `wb-table`, `wb-media`, `wb-dropdown`, `wb-tabs`, `wb-modal`, `wb-drawer`, `wb-popover`, `wb-toast`, `wb-accordion`, `wb-collapse`
- navigation: `wb-navbar`, `wb-sidebar`, `wb-section-nav`, `wb-nav-group`, `wb-menu`, `wb-breadcrumb`, `wb-pagination`
- editorial body copy: `wb-rich-text`

### Classification Rule

Public classification follows UI job:

- primitives = atomic controls and local UI contracts
- surfaces = framed content regions
- patterns = page-level compositions

File structure does not define public classification.

### Forbidden Vocabulary In New Docs

Do not introduce or teach these as current canonical classes:

- `wb-page`
- `wb-page-center`
- `wb-btn-block`
- `wb-stack-sm`
- `wb-stack-md`
- `wb-align-center`
- `wb-checkbox`
- a second framed-surface noun beside `wb-card`
- a generic page-title class shared across page-header and page-intro contexts

### Boundary Rules

- `wb-card` is the canonical global container surface and the only generic framed surface noun
- dashboard work areas also use `wb-card`; do not introduce a second dashboard-only framed surface family
- `wb-page-header` is a page-context surface, not a generic layout wrapper
- `wb-page-header-title` belongs only to `wb-page-header`; `wb-page-intro-title` belongs only to `wb-page-intro`
- `wb-settings-section` belongs to the settings-shell vocabulary
- `data-wb-*` attributes are behavior hooks, not primitive class families
- aliases may still ship, but they are not equal canonical vocabulary in primary examples

### Surface Layer

Surfaces are framed content regions.

They are reusable, but they are not primitives.

Global surfaces:

- `wb-card`
- `wb-callout`
- `wb-stat`
- `wb-toolbar`
- `wb-filter-bar`
- `wb-empty`
- `wb-list`
- `wb-link-list`

Pattern-local surfaces:

- `wb-page-header`
- `wb-settings-section`

Strict rules:

- surfaces must not be treated as primitives, even if they live in `src/css/primitives/`
- classify by UI role, not by file path

### New Class Threshold

Add a new class only when all are true:

1. shipped composition cannot solve the problem cleanly
2. the need repeats across more than one screen or component
3. the new class has one clear contract
4. the name does not duplicate an existing noun or alias
5. the job belongs clearly to one layer

---

## Theme System

Theme state lives on the root `<html>` element.

| Attribute | Values | Notes |
|---|---|---|
| `data-mode` | `light` \| `dark` \| `auto` | default is `auto` |
| `data-accent` | `ocean` \| `forest` \| `sunset` \| `royal` \| `mint` \| `amber` \| `rose` \| `slate-fire` | default is `ocean` |
| `data-preset` | `modern` \| `minimal` \| `editorial` \| `playful` \| `corporate` | optional bundle of axis values |
| `data-radius` | `sharp` \| `soft` | omit attribute for default |
| `data-density` | `compact` \| `comfortable` | omit attribute for default |
| `data-shadow` | `flat` \| `soft` | omit attribute for default |
| `data-font` | `system` \| `modern` \| `editorial` | default is `modern` |
| `data-border` | `none` \| `subtle` \| `medium` \| `bold` \| `dashed` | default comes from tokens |

Example:

```html
<html data-mode="dark" data-accent="forest" data-density="compact">
```

Important:

- `data-mode` is correct; `data-theme` does nothing
- JS setters also accept `default` for `radius`, `density`, and `shadow`; the theme engine removes the matching attribute to return to default
- presets set multiple axes at once, then individual axis setters can override them

Theme button hooks supported by `WBTheme`:

```html
<button data-wb-mode-set="dark">Dark</button>
<button data-wb-mode-cycle>Cycle mode</button>
<button data-wb-preset-set="editorial">Editorial</button>
<button data-wb-accent-set="forest">Forest</button>
<button data-wb-radius-set="soft">Soft</button>
<button data-wb-radius-set="default">Default radius</button>
<button data-wb-density-set="compact">Compact</button>
<button data-wb-shadow-set="soft">Soft shadow</button>
<button data-wb-font-set="editorial">Editorial font</button>
```

---

## Design Tokens

Never hardcode colors or layout values inside WebBlocks source CSS.

| Group | Common tokens |
|---|---|
| surfaces | `--wb-bg`, `--wb-surface`, `--wb-surface-2`, `--wb-surface-3`, `--wb-overlay` |
| text | `--wb-text`, `--wb-muted`, `--wb-white`, `--wb-black` |
| border | `--wb-border` |
| accent | `--wb-accent`, `--wb-accent-hover`, `--wb-accent-active`, `--wb-accent-soft`, `--wb-accent-softer`, `--wb-accent-border`, `--wb-accent-text`, `--wb-accent-on`, `--wb-accent-ring`, `--wb-accent-ring-rgb`, `--wb-accent-selection`, `--wb-accent-glow-rgb` |
| backward-compat aliases | `--wb-primary`, `--wb-primary-dark`, `--wb-primary-soft` |
| semantic | `--wb-success`, `--wb-success-dark`, `--wb-success-soft`, and same pattern for `warning`, `danger`, `info` |
| spacing | `--wb-s1` through `--wb-s20` |
| radius | `--wb-r-sm`, `--wb-r-md`, `--wb-r-lg`, `--wb-r-xl`, `--wb-r-full` |
| shadows | `--wb-shadow-sm`, `--wb-shadow-md`, `--wb-shadow-lg`, `--wb-shadow-xl` |
| typography | `--wb-font`, `--wb-font-heading`, `--wb-font-mono`, `--wb-font-size-xs` through `--wb-font-size-xl` |
| layout | `--wb-sidebar-w`, `--wb-content-w` |
| z-index | `--wb-z-dropdown`, `--wb-z-modal`, `--wb-z-toast` |

Use `--wb-accent*` in new code. `--wb-primary*` exists for backward compatibility.

---

## Canonical UI Primitives And Patterns

### Cookie Consent

Use the shipped Cookie Consent pattern when a project needs reusable consent storage and a reopenable preference center.

Rules:

- compose the visible UI from shipped primitives first: `wb-card`, `wb-btn`, `wb-modal`, `wb-switch`, `wb-stack`, `wb-cluster`, `wb-grid`, `wb-split`
- use `wb-cookie-consent-banner` as the default public-site entry variant
- use `wb-cookie-consent-card` only when a more compact floating entry point is appropriate
- keep one shared `wb-modal wb-cookie-consent-modal` for preferences instead of creating a second overlay family
- always include a reopen trigger such as a footer button with `data-wb-cookie-consent-open`
- stored keys are `wb-cookie-consent` and `wb-cookie-consent-preferences`
- runtime emits `wb:cookie-consent:change` after saved changes
- host projects must gate analytics, marketing, and other optional scripts from the stored preferences; the WebBlocks runtime does not load third-party scripts for you
- necessary cookies stay enabled and should not be presented as an optional category

### Buttons

```html
<button class="wb-btn wb-btn-primary">Save</button>
<button class="wb-btn wb-btn-secondary">Cancel</button>
<button class="wb-btn wb-btn-ghost">Ghost</button>
<button class="wb-btn wb-btn-outline">Outline</button>
<button class="wb-btn wb-btn-danger">Delete</button>
<button class="wb-btn wb-btn-success">Publish</button>
<button class="wb-btn wb-btn-primary wb-btn-sm">Small</button>
<button class="wb-btn wb-btn-primary wb-btn-lg">Large</button>
<button class="wb-btn wb-btn-secondary wb-btn-icon" aria-label="Edit">
  <i class="wb-icon wb-icon-pencil" aria-hidden="true"></i>
</button>
<a class="wb-btn wb-btn-ghost wb-btn-icon" href="/cart" aria-label="Shopping cart, 3 items">
  <i class="wb-icon wb-icon-shopping-cart" aria-hidden="true"></i>
  <span class="wb-btn-badge" aria-hidden="true">3</span>
</a>
```

Also shipped:

- `wb-btn-group`
- `wb-btn-group-join`


#### Appearance and tone family (v2.49.0+)

Existing flat variants above keep their v2 rendering. New opt-in controls choose
one appearance (`wb-btn--solid`, `wb-btn--outline`, `wb-btn--soft`,
`wb-btn--ghost`) and one tone (`wb-btn--primary`, `wb-btn--neutral`,
`wb-btn--success`, `wb-btn--warning`, `wb-btn--danger`, `wb-btn--info`).
Do not mix these modifiers with legacy flat variants. Omitting the tone uses
primary. Sizes, icon-only controls, groups, native disabled states and
`WBActionFeedback` work with both families. No extra button component or
JavaScript is required.

```html
<button type="button" class="wb-btn wb-btn--solid wb-btn--warning">
  <i class="wb-icon wb-icon-pause" aria-hidden="true"></i>Pause service
</button>
<button type="button" class="wb-btn wb-btn--outline wb-btn--neutral">Cancel</button>
<button type="button" class="wb-btn wb-btn--soft wb-btn--success">Approve</button>
<button type="button" class="wb-btn wb-btn--ghost wb-btn--info">Details</button>
```

`wb-btn-warning` and `wb-btn-info` are new solid-tone shorthands; use the explicit
two-axis family for other appearances. Historical `wb-btn-outline` remains
primary outline; `wb-btn-secondary` remains a bordered neutral surface. Existing
primary/success/danger controls are not recolored by this addition.

New primary controls follow the selected accent's readable text palette when
`data-accent` is supplied, so white labels are not assumed to contrast against
every existing accent. Other tones use component-scoped palettes and remain
semantic across accents. `--wb-btn-solid`, `--wb-btn-solid-hover`,
`--wb-btn-solid-active`, `--wb-btn-on-solid`, `--wb-btn-ink`, `--wb-btn-soft`,
`--wb-btn-soft-hover`, `--wb-btn-soft-active` and `--wb-btn-outline` are the
new family's component properties. Customize upstream and verify contrast;
do not patch a consumer's vendored CSS or change shared semantic tokens merely
to recolor a single control. Transparent controls expect a normal UI surface;
custom photographs or colored surfaces need separate contrast checks.

Keep text and accessible action names; color does not express state by itself.
Use native `disabled` on buttons. `aria-disabled` link authors still suppress
navigation/keyboard activation; CSS pointer blocking alone is not a guard.
For pending actions use the existing localized `WBActionFeedback` lifecycle,
including repeat protection and actual completion cleanup, rather than a local
spinner or a timer. Warning is an action tone, not an alert or an ARIA role.
Use a button plus confirmation for consequential operations; a switch is for
an immediately applied, reversible setting. Hosts own confirmation and state.

See the [live family reference](../../docs/feedback-controls.html) and
[dependency-free browser regressions](tests/feedback-controls.html).

### Action feedback

Use `WBActionFeedback` for shared processing feedback and repeat activation
protection; `WBBusySubmit` remains a compatibility entry point. See the
[Action Feedback contract](../../docs/action-feedback.md) for native forms,
asynchronous/queued lifetimes, modal guards and preserving detailed updates.

For compact outcomes beside a control, opt in with
`data-wb-action-feedback="adjacent"` or `begin(..., {inline: 'adjacent'})`.
Use `wb-action-feedback` around the control and optional `wb-action-result`
live slot. An authored slot is selected with `data-wb-action-result` or
`feedbackTarget`; it stays mounted and outside the busy control in the same
overlay. The invoked button keeps its original nodes/name/size; the shared
registry still guards form/modal work. This mode adds no generic progress bar.
The shipped icon stylesheet provides the `check`/`triangle-alert` glyphs.

After verifying the actual result, call
`finish({status: 'success'|'error', message: translatedMessage})`.
`finish()` alone never implies success. Fallback messages use
`data-wb-action-success`/`data-wb-action-error`. For completed instant operations,
`WBActionFeedback.result(control, {status, message, feedbackTarget})` renders
the same result; it refuses pending operations and never unlocks a request.
`clearResult(control)` clears only the result, retaining authored slots.
Messages persist until the next operation or explicit cleanup, wrap in RTL and
narrow layouts, and never rely on color alone. Missing/invalid explicit slots
reject `begin` before it acquires a lock. Missing outcome text invents no label.

Clipboard and password generation adopt this renderer through the same opt-in
and their existing localized feedback attributes/status targets. Replace
`wb-alert`/`wb-sr-only` with `wb-action-result` on dedicated status targets when
migrating. Existing unopted hooks remain unchanged. Hosts retain actual outcomes,
stateful-control updates, validation alerts and detailed durable-job progress.
See [runnable examples](../../docs/action-feedback.html).

### Badges

```html
<span class="wb-badge">Draft</span>
<span class="wb-badge wb-badge-primary">New</span>
<span class="wb-badge wb-badge-success wb-badge-dot">Active</span>
<span class="wb-badge wb-badge-warning">Pending</span>
<span class="wb-badge wb-badge-danger">Failed</span>
<span class="wb-badge wb-badge-info wb-badge-lg">Info</span>
```

### Background Media

Use `wb-background-media` as an opt-in primitive on an existing semantic root when a host-owned image should render decoratively behind its content:

```html
<section
  class="wb-section wb-background-media wb-background-media--overlay-medium"
  style="--wb-background-media-image: url('/media/section.webp'); --wb-background-media-position: center;"
>
  <div class="wb-container">...</div>
</section>
```

- the host validates and supplies `--wb-background-media-image`
- `--wb-background-media-position` defaults to `center`
- no overlay modifier uses the soft default
- available modifiers are `wb-background-media--overlay-none`, `wb-background-media--overlay-medium`, and `wb-background-media--overlay-strong`
- the background stays decorative; use `img` or `picture` when the image carries content
- the primitive does not change `wb-section`, `wb-card`, or another host root unless the class is explicitly added

### Cards and Stats

```html
<div class="wb-card">
  <div class="wb-card-header">
    <h2 class="wb-card-title">Project</h2>
  </div>
  <div class="wb-card-body">Content</div>
  <div class="wb-card-footer">Footer actions</div>
</div>

<dl class="wb-stat">
  <dt class="wb-stat-label">Revenue</dt>
  <dd>
    <strong class="wb-stat-value">$24.8k</strong>
    <span class="wb-stat-delta wb-stat-delta-up">+12%</span>
  </dd>
</dl>
```

New statistic cards use `dl.wb-stat`, a `dt.wb-stat-label`, and one `dd`
containing the value and its supporting delta. Keep the delta with the same
value, rather than making it a second description. Native cards keep the
existing typography and spacing; legacy div/span cards remain supported.
Use native tables when statistics form comparable records with columns.

Useful modifiers:

- `wb-card-flat`
- `wb-card-muted`
- `wb-card-highlight`
- `wb-card-accent`

Use `wb-card-media` inside `wb-card-body` when cards need a predictable media area so mixed logo, screenshot, and service-image heights do not push text to different starting positions in a grid.

```html
<article class="wb-card">
  <div class="wb-card-body wb-stack wb-gap-2">
    <figure class="wb-card-media wb-card-media--center wb-card-media--aspect-auto">
      <img src="/images/service-logo.png" alt="Service logo">
    </figure>
    <strong>Card title</strong>
    <p class="wb-m-0">Card text.</p>
  </div>
</article>
```

Alignment modifiers:

- `wb-card-media--start`
- `wb-card-media--center`
- `wb-card-media--end`
- `wb-card-media--stretch`

Aspect modifiers:

- `wb-card-media--aspect-auto`
- `wb-card-media--aspect-square`
- `wb-card-media--aspect-wide`
- `wb-card-media--aspect-portrait`

Notes:

- default image fit is `contain` so logos, screenshots, and service images are not cropped by default
- fixed aspect modifiers switch the frame to `aspect-ratio` sizing and let the image fill the frame box with `object-fit: contain`
- use `wb-gallery` instead when the job is an equal-tile image set with shared viewer behavior

### Opt-in card media frames

Existing `wb-card-media` markup, `--aspect-auto`, alignment and default contain
behavior are unchanged. New media uses `figure.wb-card-media.wb-card-media--frame`
with a direct `.wb-card-media-viewport` containing an image, picture, or link
wrapping the image/picture. An optional `figcaption` follows the viewport and
is never cropped. Image links retain native accessible names.

Modifiers on the frame:

- `--fit-contain` (default) / `--fit-cover`.
- Existing `--aspect-square` (1:1), `--aspect-wide` (16:9), `--aspect-portrait`
  (4:5), plus `--aspect-16-10` and `--aspect-natural`. Natural is distinct from
  historical aspect-auto sizing; it follows the image without height limits.
- `--size-sm`, `--size-md`, `--size-lg`: 40, 56, 96 px square thumbnails.
- `--surface-muted`, `--surface-dark`: optional backgrounds for letterboxing.

Use DOM order for top, header-first and bottom caps. Put a frame in the existing
body for inset media, or in header/footer for a thumbnail. Do not add padding
twice. Horizontal cards use one direct frame followed by
`.wb-card-content` grouping existing header/body/footer regions. Root modifiers
are `wb-card--media-start`, `wb-card--media-end`, `wb-card--media-overlay`.
Horizontal cards stack media first at 640 px and respect document direction.
Overlay cards place `wb-card-content` inside the media viewport, after the
image/link/picture; the caption remains outside that viewport and is never
covered. Do not put content inside an image link.

```html
<article class="wb-card wb-card--media-start">
  <figure class="wb-card-media wb-card-media--frame wb-card-media--aspect-wide">
    <div class="wb-card-media-viewport"><img src="cover.jpg" alt="Book cover"></div>
  </figure>
  <div class="wb-card-content"><div class="wb-card-body">Card content</div></div>
</article>
```

Validated percentages may set `--wb-card-media-focus-x`,
`--wb-card-media-focus-y` on a frame and `--wb-card-media-width` on the card
(15–85%). Natural images do not crop, regardless of fit. Layout needs no
JavaScript; use the existing gallery viewer for optional enlargement. A linked
whole card must not contain another link, button, or viewer trigger.

### Alerts and Callouts

```html
<div class="wb-alert wb-alert-info">
  <h3 class="wb-alert-title">Info</h3>
  <p>Info message</p>
</div>

<div class="wb-alert wb-alert-success">
  <p>Success message</p>
</div>

<div class="wb-alert wb-alert-warning">
  <h3 class="wb-alert-title">Warning</h3>
  <p>Warning message</p>
</div>

<div class="wb-alert wb-alert-danger">
  <h3 class="wb-alert-title">Error</h3>
  <p>Error message</p>
</div>

<div class="wb-callout wb-callout-accent">
  <strong class="wb-callout-title">Note</strong>
  Keep integration rules close to real source behavior.
</div>
```

The `info`, `success`, `warning` and `danger` alert text and callout titles
use light semantic colors in explicit dark mode and in `data-mode="auto"`
when the system prefers dark. Auto mode keeps the light palette when the
system prefers light. Hosts do not need a local color override.

For dismissible alerts, use `data-wb-dismiss="alert"` on the close button.


#### Soft alerts and optional structured anatomy (v2.49.0+)

Legacy alert colors and markup remain compatible. Opt into the stronger soft
palette with `wb-alert--soft` alongside one existing semantic tone. Body and
title use neutral readable text, with a tinted background, thin border and
colored icon. Component properties `--wb-alert-ink`, `--wb-alert-fill`,
`--wb-alert-border` and `--wb-alert-accent` own these colors in light, dark and
automatic modes; the global semantic palette is unchanged.

Use `wb-alert--structured` independently for a real optional icon, one
`wb-alert-content` wrapper, and an optional close button. The title and icon are
independently optional. Remove absent elements rather than leaving empty
placeholders. No icon means no reserved column. Text wraps under text; the
18px icon has a 12px logical gap and centers on the first title/message line,
not on the complete multiline block. Keep title and first body line typography
inherited for that alignment. Native `strong` or a heading at the correct
outline level works for `wb-alert-title`.

```html
<div class="wb-alert wb-alert-warning wb-alert--soft wb-alert--structured">
  <i class="wb-icon wb-icon-triangle-alert wb-alert-icon" aria-hidden="true"></i>
  <div class="wb-alert-content">
    <strong class="wb-alert-title">Service interruption</strong>
    <p>The service will stop accepting requests. Files and settings remain available.</p>
  </div>
  <button type="button" class="wb-alert-close" data-wb-dismiss="alert" aria-label="Dismiss">
    <i class="wb-icon wb-icon-x" aria-hidden="true"></i>
  </button>
</div>
```

Use the shipped `info`, `check`, `triangle-alert` and `octagon-alert` icons for
info/success/warning/danger. They are decorative beside descriptive text; there
is no automatic icon or title insertion. Close buttons use the existing
`WBDismiss` handler and a localized accessible name. The structured class owns
the layout, so `wb-alert-dismiss` is unnecessary there. Use semantic headings
or paragraphs, and let hosts choose `role="alert"` only for urgent dynamic
announcements, or an appropriate polite status region. Static modal guidance
needs neither a duplicate title nor a second live announcement. This addition
does not change callouts, toasts or existing alert dismissal behavior.

### Feedback Standard

Use feedback where the user can understand and act on it without layout jumps.

- acknowledgements that can expire may use a toast outside normal layout flow
- operation results that need to stay visible use inline `wb-alert`; panels may keep all action results inline
- toasts must not push the topbar, page header, main content, cards, or forms downward
- validation errors and user-correctable failures should render inline at the top of the related form, card, or section with contextual primitives such as `wb-alert`
- persistent warnings and blocking failures should render inline in the related card or section
- page-global alerts are reserved for truly global or system-level states
- no-JS fallbacks should be contextual inline alerts near the affected form, card, or section

Toasts are not modals:

- no backdrop
- no focus trap
- no body scroll lock
- no page interaction blocking

Preferred app placement is inside the shared overlay root. The default stack is top-right; add a position class only when a product intentionally needs another corner. Success and info toasts auto-dismiss after about 6 seconds by default, including server-rendered markup that is already in the DOM when `webblocks-ui.js` loads.

Keep the markup minimal:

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

Auto-dismiss controls for declarative markup:

- `data-wb-toast-timeout="7000"` sets the timeout in milliseconds
- `data-wb-toast-timeout="0"` disables auto-dismiss
- `data-wb-auto-dismiss="false"` explicitly makes a toast persistent
- success and info toasts auto-dismiss when no attribute is present
- warning, danger, and error toasts stay persistent by default unless a timeout is set

Examples:

```html
<div class="wb-toast wb-toast-info" role="status" data-wb-toast-timeout="7000">
  <div class="wb-toast-body">
    <strong class="wb-toast-title">Draft saved</strong>
    <span>Your changes were saved automatically.</span>
  </div>
  <button type="button" class="wb-toast-close" aria-label="Dismiss">×</button>
</div>

<div class="wb-toast wb-toast-danger" role="alert" data-wb-auto-dismiss="false">
  <div class="wb-toast-body">
    <strong class="wb-toast-title">Delivery failed</strong>
    <span>Review the error and try again.</span>
  </div>
  <button type="button" class="wb-toast-close" aria-label="Dismiss">×</button>
</div>
```

When an application already manages overlay layers, the toast container may sit inside a runtime/layering wrapper:

```html
<div id="wb-overlay-root" class="wb-overlay-root">
  <div class="wb-overlay-layer wb-overlay-layer--toast">
    <div class="wb-toast-container wb-toast-container-top-right" aria-live="polite" aria-atomic="true">
      ...
    </div>
  </div>
</div>
```

Variant guidance:

- success and info toasts are for transient feedback; pair the toast with `role="status"` and a polite live region on the container
- danger and warning toasts are only for non-blocking transient feedback; blocking or fixable errors stay inline
- validation errors must not be toast-only
- dismiss controls must be real `button` elements with accessible labels

### Rich Text

Use `wb-rich-text` when sanitized editorial body copy has already been rendered to standard HTML.

Supported body-copy elements in the shipped contract:

- `p`
- `a`
- `strong`
- `em`
- `code`
- `ul`
- `ol`
- `li`
- `blockquote`

Optional modifiers:

- `wb-rich-text-readable` - keep the standard readable body-copy treatment without adding a width clamp
- `wb-rich-text-compact` - tighter vertical rhythm
- `wb-rich-text-loose` - more generous vertical rhythm

Rules:

- keep headings, buttons, media, tables, figures, and page layout outside this primitive
- do not treat `wb-rich-text` as a replacement for `wb-stack`, `wb-content-shell`, or app-level content composition
- let the parent layout, shell, or container own width decisions; rich-text modifiers should only affect body-copy presentation
- the primitive is CSS-only; no JavaScript hook or editor behavior ships with it

```html
<div class="wb-rich-text wb-rich-text-readable">
  <p>Body copy with <strong>strong text</strong>, <em>emphasis</em>, <code>inline code</code>, and <a href="#">links</a>.</p>

  <ul>
    <li>Unordered list item</li>
    <li>Another list item</li>
  </ul>

  <blockquote>
    <p>Use `wb-rich-text` for readable editorial copy after sanitization, not for arbitrary rich embeds, layout, or width control.</p>
  </blockquote>
</div>
```

### Forms

Canonical field markup:

```html
<div class="wb-field">
  <label class="wb-label" for="email">
    Email
    <span class="wb-label-hint">Used for notifications</span>
  </label>
  <input id="email" class="wb-input" type="email" placeholder="you@example.com">
  <div class="wb-field-meta">
    <div class="wb-field-hint">We never share your email.</div>
    <div class="wb-field-error">Required</div>
  </div>
</div>
```

`wb-field` is a three-slot contract:

- label row
- control row
- `wb-field-meta` row

Use `wb-field-meta` as the only assistive-content area under the control.
This keeps sibling fields in the same `wb-form-row` visually aligned even when one field has a hint, an error, both, or neither.
Do not place `wb-field-hint` or `wb-field-error` directly under `wb-field`.
In stacked single-column forms, an empty `wb-field-meta` is usually unnecessary.

Shipped form primitives:

- `wb-field`, `wb-label`, `wb-label-hint`, `wb-field-meta`, `wb-field-hint`, `wb-field-error`
- `wb-input`, `wb-select`, `wb-textarea`, `wb-file`, `wb-color`, `wb-range`
- `wb-input-sm`, `wb-input-lg`, `wb-select-sm`, `wb-select-lg`, `wb-file-sm`, `wb-file-lg`, `wb-color-sm`, `wb-color-lg`, `wb-range-sm`, `wb-range-lg`
- `wb-input-error`, `wb-select-error`, `wb-textarea-error`, `wb-file-error`, `wb-color-error`, `wb-range-error`
- `wb-form-row`, `wb-form-group`
- `wb-fieldset`, `wb-fieldset-body`
- `wb-check`, `wb-radio`, `wb-switch`
- `wb-input-wrap`, `wb-input-icon`, `wb-input-suffix`
- `wb-input-group`, `wb-input-addon`, `wb-input-addon-btn`

#### Native form groups

Use `fieldset.wb-fieldset` with a first-child `legend` for controls that share
one question. The legend supplies the group's accessible name and uses the
theme's label typography. Put the individually labelled controls in
`.wb-fieldset-body` for compact spacing. `wb-form-group` continues to be a
general layout helper for groups of fields.

```html
<div class="wb-field">
  <fieldset class="wb-fieldset" aria-describedby="contact-method-help">
    <legend>Preferred contact method</legend>
    <div class="wb-fieldset-body">
      <label class="wb-radio"><input type="radio" name="contact" value="email" required> Email</label>
      <label class="wb-radio"><input type="radio" name="contact" value="phone" required> Phone</label>
    </div>
  </fieldset>
  <div class="wb-field-meta">
    <p class="wb-field-hint" id="contact-method-help">Choose one method.</p>
  </div>
</div>
```

Use `wb-check` for checkbox options. Keep `name`, `value`, `checked`,
`required`, and `disabled` native. Set `disabled` on the fieldset to disable its
controls. Reference only rendered help and error IDs with `aria-describedby`
and set `aria-invalid="true"` on the fieldset when the group has a validation
error. For a required checkbox group, validate the minimum number of choices
as a group. HTML `required` on a checkbox applies to that individual choice.

Meta-area rule:

- place `wb-field-hint` and `wb-field-error` inside `wb-field-meta`
- use hint first, then error when both are present
- include an empty `wb-field-meta` in aligned multi-column rows when a sibling field uses assistive text
- omit empty `wb-field-meta` in stacked forms when no assistive content is present
- direct `wb-field-hint` or `wb-field-error` children under `wb-field` are not valid canonical markup

Auth rule:

- auth forms MUST use the canonical `wb-field` / `wb-label` / `wb-input` / `wb-field-meta` / `wb-field-error` system
- DO NOT create auth-only field systems such as `guest-auth-*`, `qz-auth-*`, or other parallel naming schemes

Password visibility rule:

- password visibility belongs to the standard field and input-group contract, not an auth-only helper layer
- use a trailing `wb-input-addon-btn` button with `data-wb-password-toggle`
- point the button at the input with `data-wb-target="#field-id"`
- start hidden with `type="password"`, `aria-pressed="false"`, and `wb-icon-eye`
- visible state becomes `type="text"`, `aria-pressed="true"`, and `wb-icon-eye-off`
- canonical show/hide icon names are `wb-icon-eye` and `wb-icon-eye-off`

Password generation rule:

- use `data-wb-password-generate` on an ordinary trailing `wb-input-addon-btn` button with `data-wb-target` identifying the password input
- a generate button may use `data-wb-password-confirm="#confirmation-id"` to write the same value to a confirmation input
- generation uses `window.crypto.getRandomValues`; the secure default is 20 characters from upper-case, lower-case, numeric, and symbol characters
- `data-wb-password-length` configures length within the enforced 12–128 range; `data-wb-password-alphabet` configures a deduplicated 2–256 character alphabet
- point the action at an existing live region with `data-wb-password-status="#status-id"`, or let the runtime append a screen-reader-only status region to the nearest field
- localize announcements with `data-wb-password-generated` and `data-wb-password-generate-error`
- generation dispatches bubbling `input` and `change` events and synchronizes any `WBPasswordToggle` controls for the password and confirmation inputs
- `WBPasswordGenerator.init(root)` is safe to call after inserting modal content; the delegated listener is installed only once by the shipped runtime

Clipboard rule:

- use the general `data-wb-copy` hook with `data-wb-target` for passwords, API keys, URLs, code, identifiers, and other copyable UI values
- `WBClipboard` copies the `value` of `input`, `textarea`, and `select` targets, or the `textContent` of another target element
- a copy button is disabled while its target is empty and uses the Clipboard API; WebBlocks UI does not fall back to legacy selection or `execCommand`
- point the action at an existing live region with `data-wb-copy-status="#status-id"`, or let the runtime append a screen-reader-only status region to the nearest field or input group
- localize announcements with `data-wb-copy-success` and `data-wb-copy-error`
- `WBClipboard.init(root)` and `WBClipboard.sync(root)` are safe to call after inserting modal content; delegated listeners are installed only once by the shipped runtime

Examples:

```html
<div class="wb-form-row">
  <div class="wb-field">
    <label class="wb-label" for="first-name">First name</label>
    <input id="first-name" class="wb-input" type="text">
    <div class="wb-field-meta">
      <div class="wb-field-hint">Shown in member lists and activity logs.</div>
    </div>
  </div>
  <div class="wb-field">
    <label class="wb-label" for="last-name">Last name</label>
    <input id="last-name" class="wb-input" type="text">
    <div class="wb-field-meta"></div>
  </div>
</div>

<div class="wb-input-group">
  <span class="wb-input-addon">https://</span>
  <input class="wb-input" type="text" value="example.com">
</div>

<div class="wb-field">
  <label class="wb-label" for="account-password">Password</label>
  <div class="wb-input-group">
    <input class="wb-input" id="account-password" type="password" autocomplete="current-password">
    <button class="wb-btn wb-btn-secondary wb-input-addon-btn wb-btn-icon"
            type="button"
            data-wb-password-toggle
            data-wb-target="#account-password"
            aria-label="Show password"
            aria-pressed="false">
      <i class="wb-icon wb-icon-eye" aria-hidden="true"></i>
    </button>
  </div>
  <div class="wb-field-meta">
    <div class="wb-field-hint">Use the shipped input-group toggle instead of page-local show/hide scripts.</div>
  </div>
</div>

<div class="wb-field">
  <label class="wb-label" for="generated-password">Generated password</label>
  <div class="wb-input-group">
    <input class="wb-input" id="generated-password" type="password" autocomplete="new-password">
    <button class="wb-btn wb-btn-secondary wb-input-addon-btn wb-btn-icon"
            type="button"
            data-wb-password-generate
            data-wb-target="#generated-password"
            data-wb-password-confirm="#generated-password-confirmation"
            data-wb-password-status="#generated-password-status"
            aria-label="Generate password">
      <i class="wb-icon wb-icon-refresh-cw" aria-hidden="true"></i>
    </button>
    <button class="wb-btn wb-btn-secondary wb-input-addon-btn wb-btn-icon"
            type="button"
            data-wb-copy
            data-wb-target="#generated-password"
            data-wb-copy-status="#generated-password-status"
            aria-label="Copy password">
      <i class="wb-icon wb-icon-copy" aria-hidden="true"></i>
    </button>
    <button class="wb-btn wb-btn-secondary wb-input-addon-btn wb-btn-icon"
            type="button"
            data-wb-password-toggle
            data-wb-target="#generated-password"
            aria-label="Show password"
            aria-pressed="false">
      <i class="wb-icon wb-icon-eye" aria-hidden="true"></i>
    </button>
  </div>
  <div class="wb-field-meta">
    <div class="wb-field-hint">Use the generated password or enter your own.</div>
    <div class="wb-sr-only" id="generated-password-status" role="status" aria-live="polite" aria-atomic="true"></div>
  </div>
</div>

<div class="wb-field">
  <label class="wb-label" for="generated-password-confirmation">Confirm password</label>
  <input class="wb-input" id="generated-password-confirmation" type="password" autocomplete="new-password">
</div>

<label class="wb-check">
  <input type="checkbox">
  <span>Send me updates</span>
</label>

<label class="wb-switch">
  <input type="checkbox">
  <span class="wb-switch-track"></span>
  <span>Enable API access</span>
</label>

<div class="wb-field">
  <label class="wb-label" for="plugin-package">Plugin ZIP</label>
  <input class="wb-file" id="plugin-package" name="plugin" type="file" accept=".zip,application/zip">
  <div class="wb-field-meta">
    <div class="wb-field-hint">Choose a ZIP package up to 20 MB.</div>
  </div>
</div>

<div class="wb-field">
  <label class="wb-label" for="accent-color">Accent color</label>
  <input class="wb-color" id="accent-color" name="accent" type="color" value="#0795bd">
</div>

<div class="wb-field">
  <label class="wb-label" for="image-quality">Image quality</label>
  <input class="wb-range" id="image-quality" name="quality" type="range" min="0" max="100" value="80">
</div>

<div class="wb-input-wrap">
  <span class="wb-input-icon"><i class="wb-icon wb-icon-search" aria-hidden="true"></i></span>
  <input class="wb-input" type="search" placeholder="Search">
</div>
```

`wb-file`, `wb-color`, and `wb-range` are native controls, not composite widgets. Keep the matching `type` on the input so the browser retains its picker, filename, keyboard, and form behavior. WebBlocks owns the frame, native sub-control styling, sizes, focus, disabled, and error appearance; hosts own labels, accepted file types, limits, values, validation, upload handling, and any live range-value output.

### Tables, Filters, Toolbars, Actions

Use `<search class="wb-filter-bar">` for a standalone search or filter region.
Give it an accessible name when the page has more than one search region.
For filters that submit, use a `<form class="wb-filter-bar">` with its action,
method, and named controls.

```html
<search class="wb-filter-bar" aria-label="Filter users">
  <div class="wb-filter-bar-start">
    <div class="wb-search-bar wb-search-bar-full">
      <span class="wb-search-bar-icon"><i class="wb-icon wb-icon-search" aria-hidden="true"></i></span>
      <label class="wb-sr-only" for="filterUsersSearch">Search users</label>
      <input class="wb-search-bar-input" id="filterUsersSearch" type="search" placeholder="Search users">
    </div>
    <select class="wb-filter-select" aria-label="Filter by role">
      <option>All roles</option>
    </select>
    <button class="wb-filter-chip is-active">Active</button>
  </div>
  <div class="wb-filter-bar-end">
    <span class="wb-filter-results">24 results</span>
  </div>
</search>

<div class="wb-table-wrap">
  <div class="wb-toolbar wb-toolbar-inset">
    <div class="wb-toolbar-start">
      <h2 class="wb-toolbar-title">Users</h2>
      <p class="wb-toolbar-subtitle">24 active accounts</p>
    </div>
    <div class="wb-toolbar-end">
      <button class="wb-btn wb-btn-primary wb-btn-sm">Add user</button>
    </div>
  </div>

  <table class="wb-table wb-table-hover wb-table-striped">
    <thead>
      <tr><th>Name</th><th>Status</th><th></th></tr>
    </thead>
    <tbody>
      <tr>
        <td>Atlas</td>
        <td><span class="wb-status-pill wb-status-active">Active</span></td>
        <td>
          <div class="wb-action-group">
            <a class="wb-action-btn wb-action-btn-edit" href="#" aria-label="Edit">
              <i class="wb-icon wb-icon-pencil" aria-hidden="true"></i>
            </a>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

Table surface rule:

- `wb-table-wrap` owns border, radius, background, and clipping
- a toolbar inside `wb-table-wrap` is a control row, not a second surface
- table header cells are a header band only; they must not add their own corner radius

Text casing rule:

- casing is content-defined; UI primitives and patterns must not force uppercase or capitalize transforms
- use weight, size, spacing, and color for emphasis instead of rewriting content
- metadata labels and eyebrows should read as quiet hierarchy markers, not body text or mini-headings

Common related classes:

- table: `wb-table-hover`, `wb-table-striped`, `wb-table-sm`, `wb-table-break`
- toolbar: `wb-toolbar-sm`, `wb-toolbar-bulk`, `wb-toolbar-bulk-count`, `wb-toolbar-bulk-clear`
- filter bar: `wb-filter-count`, `wb-search-bar-sm`, `wb-search-bar-lg`
- actions: `wb-action-link`, `wb-action-link-danger`, `wb-action-more`, `wb-action-more-btn`, `wb-table-check-cell`

### Table sorting

Use `table.wb-table[data-wb-table-sort="client"]` for a complete, locally loaded
dataset, or `data-wb-table-sort="server"` for paginated/remote results. A bare
`th[data-wb-sort]` retains its legacy hover styling and does not enable sorting.
Keep the standard admin list composition, including an explicit `Actions`
header and pagination in `wb-card-footer`. Do not mark action/selection columns
as sortable. [Runnable examples](../../docs/table-sort.html).

#### Client sorting

```html
<section class="wb-card">
  <div class="wb-card-body">
    <div class="wb-table-wrap">
      <table class="wb-table wb-table-hover" data-wb-table-sort="client" lang="en">
        <caption>Products. Activate a column heading to change sort direction.</caption>
        <thead><tr>
          <th scope="col" data-wb-sort="name"><button type="button" class="wb-table-sort">Name</button></th>
          <th scope="col" data-wb-sort="price" data-wb-sort-type="number"><button type="button" class="wb-table-sort">Price</button></th>
          <th scope="col" data-wb-sort="updated" data-wb-sort-type="date"><button type="button" class="wb-table-sort">Updated</button></th>
          <th scope="col">Actions</th>
        </tr></thead>
        <tbody>
          <tr><td>Atlas</td><td data-wb-sort-value="1200.5">$1,200.50</td><td data-wb-sort-value="2026-10-21">Oct 21, 2026</td><td class="wb-table-actions"><a class="wb-action-link" href="/products/atlas">Open</a></td></tr>
          <tr><td>Birch</td><td data-wb-sort-value="0">Free</td><td data-wb-sort-value="">Not recorded</td><td class="wb-table-actions"><a class="wb-action-link" href="/products/birch">Open</a></td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="wb-card-footer">2 products</div>
</section>
```

- `data-wb-sort` is a unique, nonempty host-owned column key. The direct child
  `.wb-table-sort` is a native button. UI normalizes its type to `button`.
- `data-wb-sort-type` is `text` (default), `number`, or `date`. Cell text is the
  fallback; `data-wb-sort-value` overrides it, including an explicitly empty
  value. Always supply raw values for formatted numbers, dates, badges or icons.
- Numbers use finite decimal/exponent notation with a dot decimal separator;
  dates use `YYYY-MM-DD` or an ISO timestamp with seconds and an explicit `Z` or
  `±HH:MM` timezone. Localized formats are never guessed. Empty and invalid
  numeric/date values sort last in both directions; zero is a real value.
- Text uses `Intl.Collator` with the nearest `lang`, natural numeric ordering,
  and base sensitivity. Invalid locale tags fall back to English. Equal values
  retain their current relative order in either direction.
- Client mode supports one header row, one `tbody`, equal-width rows, and no
  `colspan`/`rowspan`. Unsupported structures emit `invalid-structure` without
  moving rows. An empty `tbody` is supported. Do not sort only the visible page
  of a larger remote dataset; use server mode for that dataset.
- Optionally render `aria-sort="ascending"` or `"descending"` on one sortable
  `th` for initial sorting. Client mode applies that order during initialization.
  Without it, initial DOM order is preserved. A new column starts ascending;
  subsequent activations alternate ascending/descending. There is no third state.

#### Server sorting and progressive enhancement

```html
<div class="wb-table-wrap">
  <table class="wb-table" data-wb-table-sort="server">
    <caption>Users. Activate Name to change sort direction.</caption>
    <thead><tr>
      <th scope="col" data-wb-sort="name" aria-sort="ascending">
        <a class="wb-table-sort" href="/admin/users?role=editor&amp;sort=name&amp;direction=desc&amp;page=1">Name</a>
      </th>
      <th scope="col">Actions</th>
    </tr></thead>
    <tbody><!-- The host renders the requested result page here. --></tbody>
  </table>
</div>
```

Render the link's next-sort URL, validated filters, `page=1`, and current
`aria-sort` on the server. Links still navigate without JS; modified clicks
retain browser behavior. With JS, UI writes the selected key/direction and page
1 to the link URL while preserving its other query parameters and hash.
Use only ordinary same-origin HTTP(S) links without `target` or `download`.

A `.wb-table-sort` button is also supported in server mode. Its URL starts from
the current location, or an explicit `data-wb-sort-url` on the table. An explicit
URL must already contain any filters to preserve. Both controls accept these
optional table attributes for custom query names:

| Attribute | Default |
| --- | --- |
| `data-wb-sort-param` | `sort` |
| `data-wb-sort-direction-param` | `direction` |
| `data-wb-sort-page-param` | `page` |

Names must be distinct. URLs must be same-origin HTTP(S); unsafe protocols and
external origins emit `invalid-url`. Hosts must allowlist sort keys and directions
before building a database query, order the complete filtered dataset before
pagination, and render the actual resulting state. UI never sorts server rows
locally or changes `aria-sort` merely because a request was dispatched.

#### Accessibility, lifecycle and AJAX

UI adds a 16px, `aria-hidden` direction icon next to the heading text, a visible
keyboard focus outline, the next-action accessible name, and a polite live region
outside the table. Include the shipped `webblocks-icons.css` alongside
`webblocks-ui.css`: sorting uses the existing `wb-icon-arrow-up-down` (unsorted),
`wb-icon-arrow-up` (ascending), and `wb-icon-arrow-down` (descending) masks with
`wb-icon-sm`. No icon runtime or external library is needed. The entire header
control remains clickable; icon space stays fixed when direction changes.
Only the active `th` has `aria-sort`. Buttons work with Tab, Enter and
Space; links retain native link keyboard behavior. Focus and row DOM identity
are preserved when sorting locally. Keep a descriptive caption or accessible
table name. For localized controls and live announcements, supply table-level
templates (the `{label}` placeholder comes from visible control text or
`data-wb-sort-label` on the header):

```html
<table class="wb-table" data-wb-table-sort="client" lang="tr"
       data-wb-sort-label-asc="{label}: artan sırala"
       data-wb-sort-label-desc="{label}: azalan sırala"
       data-wb-sort-message-asc="{label}: artan sıralandı."
       data-wb-sort-message-desc="{label}: azalan sıralandı.">
  <!-- Standard caption, thead and tbody. -->
</table>
```

```js
WBTableSort.init();                         // automatic on DOM ready; safe to repeat
WBTableSort.init(fragment);                 // table element or subtree after insertion
WBTableSort.sort(table, 'price', 'desc');    // client sort or server request
WBTableSort.update(table, 'name', 'asc');    // commit successful host data; no request
WBTableSort.destroy(table);                 // before unmounting/replacing the header
```

`sort` and `update` return success booleans. `destroy` removes handlers, generated
icons/live region, and restores control labels/types; it retains row order and
the matching `aria-sort`. If headers/configuration change, destroy and initialize
again. After replacing only `tbody`, use `update` with the order actually returned.

Events bubble on the table:

- `wb:table-sort:request`: cancelable; `{ key, direction, mode, url }`. `url` is
  null for client mode. Preventing default stops all default work. AJAX hosts
  cancel this event, fetch `url`, replace rows and pagination on success, then
  call `update`. Hosts own loading/busy state, request cancellation/race handling,
  URL history, and contextual inline errors; a failed request leaves the old
  rows and sort state intact. [AJAX example](../../docs/table-sort.html#ajax).
- `wb:table-sort:change`: `{ key, direction, mode }`, after a local sort or `update`.
  Initialization does not emit a change or live announcement.
- `wb:table-sort:error`: `{ code }`, where code is `invalid-config`,
  `invalid-structure`, `invalid-sort`, or `invalid-url`.

### Dropdowns

```html
<div class="wb-dropdown">
  <button class="wb-btn wb-btn-secondary" data-wb-toggle="dropdown" data-wb-target="#actions-menu" aria-expanded="false">
    Actions
  </button>
  <div class="wb-dropdown-menu" id="actions-menu">
    <a href="#" class="wb-dropdown-item">Edit</a>
    <a href="#" class="wb-dropdown-item is-active">Current view</a>
    <hr class="wb-dropdown-divider">
    <button class="wb-dropdown-item wb-dropdown-item-danger">Delete</button>
  </div>
</div>
```

Optional explicit target:

```html
<div class="wb-dropdown wb-dropdown-end">
  <button data-wb-toggle="dropdown" data-wb-target="#account-menu" aria-expanded="false">Account</button>
  <div class="wb-dropdown-menu" id="account-menu">...</div>
</div>
```

Notes:

- canonical wrapper helper is `wb-dropdown-end`
- `wb-dropdown-menu-end` is the older alternative alias on the menu itself
- if `data-wb-target` is omitted, the JS looks for the first `.wb-dropdown-menu` in the same `.wb-dropdown`
- right alignment can use `wb-dropdown-end` on the wrapper or `wb-dropdown-menu-end` on the menu
- with JS enabled, the active visible dropdown menu node is rendered under the shared runtime’s anchored layer so it does not clip inside cards, shells, or other local containers; native dropdown panels stay in source DOM; legacy panels within a managed native surface use its child layer

#### Dropdown keyboard navigation (v2.52.2+)

To pick up the fix, update the pinned WebBlocks UI assets to `v2.52.2`
or later. Existing dropdown markup and public APIs require no changes.

On a standard dropdown trigger, Down focuses the first available item and Up
focuses the last, opening the panel if needed. After a click, either key works
from the trigger. Up and Down wrap within the panel. Home and End move to the
first and last items while open. Hidden, inert and disabled items are skipped.

Use `a.wb-dropdown-item[href]` or `button.wb-dropdown-item`, including submit
buttons inside separate forms. Moving focus leaves the current selection intact.
Links and buttons retain native activation. Escape returns focus to the trigger.
Tab and Shift+Tab close a standard menu and continue from its trigger in page
order. Rich panels with additional controls keep native Tab navigation and
field keyboard behavior. Flat menus retain their authored roles and tab order.

See the [keyboard checks](tests/dropdown-keyboard.html) for both manual
popovers and regular panels. Append `?source=1` to test source modules.

#### Dropdown states

Neutral dropdown invokers (`wb-btn-ghost`, `wb-btn-secondary`, the legacy
`wb-topbar-action`/`wb-topbar-user`, and More/action buttons) use a stronger
neutral hover surface. With `data-wb-toggle="dropdown"` and runtime-owned
`aria-expanded="true"`, they retain an accent tint and border after the pointer
leaves. Existing keyboard focus outlines remain separate. Filled/semantic button
variants and ordinary ghost actions keep their earlier treatment.

Menu rows use a full-row neutral hover fill and an inset keyboard outline.
`is-active` means the host-selected item; it keeps its accent fill under focus
and gets a decorative check at the logical end. An existing `wb-icon-check`
suppresses the automatic mark. Submenu invokers keep their arrow and derive
their persistent open fill from `aria-expanded`, without becoming selected.
Selected/open rows strengthen their tint on hover. Disabled rows retain muted
text and have no hover/focus fill; danger rows keep their semantic hover color.

Hosts own selection semantics (`aria-current` or the appropriate selection
state), labels, locales and routes. The check does not imply saved state or
successful work. Do not copy these styles or add a second open-state handler.
The same contract applies to native manual popovers and legacy overlays.

See [live examples](../../docs/dropdown-states.html) and
[source/dist CSS state and contrast checks](tests/dropdown-states.html).

#### Dropdown submenus

Place a `button.wb-dropdown-item[data-wb-toggle="submenu"]` immediately before
its `.wb-dropdown-menu`, inside the parent menu. Follow the same structure for
other submenu items. Use `type="button"` on controls and `a.wb-dropdown-item`
with an `href` for navigation links.

```html
<div class="wb-dropdown">
  <button type="button" class="wb-btn" data-wb-toggle="dropdown">Products</button>
  <div class="wb-dropdown-menu">
    <button type="button" class="wb-dropdown-item" data-wb-toggle="submenu">Software</button>
    <div class="wb-dropdown-menu">
      <a class="wb-dropdown-item" href="/cms">CMS</a>
      <a class="wb-dropdown-item" href="/publisher">Publisher</a>
    </div>
    <a class="wb-dropdown-item" href="/services">Services</a>
  </div>
</div>
```

WebBlocks UI supplies the chevron, IDs, menu semantics and focus management.
The same HTML works in the navbar and in standalone dropdowns. The submenu
opens flush against the parent menu on the inline-end side when possible,
tries the opposite side, then uses vertical placement when needed. Mouse
hover opens a submenu and keeps it open as the pointer crosses into the panel.
Clicking or tapping also opens the submenu. Selecting a link or action closes
the menu chain.

Use Up and Down to move through a menu, Home and End to jump to its ends,
and Enter, Space or the inline-end arrow key to open an indicated submenu.
Escape or the inline-start arrow key closes the submenu and returns focus to
its opener. Tab and Shift+Tab close the menu chain and continue page navigation.
Use conventional links and buttons as menu items. Rich dropdowns with arbitrary
form controls should use the regular dropdown structure.

See the [navbar demo](../../docs/dropdown-submenu.html).

### Native Popover API for Dropdown and Popover

Opt in by adding `popover="manual"` to the existing **panel**, keeping its
wrapper, classes, placement modifiers and data hooks:

```html
<div class="wb-dropdown">
  <button type="button" class="wb-btn" data-wb-toggle="dropdown" data-wb-target="#native-actions">Actions</button>
  <div class="wb-dropdown-menu" id="native-actions" popover="manual">
    <button type="button" class="wb-dropdown-item">Edit</button>
  </div>
</div>

<div class="wb-popover" data-wb-popover>
  <button type="button" class="wb-btn" data-wb-toggle="popover" data-wb-target="#native-info">Info</button>
  <div class="wb-popover-panel" id="native-info" popover="manual">
    <div class="wb-popover-body">Content</div>
    <button type="button" data-wb-dismiss="popover">Close</button>
  </div>
</div>
```

- Declare the popover attribute before component initialization. Existing markup
  without `popover` keeps the legacy rendering path. Native
  panels normally retain their source DOM; `showPopover({ source: trigger })` promotes
  them to the browser top layer, escaping ancestor clipping. They remain
  **non-modal**, without a page backdrop, body lock or focus trap.
- `WBDropdown.open/close/closeAll` and `WBPopover.open/close/closeAll/update`
  retain their existing signatures. UI still owns placement, flipping, viewport
  bounds, resize/scroll updates, explicit ARIA state, group policies and lifecycle
  events. The browser owns native visibility; UI mirrors it into `is-open` and
  `aria-expanded`. Do not author `is-open` or install a second click handler.
- `popover="manual"` is the managed default: outside click, Escape, dismiss,
  group exclusivity and `data-wb-popover-persistent` retain existing behavior and
  close-request guards. Manual native state does not mean persistent WebBlocks
  state; opt in to persistence with the existing wrapper attribute.
- A trigger may also carry a matching `popovertarget`; the runtime prevents its
  default activation from double-toggling. It is optional with the existing hooks.
  Continue using explicit button types and suitable links/buttons inside panels;
  Popover API does not turn content into an ARIA menu widget.
- Native `showPopover`/`hidePopover`/`togglePopover` changes are reconciled through
  the asynchronous, potentially coalesced native `toggle` event after the panel
  has been initialized. Use WB APIs/hooks for initialization and placement.
  Rapid close/reopen does not let stale events close the current panel. Canceled
  native opening leaves no false ARIA, class state or lifecycle event.
- `popover="auto"` is also reconciled when the browser hides it, but browser
  light-dismiss/auto-hide cannot be canceled with a WebBlocks close-request
  guard: native closing `beforetoggle` is not cancelable. Use `manual` for
  guarded or persistent panels. Do not combine persistent policy with auto state.
- Native panels normally stay in source DOM. An externally targeted panel is
  temporarily hosted inside its invoker’s active native/focus scope when needed,
  then restored to its source parent on close, cancellation or failure.
  Source DOM keeps ordinary native popovers inside their containing modal/drawer. Nested
  native or legacy child overlays remain above a native panel; closing a parent
  cleans its managed children. Independent persistent panels retain their own
  ownership and state.
- Native panel roots omit the old translate animation to avoid creating a
  containing block for legacy child layers. Existing legacy animations remain.
  Dropdown panel sizing/scrolling and popover body/arrow/placement modifiers
  remain available. Native support requires the browser Popover API.

See [before/after examples](../../docs/native-overlays.html) for dialog, drawer,
popover and dropdown, and [source/dist browser checks](tests/native-popover.html)
(`?source=1`, optionally `&mode=dark`).

### Overlays, Modals, and Confirmation Dialogs

Overlay architecture in this package has three layers:

- `wb-overlay-root` = shared top-layer infrastructure root used by floating and portaled UI
- shared overlay runtime = internal behavior engine for open/close, focus, backdrop, and layering
- `wb-modal` = the single canonical public top-layer pattern

There is no separate public `wb-overlay` component.

Public authoring contract remains:

- `wb-modal`
- `wb-drawer`
- `wb-popover`
- `wb-toast`
- `data-wb-tooltip`
- other shipped `data-wb-*` hooks tied to those public primitives and patterns

Use `wb-modal` for:

- confirmation dialogs
- form modals
- action/decision flows
- settings/help dialogs with explicit modal chrome and footer actions
- content-first viewer/lightbox usage when the content itself is primary

Canonical modal example:

```html
<button class="wb-btn wb-btn-primary" data-wb-toggle="modal" data-wb-target="#delete-modal">
  Open modal
</button>

<div class="wb-modal wb-modal-sm" id="delete-modal" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title">
  <div class="wb-modal-dialog">
    <div class="wb-modal-header">
      <h2 class="wb-modal-title" id="delete-modal-title">Delete item</h2>
      <button class="wb-modal-close" data-wb-dismiss="modal" aria-label="Close">&times;</button>
    </div>
    <div class="wb-modal-body">This action cannot be undone.</div>
    <div class="wb-modal-footer">
      <button class="wb-btn wb-btn-secondary" data-wb-dismiss="modal">Cancel</button>
      <button class="wb-btn wb-btn-danger">Delete</button>
    </div>
  </div>
</div>
```

Native modal root (opt-in; existing div markup remains supported):

```html
<button type="button" class="wb-btn" data-wb-toggle="modal" data-wb-target="#native-modal">Open modal</button>
<dialog class="wb-modal" id="native-modal" aria-labelledby="native-modal-title">
  <div class="wb-modal-dialog">
    <div class="wb-modal-header">
      <h2 class="wb-modal-title" id="native-modal-title">Settings</h2>
      <button type="button" class="wb-modal-close" data-wb-dismiss="modal" aria-label="Close">×</button>
    </div>
    <div class="wb-modal-body">Content</div>
    <div class="wb-modal-footer"><button type="button" class="wb-btn" data-wb-dismiss="modal">Cancel</button></div>
  </div>
</dialog>
```

- Only the root changes to `dialog.wb-modal`; keep `wb-modal-dialog` and the
  existing header/body/footer, size modifiers, trigger/dismiss hooks and
  `WBModal.open/close/getActive` API. Native drawers similarly use
  `dialog.wb-drawer` with the existing direct header/body/footer and placements.
- Open through the existing WebBlocks hooks/API with WebBlocks JavaScript loaded.
  The shared manager calls native `showModal()` and `close()`; do not initialize
  these managed dialogs with `open`, `is-open`, direct `show()`/`showModal()`,
  `popover`, or a second dialog controller. Native `open` and the browser top
  layer then follow the managed lifecycle. Browser `showModal` support is required.
- Supply an accessible name via `aria-labelledby` or `aria-label`. `dialog`
  already supplies dialog semantics and `showModal()` supplies modality; no
  duplicate role or `aria-modal` is needed. Do not add tabindex to the dialog
  root. Native autofocus and inertness are retained, alongside the shared Tab
  policy for nested native/legacy overlays and dynamic disclosure content.
- Native `::backdrop` replaces the runtime's separate backdrop for that instance.
  Native-owned child layers keep menus, popovers, tooltips, feedback and legacy
  child overlays inside the active dialog subtree, above its backdrop. Hosts
  continue using shipped primitives and one shared `wb-overlay-root`; they must
  not create or access these internal native layers.
- Escape, outside clicks and shipped close/dismiss controls retain the cancelable
  `wb:overlay:close-request` guard. Native `cancel`/`requestClose()` also use the
  escape guard. Valid `method="dialog"` or `formmethod="dialog"` submissions use
  the dismiss guard and retain browser validation and `returnValue`.
- Native `dialog.close(value)` is a programmatic close and bypasses the guard,
  just like `WBModal.close` / `WBDrawer.close`. Its native `close` event cleans
  the shared state asynchronously and emits the existing component close event
  once. API close remains immediate; stale queued close events do not close a
  newly reopened dialog. Closing a native parent also closes its managed children.
- Native drawer roots use immediate visibility without a root slide transform
  so viewport-positioned child menus remain unclipped. Existing div drawers keep
  their original slide transitions. The native root otherwise retains the same
  placement and size classes; body scrolling remains on `wb-drawer-body`.

See [native and legacy examples](../../docs/native-dialog.html),
[dialog lifecycle checks](tests/native-dialog.html) and the existing
[focus regression checks](tests/overlay-focus.html). Repeat both browser fixtures
with `?source=1` for standalone source modules and perform their live keyboard checks.

Sizes go on the `.wb-modal` wrapper:

- `wb-modal-sm`
- `wb-modal-lg`
- `wb-modal-xl`

Confirmation pattern:

```html
<div class="wb-modal wb-confirm" id="confirm-publish" role="alertdialog" aria-modal="true">
  <div class="wb-modal-dialog">
    <div class="wb-modal-body">
      <div class="wb-confirm-icon wb-confirm-icon-warning">!</div>
      <div class="wb-confirm-title">Publish now?</div>
      <p class="wb-confirm-message">This will make the content visible immediately.</p>
    </div>
    <div class="wb-modal-footer">
      <button class="wb-btn wb-btn-secondary" data-wb-dismiss="modal">Cancel</button>
      <button class="wb-btn wb-btn-primary">Publish</button>
    </div>
  </div>
</div>
```

Content-first modal example:

```html
<figure class="wb-media">
  <button class="wb-btn wb-btn-ghost wb-block wb-w-full wb-p-0" data-wb-toggle="modal" data-wb-target="#media-viewer-1" aria-label="Open dashboard overview">
    <img class="wb-media-img" src="/images/demo-shot.jpg" alt="Analytics dashboard with KPI cards and a weekly chart">
  </button>
  <figcaption class="wb-media-caption">Open the media in a focused modal.</figcaption>
</figure>

<div class="wb-modal wb-modal-xl" id="media-viewer-1" role="dialog" aria-modal="true" aria-labelledby="media-viewer-1-title">
  <div class="wb-modal-dialog">
    <button class="wb-modal-close" type="button" aria-label="Close" data-wb-dismiss="modal">
      <i class="wb-icon wb-icon-x" aria-hidden="true"></i>
    </button>
    <div class="wb-modal-body">
      <figure class="wb-media">
        <img class="wb-media-img" src="/images/demo-shot.jpg" alt="Analytics dashboard with KPI cards and a weekly chart">
        <figcaption class="wb-media-caption" id="media-viewer-1-title">Dashboard overview enlarged inside a content-first modal.</figcaption>
      </figure>
    </div>
  </div>
</div>
```

Modal usage modes:

- decision modal
- form modal
- content-first modal
- fullscreen or immersive modal

Use content-first modal composition when:

- footer actions are unnecessary
- media or preview content should dominate the layout
- the shell should stay quieter than a confirm/action dialog

Behavior contract:

- open with `data-wb-toggle="modal" data-wb-target="#id"`
- close with `data-wb-dismiss="modal"`
- `WBModal.open(el)` and `WBModal.close(el)` are available for imperative control
- ESC closes the active modal
- backdrop click closes the active modal
- before a user-initiated close attempt, overlays emit a cancelable `wb:overlay:close-request` event for guard logic
- trusted programmatic closes such as `WBModal.close(el)` or `WBDrawer.close(el)` do not emit `wb:overlay:close-request`
- focus moves into the modal on open and returns to the opener on close
- body scroll locks while a modal is open

Accessibility baseline:

- put `role="dialog"` and `aria-modal="true"` on `.wb-modal`
- provide a real label through `aria-labelledby` or `aria-label`
- always include a visible close control; do not rely only on backdrop click

Do:

- use `wb-modal` for all focused top-layer experiences
- treat media viewers and lightboxes as modal usage modes
- keep modal content semantically honest
- use `wb-media` inside viewer modals instead of modal-local image classes

Do not:

- reintroduce a second public top-layer component beside `wb-modal`
- invent a separate `wb-lightbox` or public `wb-overlay` primitive for the same job
- rely only on clicking outside to close
- hide close behavior in app-local scripts
- duplicate the same content once for inline display and again for the viewer unless the real UX requires it

### Nested overlays / overlay stack

This section documents the intended overlay stack contract. It hardens the public rules around the existing runtime infrastructure and does not introduce a new public component.

- `wb-overlay-root` is runtime infrastructure used by enhanced overlays
- host projects should provide one `#wb-overlay-root` per page or shell where enhanced overlays are expected
- enhanced runtime should avoid clipping by moving active floating or top-layer nodes under the shared root
- nested overlays must not remain clipped by cards, drawers, local shells, or parent modal bodies
- nested overlay order must be: page, parent overlay backdrop, parent overlay, nested overlay backdrop, nested overlay
- only the topmost overlay is interactive
- Escape, backdrop handling, focus return, and body scroll locking must be stack-aware
- `wb:overlay:close-request` is overlay-level infrastructure, not modal-only; use it as the canonical unsaved-change guard hook when a user tries to close the topmost overlay
- host apps own dirty-state policy and any confirmation UI; after save or confirmed discard, close the overlay programmatically so `wb:overlay:close-request` does not fire again
- a nested modal, picker, or dialog should render above the opener overlay rather than inside its visual clipping context
- do not create a public `wb-overlay` component for this job
- this is documentation-only for now where the current runtime is not yet fully stack-aware

Close-request event detail:

- event name: `wb:overlay:close-request`
- cancelable: call `event.preventDefault()` to keep the overlay open
- reasons: `escape`, `outside`, `close-control`, `dismiss-control`
- detail payload includes `overlay`, `type`, `reason`, `opener`, and `trigger` / `originalEvent` when available

### Gallery Pattern

`wb-gallery` is the canonical inline media presentation pattern.

Use it for:

- screenshot grids
- editorial image groups
- media lists that may expand into a focused viewer

Architecture rule:

- `wb-gallery` owns inline layout and item authoring
- `wb-modal` remains the only public top-layer primitive
- gallery viewer / lightbox behavior is a content-first modal usage mode, not a second primitive

Canonical authoring model:

- one `.wb-gallery` wrapper
- one `.wb-gallery-grid` for the inline arrangement
- many `.wb-gallery-item` entries with real buttons or links as `.wb-gallery-trigger`
- one shared `.wb-modal` viewer for the whole gallery

Canonical example:

```html
<section class="wb-gallery" aria-label="Project gallery">
  <div class="wb-gallery-grid">
    <figure class="wb-gallery-item">
      <button class="wb-gallery-trigger"
              type="button"
              data-wb-gallery-target="#project-gallery-viewer"
              data-wb-gallery-full="/images/project-overview-full.jpg">
        <img class="wb-gallery-media"
             src="/images/project-overview-thumb.jpg"
             alt="Analytics overview with KPI cards and activity charts">
      </button>
      <figcaption class="wb-gallery-caption">Overview</figcaption>
      <div class="wb-gallery-meta">Weekly analytics</div>
    </figure>

    <figure class="wb-gallery-item">
      <button class="wb-gallery-trigger"
              type="button"
              data-wb-gallery-target="#project-gallery-viewer"
              data-wb-gallery-full="/images/project-members-full.jpg">
        <img class="wb-gallery-media"
             src="/images/project-members-thumb.jpg"
             alt="Team members table showing roles and invitation status">
      </button>
      <figcaption class="wb-gallery-caption">Members</figcaption>
      <div class="wb-gallery-meta">Roles and invitations</div>
    </figure>
  </div>
</section>

<div class="wb-modal wb-modal-xl" id="project-gallery-viewer" role="dialog" aria-modal="true" aria-labelledby="project-gallery-viewer-title">
  <div class="wb-modal-dialog">
    <div class="wb-modal-body">
      <div class="wb-gallery-viewer">
        <div class="wb-gallery-viewer-toolbar">
          <button class="wb-btn wb-btn-secondary wb-btn-icon wb-gallery-viewer-prev" type="button" aria-label="Previous image">
            <i class="wb-icon wb-icon-chevron-left" aria-hidden="true"></i>
          </button>
          <div class="wb-gallery-viewer-counter" aria-live="polite">1 / 2</div>
          <div class="wb-cluster wb-cluster-2">
            <button class="wb-btn wb-btn-secondary wb-btn-icon wb-gallery-viewer-next" type="button" aria-label="Next image">
              <i class="wb-icon wb-icon-chevron-right" aria-hidden="true"></i>
            </button>
            <button class="wb-btn wb-btn-secondary wb-btn-icon wb-gallery-viewer-close" type="button" data-wb-dismiss="modal" aria-label="Close viewer">
              <i class="wb-icon wb-icon-x" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        <figure class="wb-gallery-viewer-media">
          <img class="wb-gallery-viewer-image"
               src="/images/project-overview-full.jpg"
               alt="Analytics overview with KPI cards and activity charts">
          <figcaption class="wb-gallery-viewer-caption" id="project-gallery-viewer-title">Overview</figcaption>
        </figure>

        <p class="wb-gallery-viewer-meta wb-text-sm wb-text-muted wb-m-0">Weekly analytics</p>
      </div>
    </div>
  </div>
</div>
```

Data contract:

- thumbnail source lives on the inline `<img>`
- full viewer source can come from `data-wb-gallery-full`
- alt text can come from the inline image or `data-wb-gallery-alt`
- caption and meta can come from visible markup or explicit `data-wb-gallery-caption` / `data-wb-gallery-meta`
- optional `data-wb-gallery-width` / `data-wb-gallery-height` can be used as viewer hints

### Weighted columns and equal-height rows

Add one layout modifier to the gallery root. Keep figures as direct children of
the existing `.wb-gallery-grid`. Load the standard WebBlocks UI runtime.

- `wb-gallery--weighted` uses `data-wb-gallery-weights="1 2 1"` on the root.
  Supply two to five space-separated positive weights. Tracks repeat in source
  order for each row. Missing or invalid weights fall back to equal tracks
  using the existing column count.
- `wb-gallery--equal-height` uses `data-wb-gallery-items-per-row="3"` on the root.
  Pass a count from two to five. The default is three. Set the inline image's
  HTML `width` and `height` to its intrinsic dimensions to reserve the correct
  space before it loads. When dimensions are unavailable the media initially
  uses a 4:3 box and updates from the image's natural dimensions on load.
  Complete rows fill the gallery width with uncropped media of equal height.
  An incomplete final row stays aligned to the start and reserves space for the
  missing items. Captions below images keep their natural heights.

Both modifiers stack into a single column below a gallery width of 40rem and
show media at its intrinsic aspect ratio at that width. They retain the
existing caption and viewer markup. Hover captions are visible on devices
without hover. Use `WBGallery.update(gallery)` after changing the layout,
its attributes, or its items in an existing editor or dynamically rendered view.

### Physical scale

Use `wb-gallery--physical-scale` and group the ordered items into
`.wb-gallery-row` elements inside `.wb-gallery-grid`. Each figure supplies
`data-wb-gallery-physical-width` and `data-wb-gallery-physical-height` as positive
numbers using the same unit for every item. The gallery fits the rows using one
shared scale. On the gallery root, use `data-wb-gallery-vertical-alignment`
with `top`, `center`, or `bottom` (the default) to align the image boxes within
each row. Captions follow their own image and do not contribute to the alignment.
Below 40rem, the gallery stacks and centers the items regardless of alignment.
The widest item fills the available width and the rest keep their proportions.
Images fit inside the measured boxes without cropping. Missing measurements
leave the standard grid in place. The viewer fits each image independently.

### Automatic physical scale

Add the independent, opt-in `wb-gallery--physical-auto` modifier to the gallery
root. Put `.wb-gallery-item` figures directly inside `.wb-gallery-grid`; no
`.wb-gallery-row` wrappers or manual groups are required. Select one gallery
layout mode. Existing `wb-gallery--physical-scale` grouped rows are unchanged.

```html
<section class="wb-gallery wb-gallery--physical-auto" aria-label="Artworks">
  <div class="wb-gallery-grid">
    <figure class="wb-gallery-item"
            data-wb-gallery-physical-width="70"
            data-wb-gallery-physical-height="80">
      <button class="wb-gallery-trigger" type="button"
              data-wb-gallery-target="#artworkViewer">
        <img class="wb-gallery-media" src="/artworks/large.jpg"
             width="700" height="800" alt="Large artwork">
      </button>
    </figure>
    <figure class="wb-gallery-item"
            data-wb-gallery-physical-width="7"
            data-wb-gallery-physical-height="8">
      <button class="wb-gallery-trigger" type="button"
              data-wb-gallery-target="#artworkViewer">
        <img class="wb-gallery-media" src="/artworks/miniature.jpg"
             width="700" height="800" alt="Miniature artwork">
      </button>
    </figure>
  </div>
</section>
```

Supply positive, finite physical dimensions in the same unit for every item.
The host owns these measurements; image pixel dimensions cannot establish an
artwork's physical size. Frames share one scale: 70 × 80 and 7 × 8 remain 10:1
in both dimensions and 100:1 in area, including narrow containers. Images use
`object-fit: contain` without cropping or rotation. Source artwork photographs
should match the measured artwork's ratio; mismatched sources leave space
inside their measured frames rather than being distorted or cropped.

The standard runtime searches upright rectangle packings and scales the whole
collection to its container. It may change positions and the common scale,
never an individual item's physical proportions. Below-image captions count
toward packed figure heights. Existing gap modifiers supply pixel spacing.
Packing reduces holes but does not guarantee a completely filled rectangle or
a globally optimal arrangement. Tiny artworks remain tiny; provide a labelled
selection list or another accessible route to the existing shared modal viewer.
That detail viewer fits images independently and is not a physical-scale view.

DOM order and native keyboard order remain authored. Visual placement can
differ from that order; use another mode when a strict visual sequence is
essential. Do not combine this mode with masonry, collage, weighted, equal-height
or grouped physical-scale modifiers. Keep layout positions, sizes and the
`data-wb-gallery-layout-ready` marker runtime-owned.

With `MutationObserver` and `ResizeObserver`, added/removed figures, physical
measurement changes, hidden items, caption edits and container/figure resizing
automatically reflow. Hidden figures are excluded. Missing, invalid or
non-representable measurements on a visible figure restore the standard grid;
repairing them automatically resumes packing. Empty grids collapse. Do not use
fallback grid geometry as evidence of physical scale.

- `WBGallery.update(gallery)` synchronously refreshes layout, initializes a
  newly rendered gallery, or restarts one stopped by `destroy`. Call it after
  unsupported observer changes such as an inline gap-style edit, or after host
  mutations in a browser without `MutationObserver`. Without `ResizeObserver`,
  viewport resize is handled; call `update` after other container/font changes.
- `WBGallery.destroy(gallery)` stops this mode's observers and pending work and
  restores its original inline custom-property values. It does not destroy the
  shared viewer. A destroyed gallery remains stopped until an explicit `update`.
  Detached galleries clean up automatically and may initialize on reinsertion.
- A root or an ancestor containing galleries, or a selector for it, is accepted
  by both methods. Observer support affects automatic refresh, not the physical
  scaling rule. No framework, external packing library or package runtime is
  required.

Upgrade: pin `v2.43.0` or later and replace only the chosen gallery's layout
modifier. Keep the existing shared modal and metadata hooks. Grouped physical
layouts need their items moved out of `.wb-gallery-row` wrappers when opting in;
no changes are required for consumers keeping their previous modes.

See the [live gallery example](../../docs/pattern-gallery.html#physical-auto)
and [source/dist browser checks](tests/gallery-physical-auto.html).


Behavior contract:

- the shipped `WBGallery` module upgrades `.wb-gallery-trigger` elements that point to a shared modal through `data-wb-gallery-target`
- clicking a trigger populates the shared viewer modal and opens it through `WBModal`
- `.wb-gallery-viewer-prev` and `.wb-gallery-viewer-next` move through the same gallery item set
- left / right arrow keys also move while the viewer modal is open
- close, Escape, and focus return remain owned by the modal runtime

Accessibility baseline:

- use real `button` or `a` triggers, never clickable `div`s
- keep meaningful `alt` text on inline and viewer media
- keep a visible close control in the modal viewer
- keep the viewer dismissable through the normal modal contract

Do:

- keep thumbnail sizing and viewer sizing separate
- let thumbnails crop for a stable grid when needed
- let viewer images use contain/fit so the full asset stays visible
- use one shared modal per gallery instead of one modal per item

Do not:

- create `wb-lightbox`, `wb-gallery-modal`, or another public top-layer primitive
- create one modal per gallery item
- treat the viewer as a system separate from `wb-modal`

### Slider Pattern

`wb-slider` is the canonical track-based media/content carousel pattern.

Use it for:

- full-width or full-height hero sliders
- split sections where one side is a slider and the other side is text
- contained sliders inside cards, sections, or editorial layouts
- arrows, dots, keyboard, swipe, loop, or optional autoplay without project-local runtime code

Canonical authoring model:

- one `.wb-slider` root with `data-wb-slider`
- one `.wb-slider-viewport`
- one `.wb-slider-track`
- many `.wb-slide` entries
- optional real media elements as `.wb-slide-media`
- one `.wb-slide-content` slot per slide
- optional `.wb-slider-controls` with scoped previous/next buttons and `.wb-slider-dots`
- optional scrim on the root: `wb-slider-overlay-none`, `wb-slider-overlay-soft`, `wb-slider-overlay-medium`, or `wb-slider-overlay-strong`

Canonical example:

```html
<div class="wb-slider wb-slider-height-lg wb-slider-content-start wb-slider-overlay-strong" data-wb-slider>
  <div class="wb-slider-viewport">
    <div class="wb-slider-track">
      <article class="wb-slide is-active">
        <img class="wb-slide-media" src="/images/studio.jpg" alt="Open studio workspace with daylight">
        <div class="wb-slide-content">
          <h2>Layered pages, calm movement</h2>
          <p>The image covers the whole slide while content keeps a readable width.</p>
        </div>
      </article>
      <article class="wb-slide">
        <img class="wb-slide-media" src="/images/workshop.jpg" alt="Creative workshop wall with notes and laptops">
        <div class="wb-slide-content">...</div>
      </article>
    </div>
  </div>
  <div class="wb-slider-controls">
    <button class="wb-btn wb-btn-icon wb-slider-arrow wb-slider-prev" type="button" data-wb-slider-prev aria-label="Previous slide">
      <i class="wb-icon wb-icon-chevron-left" aria-hidden="true"></i>
    </button>
    <div class="wb-slider-dots" data-wb-slider-dots aria-label="Slide navigation"></div>
    <button class="wb-btn wb-btn-icon wb-slider-arrow wb-slider-next" type="button" data-wb-slider-next aria-label="Next slide">
      <i class="wb-icon wb-icon-chevron-right" aria-hidden="true"></i>
    </button>
  </div>
</div>
```

Behavior contract:

- the shipped `WBSlider` module upgrades `[data-wb-slider]` roots
- arrow controls are scoped to the nearest slider
- dot buttons are created automatically when `.wb-slider-dots` is empty
- left / right arrow keys work when focus is inside the slider unless disabled
- pointer swipe is enabled by default
- loop is enabled by default
- autoplay is disabled by default and can be enabled with `data-wb-slider-autoplay="true"`
- focus entering the slider stops autoplay until an explicit opt-in; blur, mouseleave, manual navigation and an ordinary `update` do not clear that focus pause
- hover pauses autoplay by default, including manual arrow/dot/API transitions and updates while still hovered; `data-wb-slider-pause-on-hover="false"` retains its opt-out behavior without disabling focus protection
- reduced motion prevents autoplay at initialization and stops a running timer immediately when the preference changes; clearing the preference resumes only when no focus/hover pause applies. Media listeners are replaced on update and removed on destroy
- manual arrows, dots, keyboard, swipe and the existing navigation API remain available during autoplay pauses
- inactive slides receive `aria-hidden="true"` and runtime-owned `inert`; active slides regain interaction without changing authored `inert`, `tabindex`, or descendant `disabled` values
- native `inert` covers newly inserted descendants automatically; browsers without native support use a shared, observed `tabindex` fallback and a focus guard, including nested sliders
- when a transition would hide the focused element, focus moves to the slider root without scrolling; a temporary `tabindex="-1"` is removed on blur or destroy. Focus outside the departing slide stays where it is
- gallery and modal triggers remain normal controls on the active slide; do not add another focus manager in a host app

Lifecycle API (element or selector, except the existing `goTo` element argument):

```js
WBSlider.init(root)       // Repeat-safe; returns the existing state when initialized.
WBSlider.update(root)     // Call after adding/removing/reordering slides or replacing controls.
WBSlider.destroy(root)    // Call before unmounting; safe to repeat, then init again if needed.
```

`update` rereads options and parts, preserves the selected slide when it still
exists, otherwise clamps the previous index, and refreshes runtime-generated
dots. Adding descendants inside an existing slide needs no update. Hosts still
own their content and media URLs. `destroy` stops timers, removes instance
listeners/observers and generated dots, restores saved slide/control state and
track transform, and releases only this slider's focus locks. A hidden outer
slider continues to suppress a destroyed inner slider's descendants.

To explicitly resume after a focus pause, opt out and back in through the existing
option/update lifecycle, with focus outside the slider. A normal update with
unchanged autoplay leaves the pause intact. Hover and reduced motion still take
precedence over this explicit opt-in:

```js
root.setAttribute('data-wb-slider-autoplay', 'false');
WBSlider.update(root);
root.setAttribute('data-wb-slider-autoplay', 'true');
WBSlider.update(root);
```

Destroy/reinitialize creates fresh instance state and rechecks current focus,
hover and motion preference. No pause/resume method or rotation control is added
by this behavior fix.

`wb:slider:change` still bubbles after rendering with `{ index, count, slide }`;
repeat `init` and unchanged `goTo` do not emit, while `update` emits the refreshed
state (including `{ index: 0, count: 0, slide: null }` after all slides are removed).

Dependency-free browser checks: [slider fixture](tests/slider.html). Test the
normal URL and `?fallback=1`; `?source=1` tests the standalone source modules.
The fallback switch exists only in the fixture and does not change production
feature detection. Complete the visible Tab/Shift+Tab instructions as well. Also open
[autoplay checks](tests/slider-autoplay.html) for independent pause reasons,
explicit opt-in, modern/legacy MediaQueryList changes and lifecycle cleanup.
Use `?source=1` for standalone slider source and `?legacy=1` for legacy media
listeners. These deterministic checks simulate media changes; the visible live
example uses native browser timers and the actual motion preference.

Do:

- use real `img` or `picture` media with `wb-slide-media`
- let `object-fit: cover` provide background-like coverage
- keep visible copy and child components inside `wb-slide-content`
- let the placed container decide whether the slider is full viewport, split-section, or card-contained

Do not:

- write project-local carousel JavaScript when `WBSlider` fits the behavior
- use CSS background images as the default media path when real image elements are available
- force full-viewport layout from the base `wb-slider` class

### Drawers

`wb-drawer` remains the shipped side-sheet primitive.

Use it when the overlay job is specifically an edge-attached panel rather than a centered modal.

```html
<button class="wb-btn wb-btn-secondary" data-wb-toggle="drawer" data-wb-target="#settings-drawer">
  Open drawer
</button>

<div class="wb-drawer wb-drawer-right" id="settings-drawer" role="dialog" aria-modal="true" aria-labelledby="settings-drawer-title">
  <div class="wb-drawer-header">
    <h2 class="wb-drawer-title" id="settings-drawer-title">Settings</h2>
    <button class="wb-drawer-close" data-wb-dismiss="drawer" aria-label="Close">&times;</button>
  </div>
  <div class="wb-drawer-body">...</div>
  <div class="wb-drawer-footer">
    <button class="wb-btn wb-btn-secondary" data-wb-dismiss="drawer">Cancel</button>
    <button class="wb-btn wb-btn-primary">Save</button>
  </div>
</div>

```

### Tabs

Preferred modern pattern:

```html
<div class="wb-tabs" data-wb-tabs>
  <div class="wb-tabs-nav" role="tablist">
    <button class="wb-tabs-btn is-active" data-wb-tab="panel-overview" aria-selected="true">Overview</button>
    <button class="wb-tabs-btn" data-wb-tab="panel-settings" aria-selected="false" tabindex="-1">Settings</button>
  </div>
  <div class="wb-tabs-panel is-active" id="panel-overview">Overview content</div>
  <div class="wb-tabs-panel" id="panel-settings">Settings content</div>
</div>
```

Legacy-compatible alternate class names also work:

- canonical names: `wb-tabs-nav`, `wb-tabs-btn`, `wb-tabs-panel`
- legacy/alternate names: `wb-tab-list`, `wb-tab-item`, `wb-tab-panels`, `wb-tab-panel`

Tabs inside a `<form>` — keep a field in sync with `data-wb-tabs-field`:

```html
<form method="POST" action="/admin/sites/42">
  <input type="hidden" name="_active_tab" value="settings" data-tab-field>

  <div class="wb-tabs" data-wb-tabs data-wb-tabs-field="[data-tab-field]">
    <div class="wb-tabs-nav" role="tablist">
      <button class="wb-tabs-btn" data-wb-tab="panel-overview" aria-selected="false" tabindex="-1">Overview</button>
      <button class="wb-tabs-btn is-active" data-wb-tab="panel-settings" aria-selected="true">Settings</button>
    </div>
    <div class="wb-tabs-panel" id="panel-overview">Overview content</div>
    <div class="wb-tabs-panel is-active" id="panel-settings">Settings content</div>
  </div>
</form>
```

- `data-wb-tabs-field` is a selector, resolved with `container.querySelector`, not a field name.
- On every tab change `WBTabs` writes the active tab's id into that field's `value`. The host does not need its own `wb:tabs:change` listener just to keep a hidden input in sync.
- The field's starting `value` is the host's responsibility — set it to match whichever panel renders `.is-active` — the same way the host is already responsible for which panel starts active.
- This exists specifically for the "tabs inside a form" case: without it, a validation error redisplays the form on the first tab regardless of which tab the error is actually on, because nothing told the server which tab was active when the user submitted.

### Accordion

The body owns content spacing: `--wb-s4` above its contents and `--wb-s5`
on the sides and below. `wb-accordion-content` is an unpadded visibility
wrapper. Keep one `wb-accordion-body` in every pattern; do not add downstream
padding to compensate for nested content wrappers. Cards and tables inside
the body retain the same inset and separation from the trigger, including hover.
The runtime measures unconstrained open content before setting its height,
including body padding, on open/reopen and recalculation after content resizing.

Full attribute-based pattern:

```html
<div class="wb-accordion" data-wb-accordion data-wb-accordion-single="true">
  <div class="wb-accordion-item">
    <button class="wb-accordion-trigger" data-wb-accordion-trigger aria-expanded="false" aria-controls="acc-api">
      API Access
    </button>
    <div class="wb-accordion-content" id="acc-api">
      <div class="wb-accordion-body">Details</div>
    </div>
  </div>
</div>
```

Simpler class-only pattern also works:

```html
<div class="wb-accordion">
  <div class="wb-accordion-item is-open">
    <button class="wb-accordion-trigger">Billing</button>
    <div class="wb-accordion-body">Details</div>
  </div>
</div>
```

Native disclosure pattern (additive; both button/div patterns remain supported):

UI renders one decorative chevron at the inline end of every heading: right in
LTR, left in RTL, down when closed and up when open. It needs neither JavaScript
nor the icon stylesheet and does not inspect host-provided artwork. Remove
manually supplied disclosure icons when upgrading; the component owns this
indicator. Content icons may remain alongside the label. Reduced motion disables
the rotation transition.

```html
<div class="wb-accordion">
  <details class="wb-accordion-item" name="account-sections" open>
    <summary class="wb-accordion-trigger">
      <span>Billing</span>

    </summary>
    <div class="wb-accordion-body">Billing details</div>
  </details>
  <details class="wb-accordion-item" name="account-sections">
    <summary class="wb-accordion-trigger">API access</summary>
    <div class="wb-accordion-body">API details</div>
  </details>
</div>
```

- Put `summary.wb-accordion-trigger` first inside `details.wb-accordion-item`.
  The body may be direct or inside one unpadded `wb-accordion-content` wrapper.
- The native `open` attribute is the source of truth, including initial state.
  Do not add `is-open`, `role="button"`, `aria-expanded`, or `tabindex` to recreate
  semantics the browser already supplies. Keep interactive controls outside the summary.
- Disclosure, keyboard activation, initial visibility, and content resizing work
  without WebBlocks JavaScript. Native bodies use their natural height; `recalc`
  skips them. The existing spacing, icons, and `wb-accordion-flush` apply.
- Use a shared `name` for native single-open groups; choose a different name for
  each independent group on the page. Omit `name` to allow multiple open panels.
- With the runtime loaded, `data-wb-accordion-single="true"` also works for native
  and mixed native/legacy groups. It closes only peers in the same accordion,
  preserving nested accordion state. This attribute requires JavaScript; use
  native `name` when exclusivity must work without it.
- `WBAccordion.open`, `close`, and `toggle` accept the summary element, just as
  they accept legacy button triggers. The existing `wb:accordion:toggle` event
  is emitted from the summary with `{ open: boolean }` via the native `toggle`
  event, including direct `details.open` changes and named-group closures.
  Native events are asynchronous and rapid changes may coalesce; initial `open`
  can also produce a native event. Do not depend on synchronous native events.
  Existing button/div event timing remains unchanged.

### Collapse

Standalone collapse uses `data-wb-collapse`, not `data-wb-toggle="collapse"`.

```html
<button class="wb-btn wb-btn-secondary" data-wb-collapse="advanced-fields" aria-expanded="false">
  Toggle advanced fields
</button>

<div class="wb-collapse" id="advanced-fields">
  <div class="wb-collapse-body">Content here</div>
</div>
```

Bordered panel variant:

```html
<div class="wb-collapse-panel">
  <button class="wb-collapse-trigger" aria-expanded="false">
    Advanced options

  </button>
  <div class="wb-collapse">
    <div class="wb-collapse-body">Panel content</div>
  </div>
</div>
```

Native bordered panel (additive; existing button/div and standalone patterns remain supported):

UI renders the same inline-end chevron on every panel heading, independently of
host-provided artwork. It follows native `open` or legacy state and respects RTL
and reduced motion without JavaScript or the icon stylesheet. Remove manually
supplied disclosure icons when upgrading. Standalone external collapse buttons
keep their existing appearance.

```html
<details class="wb-collapse-panel" id="native-advanced" open>
  <summary class="wb-collapse-trigger">
    <span>Advanced options</span>

  </summary>
  <div class="wb-collapse">
    <div class="wb-collapse-body">Panel content</div>
  </div>
</details>
```

- Use a first-child `summary.wb-collapse-trigger` inside `details.wb-collapse-panel`.
  Keep the existing `wb-collapse > wb-collapse-body` content structure, or use
  one direct `wb-collapse-body` when a visibility wrapper is unnecessary.
- Native `open` is the source of truth, including initial state. Do not add
  `is-open`, `aria-expanded`, `role="button"`, or `tabindex` to the summary to
  duplicate browser semantics. Keep interactive controls outside the summary.
- Disclosure, keyboard activation and content resizing work without JavaScript.
  Native content uses its natural height without the legacy 2000px ceiling or
  max-height/opacity transition. Nested panels retain independent open states.
- `WBCollapse.open(id)`, `close(id)`, and `toggle(id)` also accept the native
  **details root id**, without changing their existing standalone behavior.
  They set `open` rather than `is-open`; do not target the native panel's inner
  `wb-collapse` wrapper when controlling the panel.
- Optional external buttons may use `data-wb-collapse="native-advanced"` with
  `aria-controls="native-advanced"` and initial `aria-expanded` matching the root.
  These controls require JavaScript. The runtime synchronizes all external
  buttons targeting that native panel after API calls and native changes.
  Direct property/summary changes synchronize through the browser's asynchronous
  `toggle` event. Summary interaction itself remains browser-owned.
- Omit `name` for independent disclosures. A shared, group-unique native `name`
  may be used when only one details panel should remain open.

See [script-free native examples](../../docs/collapse.html) and
[legacy/native browser checks](tests/collapse.html).

### Popovers and Tooltips

```html
<div class="wb-popover" data-wb-popover>
  <button class="wb-btn wb-btn-secondary" data-wb-toggle="popover" data-wb-target="#popover-panel">Info</button>
  <div class="wb-popover-panel" id="popover-panel">
    <div class="wb-popover-body">Popover content</div>
  </div>
</div>

<button data-wb-tooltip="Save changes">Save</button>
<button data-wb-tooltip="Deletes permanently" data-wb-tooltip-placement="bottom">Delete</button>
<span data-wb-tooltip="This can wrap" data-wb-tooltip-wrap>Help</span>
```

Tooltip placement values:

- `top` (default)
- `bottom`
- `left`
- `right`

Tooltip delay:

- `data-wb-tooltip-delay="300"`

Persistent non-modal panels may opt in with `data-wb-popover-persistent` on the
`.wb-popover` wrapper. Outside clicks and opening another anchored toggle keep
that panel open. Escape, its own trigger, `data-wb-dismiss="popover"`, and
`WBPopover.close` still close it. Defaults for ordinary popovers are unchanged.
The shared overlay stack still owns pointer interaction; a modal or another
active overlay can temporarily suspend the persistent panel without clearing
its form or conversation state. This option does not add a backdrop, focus trap,
or body scroll lock.

Use `WBPopover.update(wrapper)` after host-owned content changes its size. It
repositions an already open panel without reopening it or changing stack order.
`WBPopover.supportsPersistent` allows consumers to check for this contract.

Enhanced behavior notes:

- dropdowns, popovers, and tooltips are anchored overlays managed through the shared overlay root/layer
- authored markup stays inline with the trigger, but in JS mode the active visible floating node is rendered under `#wb-overlay-root`
- wrapper-local DOM is not the runtime home for active anchored overlays in enhanced mode
- the enhanced path is the canonical runtime behavior for avoiding local overflow and clipping

### Toasts

Programmatic usage is primary for transient feedback:

```js
WBToast.show('Saved successfully', { type: 'success', duration: 2500 })
WBToast.show('Something went wrong', { type: 'danger', position: 'top-right' })
```

Static HTML also works:

```html
<div class="wb-toast wb-toast-success" role="status">
  <div class="wb-toast-body">
    <span>Saved successfully.</span>
  </div>
  <button type="button" class="wb-toast-close" data-wb-dismiss="toast" aria-label="Dismiss">×</button>
</div>
```

Supported positions:

- `bottom-right` (default)
- `bottom-center`
- `bottom-left`
- `top-right`
- `top-center`
- `top-left`

Feedback rules:

- use success/info toasts for acknowledgements that can expire; panels may keep all action results inline with `wb-alert`
- use danger/warning toasts only when the issue is transient and non-blocking
- keep validation errors, user-correctable failures, persistent warnings, and blocking failures inline with contextual feedback such as `wb-alert`
- keep toast containers outside normal layout flow, preferably under `#wb-overlay-root`

### Lists, Pagination, Breadcrumbs, Avatars, Empty States

`wb-list` is the framed list-group surface. Use `ul.wb-list` for unordered
collections or `ol.wb-list` for meaningful sequences, with direct `li` children.
Static rows use `li.wb-list-item`; interactive rows wrap a native
`a.wb-list-item` or `button.wb-list-item` in `li`. Keep group headings outside
the list. Legacy div/direct-link consumers retain their styles.

`wb-link-list` follows the same native list anatomy: wrap each
`a.wb-link-list-item` in `li`, keeping media and copy inside the link. A
non-interactive entry may use `li.wb-link-list-item` directly. Existing media,
stacked, cards and wide-thumbnail modifiers keep their classes.

`wb-marker-list` is the separate, unframed primitive for bullet and numbered prose lists — the two are not interchangeable.

```html
<ul class="wb-list">
  <li>
    <a href="#" class="wb-list-item wb-list-item-action is-active">
      <span class="wb-list-item-text">
        <span class="wb-list-item-title">Profile</span>
        <span class="wb-list-item-sub">Personal details</span>
      </span>
    </a>
  </li>
</ul>

<ul class="wb-marker-list">
  <li>Pin an explicit tag</li>
  <li>Improve shared primitives upstream
    <ul>
      <li>Nested lists inherit the class</li>
    </ul>
  </li>
</ul>

<nav class="wb-pagination" aria-label="Results pages">
  <ol class="wb-pagination-list">
    <li class="wb-pagination-item is-disabled">
      <span class="wb-pagination-link" aria-disabled="true">
        <i class="wb-icon wb-icon-chevron-left" aria-hidden="true"></i>
        <span>Previous</span>
      </span>
    </li>
    <li class="wb-pagination-item is-active">
      <span class="wb-pagination-link" aria-current="page">1</span>
    </li>
    <li class="wb-pagination-item"><a href="#" class="wb-pagination-link">2</a></li>
    <li class="wb-pagination-item"><a href="#" class="wb-pagination-link">3</a></li>
    <li class="wb-pagination-item"><span class="wb-pagination-ellipsis" aria-hidden="true">...</span></li>
    <li class="wb-pagination-item"><a href="#" class="wb-pagination-link">8</a></li>
    <li class="wb-pagination-item">
      <a href="#" class="wb-pagination-link" rel="next">
        <span>Next</span>
        <i class="wb-icon wb-icon-chevron-right" aria-hidden="true"></i>
      </a>
    </li>
  </ol>
  <div class="wb-pagination-info">Page 1 of 8</div>
</nav>

<nav class="wb-breadcrumb" aria-label="Breadcrumb">
  <ol class="wb-breadcrumb-list">
    <li class="wb-breadcrumb-item"><a class="wb-breadcrumb-link" href="#">Home</a></li>
    <li class="wb-breadcrumb-item"><a class="wb-breadcrumb-link" href="#">Docs</a></li>
    <li class="wb-breadcrumb-item"><span class="wb-breadcrumb-current" aria-current="page">Icons</span></li>
  </ol>
</nav>

<nav class="wb-breadcrumb wb-breadcrumb-compact" aria-label="Current section">
  <ol class="wb-breadcrumb-list">
    <li class="wb-breadcrumb-item"><span class="wb-breadcrumb-current" aria-current="page">Workspace Settings</span></li>
  </ol>
</nav>

<div class="wb-avatar">AB</div>

<div class="wb-empty">
  <div class="wb-empty-icon"></div>
  <h3 class="wb-empty-title">No results</h3>
  <p class="wb-empty-text">Try adjusting your search.</p>
</div>
```

Pagination rules:

- use `nav.wb-pagination` as the landmark and provide a meaningful `aria-label`
- use `ol.wb-pagination-list` with `li.wb-pagination-item` for the page sequence
- use `a.wb-pagination-link` for navigable pages and previous/next controls
- use a non-interactive `span.wb-pagination-link` for disabled and current states
- current page MUST use `aria-current="page"`; the matching item uses `.is-active`
- disabled previous/next MUST use `.is-disabled` plus a passive `span` with `aria-disabled="true"`
- optional ellipsis uses `span.wb-pagination-ellipsis` inside a normal pagination item
- use `wb-pagination-compact` only when the standard rhythm is too large for dense tables or narrow control rows
- do not use pagination for content/article previous-next footers or breadcrumb-style hierarchy; those are different navigation jobs

Canonical rules:

- apply `wb-breadcrumb` to the semantic `nav`, then use `ol.wb-breadcrumb-list` inside it
- use `wb-breadcrumb-link` for ancestor links and `wb-breadcrumb-current` for the current page text
- breadcrumb is secondary; it must not compete with the page title
- page title is the primary screen heading inside a page header
- current page should normally be non-link text and expose `aria-current="page"`
- separators are CSS-generated; do not type them into the markup
- use `wb-breadcrumb-compact` for denser toolbars, drawers, and topbars

### Radio Cards and Button Checks

For choices that answer one question, use `fieldset.wb-fieldset` with a
first-child `legend` and `wb-fieldset-body`. Keep `wb-radio-group` and
`wb-btn-check-group` as inner layout containers; they do not replace native
grouping. Give the radio inputs in each group the same `name` and distinct
`value` attributes. The plain wrapper around `wb-btn-check-group` keeps the
segmented control at its intrinsic width inside the grid-based fieldset body.

```html
<fieldset class="wb-fieldset">
  <legend>Plan</legend>
  <div class="wb-fieldset-body">
    <div class="wb-radio-group">
      <label class="wb-radio-card">
        <input type="radio" name="plan" value="starter">
        <span class="wb-radio-card-body">
          <strong>Starter</strong>
          <span>$9 / month</span>
        </span>
      </label>
      <label class="wb-radio-card">
        <input type="radio" name="plan" value="pro">
        <span class="wb-radio-card-body">
          <strong>Pro</strong>
          <span>$29 / month</span>
        </span>
      </label>
    </div>
  </div>
</fieldset>

<fieldset class="wb-fieldset">
  <legend>View</legend>
  <div class="wb-fieldset-body">
    <div>
      <div class="wb-btn-check-group">
        <label class="wb-btn-check">
          <input type="radio" name="view" value="grid">
          <span>Grid</span>
        </label>
        <label class="wb-btn-check">
          <input type="radio" name="view" value="list">
          <span>List</span>
        </label>
      </div>
    </div>
  </div>
</fieldset>
```

### Command Palette

```html
<button class="wb-btn wb-btn-secondary" data-wb-toggle="cmd" data-wb-target="#site-cmd">
  Search
</button>

<div class="wb-cmd-backdrop" id="site-cmd" data-wb-cmd-default role="dialog" aria-modal="true" aria-label="Command palette">
  <div class="wb-cmd-dialog">
    <div class="wb-cmd-search">
      <label class="wb-sr-only" for="site-cmd-search">Search commands</label>
      <input class="wb-cmd-input" id="site-cmd-search" type="text" placeholder="Search commands...">
    </div>
    <div class="wb-cmd-results">
      <ul class="wb-cmd-group" aria-label="Commands">
        <li><a class="wb-cmd-item" href="/docs">Documentation</a></li>
        <li><button class="wb-cmd-item" type="button">Create document</button></li>
      </ul>
      <div class="wb-cmd-empty" style="display:none;">No results</div>
    </div>
  </div>
</div>
```

The first palette marked with `data-wb-cmd-default` is used by `Cmd/Ctrl + K`.

Give the search input its own native label; the dialog's accessible name and
placeholder do not label that input. Use `ul.wb-cmd-group > li` collections with
native links for destinations and buttons for commands. Put group headings
outside lists and name each list with `aria-labelledby` or `aria-label` when
needed. Legacy div groups and direct items remain supported.

Arrow Up/Down moves actual DOM focus among visible, enabled commands. Tab keeps
normal link/button focus, Enter retains native activation, and Space activates
buttons. Typing a non-space character or Backspace from a command returns to
the search field; modifiers, IME composition and embedded controls remain
browser-owned. Filtering clears selection and hides a native `li` together
with its command. Async replacements return focus to search before removing a
focused result. Custom callbacks return the same semantic HTML anatomy.
Do not add listbox/option roles that erase the native link/button semantics,
or a second keyboard handler. See [source/dist keyboard regressions](tests/command-palette.html).


For native modality, replace the outer div with
`<dialog class="wb-cmd-backdrop" id="site-cmd" data-wb-cmd-default aria-label="Command palette">`
and close it with `</dialog>`. Keep the existing trigger, inner markup, and
`WBCommandPalette.open/close/getActive/onSearch` API. The browser supplies the
dialog role and modal state.

Open through the existing data hook, shortcut, or API. The shared overlay
manager calls `showModal()`, keeps the palette's dark backdrop, and restores
focus when it closes. Escape and backdrop clicks still use
`wb:overlay:close-request`. The legacy div root remains supported.

See [legacy and native palette checks](tests/command-palette.html).

### Nav Groups and Menus

```html
<div class="wb-nav-group" data-wb-nav-group data-wb-nav-group-open>
  <button class="wb-nav-group-toggle" aria-expanded="true">
    <span class="wb-nav-group-label">Settings</span>
    <span class="wb-nav-group-arrow"></span>
  </button>
  <div class="wb-nav-group-items">
    <a class="wb-nav-group-item is-active" href="#">Profile</a>
    <a class="wb-nav-group-item" href="#">Security</a>
  </div>
</div>

<nav class="wb-menu">
  <a class="wb-menu-item is-active" href="#">Overview</a>
  <a class="wb-menu-item" href="#">API keys</a>
  <hr class="wb-menu-divider">
  <button class="wb-menu-item wb-menu-item-danger">Delete</button>
</nav>
```

Opt in to native disclosure with `details.wb-nav-group` and a first-child
`summary.wb-nav-group-toggle`. Keep the item wrapper and links.

```html
<details class="wb-nav-group" data-wb-nav-group open>
  <summary class="wb-nav-group-toggle">
    <span class="wb-nav-group-label">Settings</span>
    <span class="wb-nav-group-arrow" aria-hidden="true"></span>
  </summary>
  <div class="wb-nav-group-items">
    <a class="wb-nav-group-item" href="/profile">Profile</a>
    <a class="wb-nav-group-item" href="/security">Security</a>
  </div>
</details>
```

- Use `open` for native state, including the initial state without JavaScript.
  The summary supplies its own accessibility semantics.
- With WebBlocks loaded, `data-wb-nav-group-open` and an active child still
  initialize a group as open. `WBNavGroup.open(group)`, `close(group)`,
  `toggle(group)`, and `init()` work with both markup forms.
- `data-wb-nav-group-accordion` works across sibling groups with either markup.
  For browser-only exclusivity among native groups, use a shared, group-unique
  `name` on their details elements.
- Native `wb:navgroup:open` and `wb:navgroup:close` follow the browser's
  asynchronous, coalesced `toggle` event. The legacy events remain synchronous.

### Progress Bar

For new task-completion indicators, use native `progress.wb-progress-bar`:

```html
<label for="upload-progress">Upload progress</label>
<progress id="upload-progress" class="wb-progress-bar" max="100" value="60">60%</progress>
<p>60% uploaded</p>

<!-- Omit value when the amount of completed work is unknown. -->
<progress class="wb-progress-bar wb-progress-bar-thick" aria-label="Preparing upload"></progress>
```

- `value` is completed work; `max` is the positive total (the browser defaults to
  `1`). Use `value="0"` for measured zero. Omit/remove `value` for indeterminate
  progress; `value=""` is not the indeterminate state. Do not add `min`.
- Supply a label with `label[for]`, `aria-labelledby`, or `aria-label`. Fallback
  text inside `progress` is not its accessible name. Keep localized value/status
  text visible outside the bar; the bar's native semantics expose its value.
- `wb-progress-bar-thin`, `wb-progress-bar-thick`, `wb-progress-bar-success`,
  `wb-progress-bar-danger`, and `wb-progress-bar-warning` work on native and legacy
  roots. Native indeterminate styling follows `:indeterminate`, not the legacy
  `wb-progress-bar-indeterminate` class. Reduced motion uses a stationary segment;
  forced colors restore the browser's native presentation.
- No WebBlocks JavaScript or synthetic fill is required. Hosts own task state,
  values and localized status text. To update a native bar, set `progress.value`
  / `progress.max`; remove the `value` attribute to return to indeterminate.
  Use `meter.wb-meter` for bounded measurements rather than task completion.

Existing div/fill markup remains supported with the same selectors, width
updates, colors, heights, and animation:

```html
<div class="wb-progress-bar" role="progressbar" aria-label="Upload progress"
     aria-valuemin="0" aria-valuemax="100" aria-valuenow="60">
  <div class="wb-progress-bar-fill" style="width:60%"></div>
</div>
```

This is additive support: no runtime converts markup or redirects an existing
`.wb-progress-bar-fill` width update. Native-only CSS is scoped to
`progress.wb-progress-bar` and its browser pseudo-elements; the legacy div rules
are unchanged. A host choosing native markup updates `value` instead of a child
fill's width, and lets the browser expose the native progress semantics.

See [script-free examples](../../docs/progress.html) and
[legacy/native browser checks](tests/progress.html).

### Loading, Skeleton, Divider

```html
<span class="wb-spinner" aria-hidden="true"></span>
<span class="wb-spinner wb-spinner-sm" aria-hidden="true"></span>
<span class="wb-spinner-pulse" aria-hidden="true"><span></span><span></span><span></span></span>
<div class="wb-progress-bar"><div class="wb-progress-bar-fill" style="width:60%"></div></div>

<div class="wb-skeleton" style="height:1rem;width:60%"></div>
<div class="wb-skeleton wb-skeleton-circle" style="width:40px;height:40px"></div>

<hr class="wb-divider">
<div class="wb-divider-label">Or continue with</div>
<span class="wb-divider-v" aria-hidden="true"></span>
```

---

## Layout Primitives

### Containers, Sections, Flow Helpers

```html
<section class="wb-section">
  <div class="wb-container wb-container-lg">
    <div class="wb-stack wb-stack-4">
      <div class="wb-split">
        <div>Left</div>
        <div>Right</div>
      </div>
      <div class="wb-cluster wb-cluster-between">
        <span>Item A</span>
        <span>Item B</span>
      </div>
    </div>
  </div>
</section>
```

Shipped primitives:

- containers: `wb-container`, `wb-container-sm`, `wb-container-md`, `wb-container-lg`, `wb-container-xl`, `wb-container-full`
- sections: `wb-section`, `wb-section-sm`, `wb-section-lg`
- stack: `wb-stack`, `wb-stack-1`, `wb-stack-2`, `wb-stack-3`, `wb-stack-4`, `wb-stack-6`, `wb-stack-8`
- cluster: `wb-cluster`, `wb-cluster-2`, `wb-cluster-4`, `wb-cluster-6`, `wb-cluster-end`, `wb-cluster-center`, `wb-cluster-between`
- split: `wb-split`
- grid primitives: `wb-grid`, `wb-grid-2`, `wb-grid-3`, `wb-grid-4`, `wb-grid-auto`, `wb-grid-auto-sm`, `wb-grid-auto-lg`

#### Stack spacing and compatibility

Use `wb-stack` with an optional `wb-stack-1/2/3/4/6/8` size. The base is a
column flex container with a default `--wb-s4` gap. Only in-flow rendered items
participate: hidden inputs, `[hidden]`, and `display: none` panels create no
leading, trailing, or intermediate spacing. `visibility: hidden` still reserves
its normal layout space. Nested stacks reset to their own default size.

An explicit `wb-gap-*` utility (including `wb-gap-0`) or a component's own gap
takes precedence over the stack default and size. Do not add sibling margins
to reproduce the same spacing. Previously, `wb-stack wb-gap-*` accidentally
combined the utility gap with a default sibling margin; it now uses one gap.
Authored child margins remain intact and add to that gap. Replace an intentional
larger interval with nested stacks rather than relying on margin replacement.

The existing size-only form, such as `wb-card-body wb-stack-4`, keeps its block
flow and margin spacing for compatibility. It does not become a flex container.
Use the base `wb-stack` in new markup; migrate size-only roots deliberately when
their children and component layout have been reviewed.

Open `tests/stack.html` through a local server in an existing browser session to
run the dependency-free layout regression fixture against the built stylesheet.
The fixture reports individual checks and a terminal pass/fail summary; it does
not launch a browser.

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

```html
<div class="wb-dashboard-shell wb-dashboard-shell--header">
  <header class="wb-dashboard-header wb-dashboard-header--split">
    <a class="wb-navbar-brand wb-dashboard-header-brand" href="/panel" aria-label="Northstar Studio">
      <!-- Project-owned inline SVG mark, then the visible product name. -->
      <span class="wb-truncate">Northstar Studio</span>
    </a>
    <div class="wb-navbar wb-navbar-stacked wb-dashboard-header-navbar">
      <div class="wb-navbar-row">
        <div class="wb-navbar-start">
          <button class="wb-navbar-toggle" type="button"
                  data-wb-toggle="sidebar" data-wb-target="#app-sidebar"
                  data-wb-sidebar-desktop-toggle aria-controls="app-sidebar"
                  aria-expanded="false" aria-label="Show sidebar"
                  data-wb-sidebar-label-expanded="Hide sidebar"
                  data-wb-sidebar-label-collapsed="Show sidebar"
                  data-wb-tooltip="Show sidebar">
            <i class="wb-icon wb-icon-panel-left wb-icon-lg" aria-hidden="true"></i>
          </button>
          <!-- Existing breadcrumb / page context. -->
        </div>
        <div class="wb-navbar-end"><!-- Localized account/theme controls. --></div>
      </div>
      <!-- Optional site sub-navigation stays inside this navbar. -->
    </div>
  </header>
  <div class="wb-sidebar-backdrop" data-wb-sidebar-backdrop></div>
  <aside class="wb-sidebar" id="app-sidebar"
         data-wb-sidebar-desktop="collapsible"
         data-wb-sidebar-storage="northstar.panel.sidebar">
    <nav class="wb-sidebar-nav" aria-label="Navigation"><!-- Links. --></nav>
    <div class="wb-sidebar-footer"><!-- Product version. --></div>
  </aside>
  <div class="wb-dashboard-body"><main class="wb-dashboard-main">…</main></div>
</div>
```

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

```html
<div class="wb-dashboard-shell wb-dashboard-shell--header">
  <header class="wb-navbar wb-navbar-stacked wb-dashboard-header">
    <div class="wb-navbar-row">
      <div class="wb-navbar-start">
        <button class="wb-navbar-toggle" type="button"
                data-wb-toggle="sidebar" data-wb-target="#app-sidebar"
                data-wb-sidebar-desktop-toggle aria-controls="app-sidebar"
                aria-expanded="false" aria-label="Show sidebar"
                data-wb-sidebar-label-expanded="Hide sidebar"
                data-wb-sidebar-label-collapsed="Show sidebar"
                data-wb-tooltip="Show sidebar">
          <i class="wb-icon wb-icon-panel-left wb-icon-lg" aria-hidden="true"></i>
        </button>
        <a class="wb-navbar-brand" href="/panel" aria-label="Northstar Studio">
          <!-- Project-owned inline SVG mark, followed by a visible name. -->
          <span class="wb-truncate">Northstar Studio</span>
        </a>
      </div>
      <div class="wb-navbar-end"><!-- Localized account/theme controls --></div>
    </div>
  </header>
  <div class="wb-sidebar-backdrop" data-wb-sidebar-backdrop></div>
  <aside class="wb-sidebar" id="app-sidebar"
         data-wb-sidebar-desktop="collapsible"
         data-wb-sidebar-storage="northstar.panel.sidebar">
    <nav class="wb-sidebar-nav" aria-label="Navigation"><!-- Links --></nav>
    <div class="wb-sidebar-footer"><!-- Product version --></div>
  </aside>
  <div class="wb-dashboard-body"><main class="wb-dashboard-main">…</main></div>
</div>
```

Run `tests/dashboard-header.html` through a local server in an existing browser
session. It checks source/dist layouts and preserves the legacy sidebar suite
in `tests/sidebar.html`; neither fixture launches a browser.

### Navbar

```html
<header class="wb-navbar">
  <a href="#" class="wb-navbar-brand">WebBlocks</a>
  <div class="wb-navbar-spacer"></div>
  <nav class="wb-navbar-links">
    <a href="#" class="wb-navbar-link is-active">Dashboard</a>
    <a href="#" class="wb-navbar-link">Settings</a>
  </nav>
  <div class="wb-navbar-end">
    <button class="wb-navbar-toggle" data-wb-toggle="sidebar" data-wb-target="#app-sidebar" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>
```

Variants and helpers:

- `wb-navbar--static`
- `wb-navbar-glass`
- `wb-navbar-filled`
- `wb-navbar-links`, `wb-navbar-nav`, `wb-navbar-nav-item`, `wb-navbar-end`
- `wb-navbar-identity`, `wb-navbar-context`, `wb-navbar-brand-note`
- `wb-topbar-identity`, `wb-topbar-product`, `wb-topbar-context`, `wb-topbar-actions`, `wb-topbar-action`, `wb-topbar-user`

On mobile, render `wb-navbar-drawer` directly after its owning `wb-navbar`. An
open drawer attached to the default sticky navbar or a `wb-fixed` navbar stays
below the navbar and scrolls internally if needed. With `wb-navbar--static`, the
drawer remains in normal document flow.

Topbar identity hierarchy:

- product name is always primary
- context, role, admin, teacher, workspace, or environment labels are secondary
- use product-first order, then context second; avoid ambiguous patterns like `Teacher / QuizTem`
- preferred pattern is `QuizTem` as product, with `Teacher Workspace` or `Admin Panel` as the secondary label

Topbar language, guest auth entry, and user menus are additive compositions over existing primitives. Dropdown variants require no additional JavaScript beyond `data-wb-toggle="dropdown"`; `wb-auth-entry` is a direct link and needs no JavaScript.

Theme preset/accent switcher — the palette icon plus the canonical menu chevron:

```html
<div class="wb-theme-switcher wb-dropdown wb-dropdown-end">
  <button class="wb-btn wb-btn-ghost wb-theme-switcher-trigger"
          type="button"
          data-wb-toggle="dropdown"
          data-wb-target="#theme-menu"
          aria-label="Theme settings"
          aria-expanded="false">
    <i class="wb-icon wb-icon-palette wb-theme-switcher-icon" aria-hidden="true"></i>
    <i class="wb-icon wb-icon-chevron-down wb-theme-switcher-chevron" aria-hidden="true"></i>
  </button>
  <div class="wb-dropdown-menu" id="theme-menu">
    <!-- Host-provided, localized preset and accent choices. -->
  </div>
</div>
```

Keep both trigger icons. WebBlocks UI owns their spacing and affordance; the host owns the localized label, target id, and menu choices.

Language switcher with the recommended code trigger — the visible code plus the chevron:

```html
<div class="wb-language-switcher wb-language-switcher--code wb-dropdown wb-dropdown-end">
  <button class="wb-btn wb-btn-ghost wb-language-switcher-trigger"
          type="button"
          data-wb-toggle="dropdown"
          data-wb-target="#language-menu"
          aria-label="Current language: English. Choose language"
          aria-expanded="false">
    <i class="wb-icon wb-icon-languages wb-language-switcher-icon" aria-hidden="true"></i>
    <span class="wb-language-switcher-code" lang="en" aria-hidden="true">EN</span>
    <i class="wb-icon wb-icon-chevron-down wb-language-switcher-chevron" aria-hidden="true"></i>
  </button>
  <div class="wb-dropdown-menu" id="language-menu">
    <a class="wb-dropdown-item is-active" href="/" hreflang="en" lang="en" aria-current="page"><span class="wb-language-switcher-item-code">EN</span>English</a>
    <a class="wb-dropdown-item" href="/de" hreflang="de" lang="de"><span class="wb-language-switcher-item-code">DE</span>Deutsch</a>
    <a class="wb-dropdown-item" href="/tr" hreflang="tr" lang="tr"><span class="wb-language-switcher-item-code">TR</span>Türkçe</a>
  </div>
</div>
```

Keep the full trigger markup — icon, code, and chevron — in every variant; the variant class decides what stays visible. `wb-language-switcher--icon` is the icon-only trigger for very tight bars and is the one variant that drops the chevron; `wb-language-switcher--icon-code` shows icon, code, and chevron together.

The menu is identical in all three variants: each item is a `wb-language-switcher-item-code` code span followed by the language's own name (`Deutsch`, not `German`). Do not ship code-only or name-only items. The host must provide the visible code and accessible current-language name; CSS intentionally does not transform casing.

Guest login entry with the recommended icon-label variant:

```html
<a class="wb-auth-entry wb-auth-entry--icon-label" href="/login">
  <i class="wb-icon wb-icon-log-in wb-auth-entry-icon" aria-hidden="true"></i>
  <span class="wb-auth-entry-label">Log in</span>
</a>
```

Use `wb-auth-entry--icon`, `wb-auth-entry--label`, or `wb-auth-entry--icon-label`. The host owns authentication state, the login URL, and the localized label. `wb-auth-entry` is a topbar entry control; it does not replace the existing `wb-auth-shell`, `wb-auth-card`, or auth form contracts used on login pages.

Responsive user menu:

```html
<div class="wb-user-menu wb-user-menu--full wb-user-menu--responsive wb-dropdown wb-dropdown-end">
  <button class="wb-topbar-user wb-user-menu-trigger"
          type="button"
          data-wb-toggle="dropdown"
          data-wb-target="#user-menu"
          aria-label="Open user menu"
          aria-expanded="false">
    <span class="wb-avatar wb-avatar-sm" aria-hidden="true">OS</span>
    <span class="wb-user-menu-copy">
      <span class="wb-user-menu-name">Osman</span>
      <span class="wb-user-menu-context">Administrator</span>
    </span>
    <i class="wb-icon wb-icon-chevron-down wb-user-menu-chevron" aria-hidden="true"></i>
  </button>
  <div class="wb-dropdown-menu" id="user-menu">
    <a class="wb-dropdown-item" href="/profile"><i class="wb-icon wb-icon-user" aria-hidden="true"></i>Profile</a>
    <a class="wb-dropdown-item" href="/settings"><i class="wb-icon wb-icon-settings" aria-hidden="true"></i>Settings</a>
    <hr class="wb-dropdown-divider">
    <form class="wb-user-menu-form" method="POST" action="/logout">
      <!-- Host framework renders its CSRF token here. -->
      <button class="wb-dropdown-item wb-dropdown-item-danger" type="submit"><i class="wb-icon wb-icon-log-out" aria-hidden="true"></i>Log out</button>
    </form>
  </div>
</div>
```

`wb-user-menu--compact` hides the context line. `wb-user-menu--avatar` keeps only the avatar trigger. Render `wb-auth-entry` for guests and `wb-user-menu` for authenticated users; do not render both as the same auth state. WebBlocks UI does not own authentication, permissions, user data, URLs, or logout handling.

Stacked navbar:

```html
<header class="wb-navbar wb-navbar-stacked">
  <div class="wb-navbar-row">
    <div class="wb-navbar-start">
      <a href="#" class="wb-navbar-brand">WebBlocks</a>
    </div>
    <div class="wb-navbar-end">
      <a href="#" class="wb-navbar-link">Account</a>
    </div>
  </div>
  <div class="wb-navbar-row wb-navbar-sub">
    <a href="#" class="wb-navbar-link is-active">Overview</a>
    <a href="#" class="wb-navbar-link">API</a>
  </div>
</header>
```

### Sidebar and Dashboard Shell

```html
<div class="wb-sidebar-backdrop" data-wb-sidebar-backdrop></div>

<div class="wb-dashboard-shell">
  <aside class="wb-sidebar" id="app-sidebar">
    <a href="#" class="wb-sidebar-brand">WebBlocks</a>
    <nav class="wb-sidebar-nav">
      <a href="#" class="wb-sidebar-link is-active">Dashboard</a>
      <a href="#" class="wb-sidebar-link">Billing</a>
    </nav>
  </aside>

  <div class="wb-dashboard-body">
    <header class="wb-navbar">...</header>
    <main class="wb-dashboard-main">
      <div class="wb-page-header">
        <div class="wb-page-header-main">
          <nav class="wb-page-breadcrumb wb-breadcrumb" aria-label="Breadcrumb">
            <ol class="wb-breadcrumb-list">
              <li class="wb-breadcrumb-item"><a class="wb-breadcrumb-link" href="#">Dashboard</a></li>
              <li class="wb-breadcrumb-item"><span class="wb-breadcrumb-current" aria-current="page">Overview</span></li>
            </ol>
          </nav>
          <div>
            <h1 class="wb-page-header-title">Overview</h1>
            <p class="wb-page-subtitle">Current account health</p>
          </div>
        </div>
        <div class="wb-page-actions">
          <button class="wb-btn wb-btn-primary">Create</button>
        </div>
      </div>
      <div class="wb-stat-row">...</div>
    </main>
  </div>
</div>
```

Important:

- canonical shell is `wb-dashboard-shell`, `wb-dashboard-body`, `wb-dashboard-main`
- legacy aliases still ship: `wb-shell`, `wb-shell-main`, `wb-shell-body`
- do not mix V1 and V2 shell structures in the same layout
- `wb-sidebar-brand` is the clearer canonical name; `wb-sidebar-header` is the older alias
- canonical page-header stack is: breadcrumb optional, `wb-page-header-title` required, `wb-page-subtitle` optional, actions optional
- breadcrumb belongs above the title inside `wb-page-header-main`, not as a competing heading

### Desktop sidebar visibility

Desktop sidebar hiding is opt-in. Add `data-wb-sidebar-desktop="collapsible"`
to the `wb-sidebar`, and use `wb-navbar-toggle` with `data-wb-sidebar-desktop-toggle` on an external
sidebar toggle in `wb-dashboard-body`. Keep `data-wb-toggle="sidebar"`, the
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


```html
<div class="wb-dashboard-shell">
  <div class="wb-sidebar-backdrop" data-wb-sidebar-backdrop></div>
  <aside class="wb-sidebar" id="app-sidebar"
         data-wb-sidebar-desktop="collapsible" data-wb-sidebar-storage="my-app.admin.sidebar">
    <!-- Existing sidebar brand, mobile close button, navigation and footer. -->
  </aside>
  <div class="wb-dashboard-body">
    <header class="wb-navbar">
      <button class="wb-navbar-toggle" data-wb-sidebar-desktop-toggle
              data-wb-sidebar-label-expanded="Hide sidebar" data-wb-sidebar-label-collapsed="Show sidebar" type="button"
              data-wb-toggle="sidebar" data-wb-target="#app-sidebar"
              aria-controls="app-sidebar" aria-expanded="false" aria-label="Show sidebar">
        <i class="wb-icon wb-icon-panel-left wb-icon-lg" data-wb-sidebar-icon="panel" aria-hidden="true"></i>
      </button>
    </header>
    <main class="wb-dashboard-main">...</main>
  </div>
</div>
```

### Auth Shell

```html
<div class="wb-auth-shell">
  <div class="wb-auth-card">
    <div class="wb-auth-header">
      <h1 class="wb-auth-header-title">
        <svg class="wb-auth-brand-mark wb-auth-brand-mark-sm product-brand-mark" viewBox="0 0 64 64" aria-hidden="true">
          <path fill="currentColor" d="M32 6 56 18v28L32 58 8 46V18l24-12Zm0 10L18 23v17l14 7 14-7V23l-14-7Z" />
        </svg>
        <span>Sign in</span>
      </h1>
      <p class="wb-auth-header-subtitle">Welcome back</p>
    </div>
    <div class="wb-auth-body">...</div>
    <div class="wb-auth-footer">Need an account?</div>
  </div>
</div>
```

Canonical auth shell:

- use `wb-auth-shell` and `wb-auth-card`
- keep the explicit `wb-auth-header`, `wb-auth-body`, and `wb-auth-footer` anatomy so auth cards read as real three-region cards
- header and footer should integrate into one calm card shell while the body remains the primary work zone
- build all auth form controls with the standard field system, not auth-specific field wrappers
- there is no alternate legacy shell class to prefer over `wb-auth-shell`
- `wb-auth-header-title` can contain an inline SVG brand mark plus text; it owns centered flex alignment so the mark and heading sit on the same optical axis
- use `wb-auth-brand` as a generic brand slot and `wb-auth-brand-mark` for brand mark sizing inside auth headers or panels

Auth brand marks:

- ecosystem products should render auth/sidebar product marks with a project-owned inline SVG component or partial whose visible mark uses `currentColor`
- normal/admin surfaces use `color: var(--wb-accent)` or product-approved `var(--wb-text)` when contrast requires it
- accent panels use `color: var(--wb-accent-on)`
- do not add `width` or `height` attributes to brand mark SVG markup
- do not use duplicated light/dark `img` assets when inline SVG with `currentColor` can solve the color problem
- favicons and browser-tab icons are separate browser assets; page CSS does not affect them
- see `docs/admin-product-brand.md` for the WebBlocks ecosystem admin/auth/sidebar brand standard

Split variant:

- `wb-auth-shell wb-auth-split`
- `wb-auth-panel`
- `wb-auth-form-area`
- if the split panel includes a logo, place the inline SVG product mark in `wb-auth-brand` and set the surrounding brand color to `var(--wb-accent-on)`:

```html
<div class="wb-auth-panel">
  <div class="wb-auth-brand product-brand-on-accent">
    <svg class="wb-auth-brand-mark product-brand-mark" viewBox="0 0 64 64" role="img" aria-label="Product">
      <path fill="currentColor" d="..." />
    </svg>
  </div>
  <h1 class="wb-auth-panel-title">Sign in to your workspace</h1>
  <p class="wb-auth-panel-text">Continue with your organization account.</p>
</div>
```

### Settings Shell

```html
<div class="wb-settings-shell">
  <nav class="wb-section-nav wb-settings-nav" aria-label="Settings sections">
    <div class="wb-section-nav-title">Account</div>
    <ul class="wb-section-nav-list">
      <li class="wb-section-nav-item">
        <a class="wb-section-nav-link is-active" href="#profile" aria-current="page">Profile</a>
      </li>
    </ul>
  </nav>
  <div class="wb-settings-body">
    <div class="wb-settings-header">
      <h1 class="wb-settings-title">Profile</h1>
      <p class="wb-settings-desc">Manage your personal information.</p>
    </div>
    <section class="wb-settings-section">
      <div class="wb-settings-section-body">...</div>
    </section>
  </div>
</div>
```

Canonical settings shell:

- use `wb-settings-shell`, `wb-settings-nav`, `wb-settings-body`, `wb-settings-section`
- use `wb-section-nav` inside the settings rail instead of a separate settings-only inner-nav contract
- keep settings content inside `wb-settings-section` blocks instead of inventing page-specific card wrappers

### Section Nav

`wb-section-nav` is the canonical reusable pattern for section-level navigation inside a page or shell.

Use it for:

- settings side navigation
- docs subsection navigation
- getting started step/section navigation
- similar in-page section switching contexts

Do not use it for:

- global site nav
- primary app sidebar replacement
- breadcrumbs
- unrelated top-level tab systems

Canonical markup:

```html
<nav class="wb-section-nav" aria-label="Settings sections">
  <div class="wb-section-nav-title">Settings</div>
  <ul class="wb-section-nav-list">
    <li class="wb-section-nav-item">
      <a class="wb-section-nav-link is-active" href="#profile" aria-current="page">Profile</a>
    </li>
    <li class="wb-section-nav-item">
      <a class="wb-section-nav-link" href="#security">Security</a>
    </li>
    <li class="wb-section-nav-item">
      <a class="wb-section-nav-link" href="#billing">Billing</a>
    </li>
  </ul>
</nav>
```

Subparts:

- `wb-section-nav` = wrapper
- `wb-section-nav-title` = quiet label for the local nav group
- `wb-section-nav-list` = vertical list container
- `wb-section-nav-item` = semantic list item / stable hook
- `wb-section-nav-link` = row-level interactive target

Active state:

- use `is-active` on the current link
- pair it with `aria-current="page"` when the current route is truly known in static markup
- for in-page anchor navigation, let runtime apply `is-active` and `aria-current="location"` based on the current hash or reading position instead of hardcoding a fake current item

Semantic rule:

- use `nav` with a real `aria-label`
- use `ul/li` when the content is a link list

Contract rule:

- the pattern is class-driven by design so layout, spacing, and interaction do not depend on descendant element selectors or a specific heading/list shape

### Content Shell and Editorial Surfaces

```html
<article class="wb-content-shell wb-content-shell-narrow">
  <header class="wb-content-header">
    <nav class="wb-content-breadcrumb">...</nav>
    <h1 class="wb-content-title">Integration Guide</h1>
    <p class="wb-content-subtitle">Implementation-accurate patterns.</p>
  </header>
  <div class="wb-content-body">...</div>
</article>

<section class="wb-page-intro">
  <div class="wb-container wb-page-intro-grid">
    <div class="wb-page-intro-copy">
      <div class="wb-page-eyebrow">Overview</div>
      <h1 class="wb-page-intro-title">Visible structure, quiet defaults.</h1>
      <p class="wb-page-lead">Use for docs and marketing intros.</p>
    </div>
    <aside class="wb-page-intro-aside">...</aside>
  </div>
</section>
```

Also shipped for editorial/marketing surfaces:

- `wb-section-heading`
- `wb-link-list`
- `wb-inline-list`
- `wb-marker-list`
- `wb-promo`
- `wb-hero`, `wb-hero-content`, `wb-hero-title`, `wb-hero-text`, `wb-hero-actions`
- `wb-content-columns`, `wb-content-stack`, `wb-footer-grid`, `wb-footer-list`, `wb-footer-link`
- `wb-page-intro-title` for intro/masthead headings; do not reuse page-header title markup here

---

## Overlay Runtime Infrastructure

This package also ships shared internal overlay infrastructure for anchored floating UI and top-layer surfaces such as dropdowns, popovers, tooltips, toasts, and modals.

Canonical rule:

- `wb-overlay-root` = shared internal top-layer infrastructure root
- public `wb-modal` = the single structured top-layer primitive on the shared dialog layer
- internal overlay infrastructure = shared root/layer runtime used by anchored or portaled floating UI

Anchored overlay notes:

- authored markup for dropdowns and popovers stays inline with the trigger
- in JS mode the active floating node is rendered under the shared `#wb-overlay-root` layer to avoid clipping
- `WBDropdown`, `WBPopover`, and `WBTooltip` are consumers of the same internal layer utilities
- `WBModal` consumes the shared dialog/top-layer runtime instead of shipping a separate overlay engine
- do not build separate per-component positioning engines or ad hoc z-index ladders
- stack-aware behavior should keep backdrop order, pointer ownership, Escape handling, focus return, and body scroll locking deterministic when overlays open on top of overlays
- runtime-mounted overlay nodes may receive internal state attributes such as `data-wb-overlay-runtime`, `data-wb-overlay-layer`, `data-wb-overlay-interactive`, and internal backdrop ownership markers; these are maintainer infrastructure, not public authoring hooks

Internal layer classes such as `wb-overlay-root`, `wb-overlay-layer`, and `wb-overlay-layer--anchored` are runtime infrastructure, not the primary public authoring contract for page-level dialogs.

---

## Screen Composition Examples

These are canonical starting structures. Extend them with shipped primitives and shells before adding custom wrappers.

### Auth Screen

```html
<div class="wb-auth-shell">
  <div class="wb-auth-card">
    <div class="wb-auth-header">
      <h1 class="wb-auth-header-title">
        <svg class="wb-auth-brand-mark wb-auth-brand-mark-sm product-brand-mark" viewBox="0 0 64 64" aria-hidden="true">
          <path fill="currentColor" d="M32 6 56 18v28L32 58 8 46V18l24-12Zm0 10L18 23v17l14 7 14-7V23l-14-7Z" />
        </svg>
        <span>Sign in</span>
      </h1>
      <p class="wb-auth-header-subtitle">Access your dashboard</p>
    </div>
    <div class="wb-auth-body">
      <div class="wb-stack wb-stack-4">
        <div class="wb-field">
          <label class="wb-label" for="login-email">Email</label>
          <input class="wb-input" id="login-email" type="email" placeholder="you@example.com">
        </div>
        <div class="wb-field">
          <label class="wb-label" for="login-password">Password</label>
          <div class="wb-input-group">
            <input class="wb-input wb-input-error" id="login-password" type="password" autocomplete="current-password">
            <button class="wb-btn wb-btn-secondary wb-input-addon-btn wb-btn-icon"
                    type="button"
                    data-wb-password-toggle
                    data-wb-target="#login-password"
                    aria-label="Show password"
                    aria-pressed="false">
              <i class="wb-icon wb-icon-eye" aria-hidden="true"></i>
            </button>
          </div>
          <div class="wb-field-meta">
            <div class="wb-field-error">Required</div>
          </div>
        </div>
        <button class="wb-btn wb-btn-primary">Sign in</button>
      </div>
    </div>
    <div class="wb-auth-footer">Use the footer for secondary help, alternate routes, or quiet auth context.</div>
  </div>
</div>
```

### Dashboard Page

```html
<div class="wb-sidebar-backdrop" data-wb-sidebar-backdrop></div>

<div class="wb-dashboard-shell">
  <aside class="wb-sidebar" id="app-sidebar">
    <a href="#" class="wb-sidebar-brand">WebBlocks</a>
    <nav class="wb-sidebar-nav">
      <a class="wb-sidebar-link is-active" href="#">Overview</a>
      <a class="wb-sidebar-link" href="#">Billing</a>
    </nav>
  </aside>

  <div class="wb-dashboard-body">
    <header class="wb-navbar">
      <div class="wb-navbar-identity">
        <a href="#" class="wb-navbar-brand">QuizTem</a>
        <span class="wb-navbar-context">Admin Panel</span>
      </div>
    </header>
    <main class="wb-dashboard-main">
      <div class="wb-page-header">
        <div class="wb-page-header-main">
          <nav class="wb-page-breadcrumb wb-breadcrumb" aria-label="Breadcrumb">
            <ol class="wb-breadcrumb-list">
              <li class="wb-breadcrumb-item"><a class="wb-breadcrumb-link" href="#">Workspace</a></li>
              <li class="wb-breadcrumb-item"><span class="wb-breadcrumb-current" aria-current="page">Overview</span></li>
            </ol>
          </nav>
          <div>
            <h1 class="wb-page-header-title">Overview</h1>
            <p class="wb-page-subtitle">Current account status</p>
          </div>
        </div>
      </div>
      <section class="wb-card wb-card-flat">
        <div class="wb-card-header">
          <h2 class="wb-card-title">Recent activity</h2>
        </div>
        <div class="wb-card-body">...</div>
      </section>
    </main>
  </div>
</div>
```

### Settings Page

```html
<div class="wb-settings-shell">
  <nav class="wb-section-nav wb-settings-nav" aria-label="Account sections">
    <div class="wb-section-nav-title">Account</div>
    <ul class="wb-section-nav-list">
      <li class="wb-section-nav-item">
        <a class="wb-section-nav-link is-active" href="#profile" aria-current="page">Profile</a>
      </li>
      <li class="wb-section-nav-item">
        <a class="wb-section-nav-link" href="#security">Security</a>
      </li>
    </ul>
  </nav>

  <div class="wb-settings-body">
    <div class="wb-settings-header">
      <nav class="wb-page-breadcrumb wb-breadcrumb" aria-label="Breadcrumb">
        <ol class="wb-breadcrumb-list">
          <li class="wb-breadcrumb-item"><a class="wb-breadcrumb-link" href="#">Account</a></li>
          <li class="wb-breadcrumb-item"><span class="wb-breadcrumb-current" aria-current="page">Profile</span></li>
        </ol>
      </nav>
      <h1 class="wb-settings-title">Profile</h1>
      <p class="wb-settings-desc">Manage your public details.</p>
    </div>

    <section class="wb-settings-section">
      <div class="wb-settings-section-header">
        <div>
          <h2 class="wb-settings-section-title">Public profile</h2>
        </div>
      </div>
      <div class="wb-settings-section-body">...</div>
    </section>
  </div>
</div>
```

---

## Grid and Utility System

### 12-column grid

```html
<div class="wb-row wb-row-gap-6 wb-row-middle">
  <div class="wb-col-12 wb-col-md-8">Main</div>
  <div class="wb-col-12 wb-col-md-4">Sidebar</div>
</div>
```

Supported grid column classes:

- base: `wb-col-1` through `wb-col-12`, `wb-col`
- breakpoints: `wb-col-sm-*`, `wb-col-md-*`, `wb-col-lg-*`, `wb-col-xl-*`
- offsets: `wb-col-offset-1`, `wb-col-offset-2`, `wb-col-offset-3`, `wb-col-offset-4`, `wb-col-offset-6`
- row helpers: `wb-row-center`, `wb-row-end`, `wb-row-stretch`, `wb-row-top`, `wb-row-middle`, `wb-row-bottom`

### Utility classes

Display:

- `wb-hidden`, `wb-block`, `wb-inline`, `wb-inline-block`, `wb-flex`, `wb-inline-flex`, `wb-grid-display`

Flex and gap:

- `wb-flex-col`, `wb-flex-row`, `wb-flex-wrap`, `wb-flex-nowrap`, `wb-flex-1`, `wb-flex-shrink-0`
- `wb-items-start`, `wb-items-center`, `wb-items-end`
- `wb-justify-start`, `wb-justify-center`, `wb-justify-end`, `wb-justify-between`
- `wb-gap-1`, `wb-gap-2`, `wb-gap-3`, `wb-gap-4`, `wb-gap-6`, `wb-gap-8`

Spacing:

- margin: `wb-m-0`, `wb-mt-*`, `wb-mb-*`, `wb-ms-auto`, `wb-me-auto`, `wb-mx-auto`
- padding: `wb-p-0`, `wb-p-2`, `wb-p-3`, `wb-p-4`, `wb-p-6`, `wb-px-4`, `wb-px-6`, `wb-py-2`, `wb-py-4`, `wb-py-6`

Typography:

- sizes: `wb-text-xs`, `wb-text-sm`, `wb-text-base`, `wb-text-lg`, `wb-text-xl`, `wb-text-2xl`, `wb-text-3xl`, `wb-text-4xl`
- weight: `wb-font-normal`, `wb-font-medium`, `wb-font-semibold`, `wb-font-bold`, `wb-mono`
- align: `wb-text-start`, `wb-text-center`, `wb-text-end` (`wb-text-left` and `wb-text-right` remain compatibility aliases)
- line-height: `wb-leading-tight`, `wb-leading-normal`, `wb-leading-loose`
- case-safe emphasis and spacing: `wb-lowercase`, `wb-tracking-tight`, `wb-tracking-normal`, `wb-tracking-wide`, `wb-tracking-wider`, `wb-tracking-widest`
- text flow: `wb-nowrap`, `wb-truncate`, `wb-no-decoration`

Color and surfaces:

- text: `wb-text-primary`, `wb-text-success`, `wb-text-warning`, `wb-text-danger`, `wb-text-muted`, `wb-text-default`
- background: `wb-bg-surface`, `wb-bg-surface-2`, `wb-bg-primary`, `wb-bg-success`, `wb-bg-danger`, `wb-bg-warning`

Borders, radius, shadow:

- `wb-border`, `wb-border-top`, `wb-border-bottom`, `wb-border-0`
- `wb-rounded`, `wb-rounded-sm`, `wb-rounded-lg`, `wb-rounded-xl`, `wb-rounded-full`
- `wb-shadow-sm`, `wb-shadow`, `wb-shadow-lg`, `wb-shadow-0`

Position, size, overflow:

- `wb-relative`, `wb-absolute`, `wb-fixed`, `wb-sticky`, `wb-inset-0`
- `wb-w-full`, `wb-w-auto`, `wb-h-full`, `wb-min-w-0`
- `wb-overflow-hidden`, `wb-overflow-auto`, `wb-overflow-scroll`, `wb-overflow-x-auto`, `wb-overflow-y-auto`

Other:

- `wb-cursor-pointer`, `wb-cursor-default`, `wb-cursor-not-allowed`
- `wb-opacity-50`, `wb-opacity-75`, `wb-opacity-100`
- `wb-sr-only`
- responsive visibility: `wb-hidden-sm`, `wb-hidden-md`, `wb-hidden-lg`, `wb-visible-mobile`, `wb-visible-desktop`

---

## Icons

For the approved 2026-11-26 product browser-title, favicon and semantic-icon
rules, see the [admin product brand standard](../../docs/admin-product-brand.md)
and [AI contract](../../ai/contract.md#semantic-interface-icons--approved-2026-11-26),
including their rollout boundaries and public-site/host/native/game exceptions.
These rules supplement older pinned contracts without adding icons or APIs.
Validate literal and dynamic names in the actual release's `dist/webblocks-icons.json`
and `dist/webblocks-icons.css`; fallback glyphs do not prove support. Preserve
sidebar-only 18 x 18 px sizing and one 18 px indent; other controls keep shipped
sizes. Releases and consumer updates require separate fresh operator approval.

Generated icon rules share one SVG payload between `-webkit-mask-image` and
`mask-image` through the internal `--wb-icon-mask` property. This does not change
the icon catalog, aliases, helper classes, CSS file paths, or consumer markup.
Keep using the named classes rather than setting this implementation property.
The canonical shell build formats the stored source icon CSS conservatively
without a new runtime or token/value minification step.

Open [icon browser checks](tests/icons.html) to compare every computed glyph
with the source SVGs. Repeat with `?reverse=1` and `?source=1` to cover stylesheet
order and the stored source CSS.

Canonical icon pattern:

```html
<i class="wb-icon wb-icon-home" aria-hidden="true"></i>
<i class="wb-icon wb-icon-settings wb-icon-lg wb-icon-accent" aria-hidden="true"></i>
```

Icon helpers:

- size: `wb-icon-xs`, `wb-icon-sm`, `wb-icon-lg`, `wb-icon-xl`, `wb-icon-2xl`
- stroke: `wb-icon-thin`, `wb-icon-medium`, `wb-icon-bold`
- color: `wb-icon-muted`, `wb-icon-accent`, `wb-icon-success`, `wb-icon-warning`, `wb-icon-danger`, `wb-icon-info`, `wb-icon-on`
- layout: `wb-icon-btn`, `wb-icon-card`, `wb-icon-solo`
- wrappers: `wb-icon-wrap`, `wb-icon-wrap-sm`, `wb-icon-wrap-lg`, `wb-icon-wrap-circle`, `wb-icon-wrap-success`, `wb-icon-wrap-warning`, `wb-icon-wrap-danger`, `wb-icon-wrap-info`, `wb-icon-wrap-muted`

Canonical action icon naming:

- `wb-icon-refresh` -> alias of `wb-icon-rotate-cw`
- `wb-icon-refresh-cw` -> alias of `wb-icon-rotate-cw`
- `wb-icon-rotate-cw` -> canonical refresh/rotate clockwise glyph
- `wb-icon-sync` -> alias of `wb-icon-repeat`
- `wb-icon-repeat` -> canonical sync/repeat glyph
- `wb-icon-rotate-ccw` -> separate real glyph
- `wb-icon-eye` -> canonical hidden-password toggle glyph
- `wb-icon-eye-off` -> canonical visible-password toggle glyph

Star variants:

- `wb-icon-star` is the outline star; `wb-icon-star-filled` is the solid star
  with the same geometry. Both use the standard size and color helpers.
- The filled variant is derived locally from Lucide's `Star` geometry and is
  preserved by the optional icon update tool; it is not a separate Lucide name.
- The read-only rating uses the same filled geometry internally. An icon alone
  does not supply fractional fill or replace the rating's accessible label.

Canonical vs alias rule:

- prefer `wb-icon-rotate-cw` and `wb-icon-repeat` when documenting the base glyphs
- use `wb-icon-refresh`, `wb-icon-refresh-cw`, and `wb-icon-sync` only when semantic readability is more helpful than the canonical glyph name

Semantic guidance:

- use `refresh-cw` for refreshing current data or checking for updates under the shared semantic dictionary (`refresh` remains a compatibility alias)
- use `sync` for reconciling with a remote source
- use `rotate-cw` or `rotate-ccw` for literal rotation/cycle actions
- use `wb-spinner` or `wb-spinner-pulse` for loading state instead of inventing a loader icon class

Important icon behavior:

- CSS mask classes are `wb-icon-*`
- if an `<i class="wb-icon wb-icon-missing">` class does not resolve to a generated rule, the fallback glyph is `help-circle`, not a blank box
- current icon source of truth is `src/css/icons/webblocks-icons.svg`, built into `webblocks-icons.css` by `scripts/build-icons.js`

---

## Rating

`wb-rating-stars` draws five SVG masks matching `wb-icon-star-filled`, with an
empty-color base and a clipped filled-color layer. Both layers keep their full
width so fractional values do not scale or shift the stars. The masks are included
in the main UI CSS: no icon stylesheet, added children or JavaScript is required.

```html
<span class="wb-rating-stars" style="--wb-rating-value: 86%"
      role="img" aria-label="Average 4.3 out of 5"></span>
```

Keep the existing empty span, `role="img"`, localized accessible numeric label
and percentage API when upgrading. Hosts calculate `(average / 5) * 100`; UI
visually clamps the percentage to 0–100% and fills from inline start (left in
LTR, right in RTL). Half and arbitrary fractional values remain supported.

`--wb-rating-size` is the size of one square SVG tile (default `1.5rem`); the row
is five tiles wide and one tile high, independent of the surrounding font.
`--wb-rating-color` controls the fill and `--wb-rating-empty` the unfilled stars.
All three existing custom properties remain supported. The default unfilled
color is `--wb-border`; unfilled stars remain solid silhouettes in that color.

`wb-rating-input` draws each native submit button with the same SVG mask. Keep
its existing `★` text as the no-CSS fallback, `type="submit"`, name/value,
localized `aria-label` and server-rendered `aria-pressed` state. No child icon,
icon stylesheet or JavaScript is required. Each idle button is one square tile
plus the existing 2 px horizontal padding on each side. Size and color properties
apply to both forms.

An enabled hover previews the pointed value, including values below the saved
selection; leaving restores the pressed state. Disabled controls do not preview.
Native Tab, Enter/Space activation and the focus outline remain available. When
optional shared action feedback sets `.is-busy`, its spinner and localized label
remain visible with intrinsic layout; cleanup restores the original SVG button.
Adjacent feedback retains the star. Do not remove the fallback text or add a
second submission handler.

Hosts own aggregation, storage, form routes, hidden fields/CSRF, localized labels
and per-visitor rules. The native submitter still sends its original integer
value. This release does not update consumer pins automatically.

See [live examples](../../docs/rating.html) and
[average checks](tests/rating.html) and
[native input checks](tests/rating-input.html).

---

## JS APIs

All modules are available on `window.*` after `webblocks-ui.js` loads.

```js
WBTheme.setMode('dark')
WBTheme.setPreset('modern')
WBTheme.setAccent('forest')
WBTheme.setRadius('soft')
WBTheme.setDensity('compact')
WBTheme.setShadow('soft')
WBTheme.setFont('editorial')
WBTheme.getAll()

WBModal.open(document.getElementById('my-modal'))
WBModal.close()

WBDrawer.open(document.getElementById('my-drawer'))
WBDrawer.close()

WBDropdown.open(document.getElementById('account-menu'))
WBDropdown.close(document.getElementById('account-menu'))
WBDropdown.closeAll()

WBTabs.activate(document.querySelector('.wb-tabs'), 'panel-settings')
WBTabs.activateById('panel-settings')

WBPasswordGenerator.generate(document.querySelector('[data-wb-password-generate]'))
WBPasswordGenerator.init(document.querySelector('#inserted-modal'))

WBClipboard.copy(document.querySelector('[data-wb-copy]'))
WBClipboard.sync(document)
WBClipboard.init(document.querySelector('#inserted-modal'))

WBAccordion.open(document.querySelector('.wb-accordion-trigger'))
WBAccordion.close(document.querySelector('.wb-accordion-trigger'))
WBAccordion.toggle(document.querySelector('.wb-accordion-trigger'))

WBSidebar.open(document.getElementById('app-sidebar'))
WBSidebar.close(document.getElementById('app-sidebar'))
WBSidebar.toggle(document.getElementById('app-sidebar'))

WBSlider.init(document.querySelector('[data-wb-slider]'))
WBSlider.next(document.querySelector('[data-wb-slider]'))
WBSlider.prev(document.querySelector('[data-wb-slider]'))
WBSlider.goTo(document.querySelector('[data-wb-slider]'), 0)

WBNavGroup.open(document.querySelector('[data-wb-nav-group]'))
WBNavGroup.close(document.querySelector('[data-wb-nav-group]'))
WBNavGroup.toggle(document.querySelector('[data-wb-nav-group]'))

WBCommandPalette.open(document.getElementById('site-cmd'))
WBCommandPalette.close()
WBCommandPalette.onSearch(function (query, callback) {
  callback('<ul class="wb-cmd-group"><li><a class="wb-cmd-item" href="/docs">Docs</a></li></ul>')
})

WBToast.show('Saved', { type: 'success', duration: 3000 })
WBToast.dismiss(document.querySelector('.wb-toast'))

WBPopover.open(document.querySelector('.wb-popover'))
WBPopover.close(document.querySelector('.wb-popover'))
WBPopover.closeAll()

WBTooltip.show(document.querySelector('[data-wb-tooltip]'))
WBTooltip.hide(document.querySelector('[data-wb-tooltip]'))
WBTooltip.hideAll()

WBDismiss.dismiss(document.querySelector('.wb-alert'))

WBAjaxToggle.handle(document.querySelector('[data-wb-ajax-toggle]'))

WBPasswordToggle.toggle(document.querySelector('[data-wb-password-toggle]'))
WBPasswordToggle.sync(document)

WBCollapse.open('advanced-fields')
WBCollapse.close('advanced-fields')
WBCollapse.toggle('advanced-fields')
```

Notes:

- `WBModal.open` and `WBDrawer.open` take element references, not id strings
- `WBDropdown.open` takes the menu element, not the trigger button
- `WBTabs.activate` takes `(containerEl, tabId)`
- `WBCollapse.open/close/toggle` take an element id string

---

## Data Attribute Behavior

Supported shipped behavior:

```html
<!-- theme -->
<button data-wb-mode-set="dark">Dark</button>
<button data-wb-mode-cycle>Cycle</button>
<button data-wb-preset-set="corporate">Corporate</button>
<button data-wb-accent-set="royal">Royal</button>
<button data-wb-radius-set="default">Default radius</button>
<button data-wb-density-set="comfortable">Comfortable</button>
<button data-wb-shadow-set="flat">Flat</button>
<button data-wb-font-set="system">System font</button>

<!-- modal / drawer / dropdown / command palette -->
<button data-wb-toggle="modal" data-wb-target="#my-modal">Open modal</button>
<button data-wb-dismiss="modal">Close modal</button>

<button data-wb-toggle="drawer" data-wb-target="#my-drawer">Open drawer</button>
<button data-wb-dismiss="drawer">Close drawer</button>

<button data-wb-toggle="dropdown">Open dropdown</button>
<button data-wb-dismiss="dropdown">Close dropdown item</button>

<button data-wb-toggle="cmd" data-wb-target="#site-cmd">Open command palette</button>

<!-- sidebar -->
<button data-wb-toggle="sidebar" data-wb-target="#app-sidebar" aria-expanded="false">Menu</button>
<div data-wb-sidebar-backdrop></div>

<!-- tabs / accordion / collapse -->
<button data-wb-tab="panel-billing">Billing</button>

<div class="wb-tabs" data-wb-tabs data-wb-tabs-field="[data-tab-field]">
  <!-- ...tab buttons and panels... -->
  <input type="hidden" name="_active_tab" value="panel-billing" data-tab-field>
</div>

<div data-wb-accordion data-wb-accordion-single="true">...</div>
<button data-wb-accordion-trigger aria-controls="acc-one">Toggle</button>

<button data-wb-collapse="advanced-fields" aria-expanded="false">Toggle collapse</button>

<!-- password visibility -->
<div class="wb-input-group">
  <input class="wb-input" id="account-password-field" type="password">
  <button class="wb-btn wb-btn-secondary wb-input-addon-btn wb-btn-icon"
          type="button"
          data-wb-password-toggle
          data-wb-target="#account-password-field"
          aria-label="Show password"
          aria-pressed="false">
    <i class="wb-icon wb-icon-eye" aria-hidden="true"></i>
  </button>
</div>

<!-- nav groups -->
<div data-wb-nav-group data-wb-nav-group-open>...</div>
<div data-wb-nav-group data-wb-nav-group-accordion>...</div>

<!-- tooltip -->
<button data-wb-tooltip="Save" data-wb-tooltip-placement="bottom" data-wb-tooltip-delay="250">Save</button>

<!-- ajax toggle -->
<input
  type="checkbox"
  data-wb-ajax-toggle
  data-wb-url="/admin/posts/toggle"
  data-wb-field="publish"
  data-wb-id="42"
  data-wb-feedback="toast"
  data-wb-success-msg="Published"
  data-wb-error-msg="Could not update"
>
```

Important:

- `ajax-toggle` uses `data-wb-url`, `data-wb-field`, `data-wb-id`
- it does not use `data-url` or `data-csrf`
- CSRF is read automatically from `<meta name="csrf-token">`
- tabs' `data-wb-tabs-field` is a **selector** (resolved with `container.querySelector`), unlike ajax-toggle's `data-wb-field`, which is a **field name string** — same-looking attribute name, different contract, do not conflate the two

---

## Events and Integration Hooks

Useful emitted events:

- modal: `wb:modal:open`, `wb:modal:close`
- drawer: `wb:drawer:open`, `wb:drawer:close`
- tabs: `wb:tabs:change`
- accordion: `wb:accordion:toggle`
- nav group: `wb:navgroup:open`, `wb:navgroup:close`
- toast: `wb:toast:open`, `wb:toast:close`
- popover: `wb:popover:open`, `wb:popover:close`
- tooltip: `wb:tooltip:show`, `wb:tooltip:hide`
- dismiss: `wb:dismiss`, `wb:dismissed`
- ajax toggle: `wb:ajax-toggle:success`, `wb:ajax-toggle:error`
- command palette: `wb:cmd:open`, `wb:cmd:close`, `wb:cmd:search`

---

## WebGames UI Migration

WebGames UI classes were split out into the standalone WebGames UI package and are no longer shipped in the core WebBlocks UI bundle.

---

## AI Usage Contract

- choose the shell first: `wb-auth-shell` for login/register, `wb-dashboard-shell` for app dashboards, `wb-settings-shell` for account/settings flows, `wb-content-shell` for editorial/docs content
- when building auth, dashboard, or settings screens, start from the canonical examples in `Screen Composition Examples` and expand them without changing the shell contract
- build each screen from shipped primitives first: `wb-stack`, `wb-cluster`, `wb-split`, `wb-grid`, `wb-grid-auto`, then add UI primitives inside those structures
- build forms only with `wb-field`, `wb-label`, `wb-input` / `wb-select` / `wb-textarea`, `wb-field-meta`, `wb-field-hint`, and `wb-field-error`
- wrap all assistive field content in `wb-field-meta`; never place `wb-field-hint` or `wb-field-error` directly under `wb-field`
- keep table surfaces singular: `wb-table-wrap` owns the surface, `wb-toolbar` inside it stays a control row, and `thead` stays a header band
- keep text casing content-defined; do not rely on automatic uppercase or capitalize transforms for UI emphasis
- choose breadcrumb presets by job: `minimal` for standard admin headers, `surface` for soft separated headers, `bordered` for enterprise/data-heavy screens, `inline` for dense tool-like context, `context` for single-item location labels
- keep header hierarchy strict: breadcrumb optional, title required, subtitle optional, actions optional
- keep topbar identity strict: product first, context second
- use `wb-card` for framed content regions across all shells, including dashboard work areas
- use canonical shell and primitive names when both canonical and legacy aliases exist
- NEVER invent a parallel class system for auth, settings, dashboard, icons, or field controls when shipped classes already exist
- NEVER create project-specific wrappers before checking whether the same structure can be expressed with shipped primitives and shells

---

## DO / DO NOT

DO:

- compose screens from shipped primitives before inventing new wrappers
- ALWAYS compose layouts using `wb-stack`, `wb-cluster`, `wb-grid`, and related primitives before introducing new wrapper classes
- use `wb-dashboard-shell` for dashboard layouts, `wb-settings-shell` for settings pages, and `wb-content-shell` for editorial/document pages
- use `wb-field`, `wb-label`, `wb-input`, `wb-field-meta`, `wb-field-hint`, and `wb-field-error` for canonical forms
- use `wb-auth-shell` + `wb-auth-card` for auth screens and keep auth fields on the canonical field system
- use `wb-card` for framed content regions, including dashboard work areas
- choose a breadcrumb preset instead of writing per-project breadcrumb CSS
- use `wb-icon` helpers for icon sizing/color rather than custom inline styles when possible
- use `WBTheme` or root `data-*` attributes to manage theme state
- use shipped `wb-stack`, `wb-cluster`, `wb-split`, and `wb-grid-auto` helpers for layout rhythm

DO NOT:

- do not use `data-theme`; use `data-mode`
- do not document or implement collapse with `data-wb-toggle="collapse"`; shipped API is `data-wb-collapse="id"`
- do not use `.is-current` for breadcrumbs; shipped active class is `.wb-breadcrumb-item.is-active`
- do not use `.wb-auth`; shipped auth shell class is `.wb-auth-shell`
- do not create auth-specific field namespaces such as `guest-auth-*` or `qz-auth-*`
- do not place `wb-field-hint` or `wb-field-error` directly under `wb-field`; use `wb-field-meta`
- do not add competing radius or card-like backgrounds inside `wb-table-wrap`
- do not use automatic uppercase or capitalize transforms for UI labels, headers, or metadata
- do not style breadcrumbs as page titles or make them compete visually with headings
- do not repeat the same noun in breadcrumb and title without a hierarchy reason
- do not make topbar context more visually dominant than the product name
- do not assume `WBModal.open('id')` or `WBDrawer.open('id')`; pass elements
- do not assume `WBDropdown.open(triggerEl)`; pass the menu element
- do not hardcode accent colors in new CSS; use `--wb-accent*` tokens
- do not mix `wb-shell` and `wb-dashboard-shell` in the same layout tree
- do not invent a separate loader icon class when `wb-spinner` or `wb-spinner-pulse` already exists
- do not introduce or reintroduce a second generic framed surface noun beside `wb-card`

---

## Review Checklist

Use this checklist before shipping docs, examples, or new UI slices:

1. Does the example use shipped classes only?
2. Is the page starting from the correct shell for its job?
3. Are layout helpers solving layout before new wrappers or utilities do?
4. Are forms using the canonical `wb-field` / `wb-label` / `wb-input` / `wb-field-meta` system?
5. Are `wb-page-header-title` and `wb-page-intro-title` used only in their own families?
6. Are framed content regions using `wb-card` instead of a second generic surface noun?
7. Are aliases avoided unless compatibility is the explicit topic?
8. Are JS hooks and APIs source-accurate?
9. If a new class is proposed, did primitive composition fail first?

---

## Drift Warning Signs

- surfaces are described as primitives because of their file location
- a docs example uses a class that does not exist in shipped source
- a second framed-surface noun appears beside `wb-card` for the same job
- a pattern-local class is presented as a global primitive
- a generic title class is used where the source contract is actually family-specific
- a compatibility alias appears as the first or only documented path
- behavior is described from memory instead of current `src/js/` behavior
- HTML hierarchy is replaced by a new class name instead of semantic structure

Drift warning:

Misclassifying surfaces as primitives leads to vocabulary drift and parallel naming.
Always classify by UI role, not by file location.

---

## Common Gotchas

1. `webblocks-icons.css` is optional, but required for `<i class="wb-icon wb-icon-..."></i>` usage.
2. Missing `<i>` icon classes render the fallback `help-circle` mask, not an empty placeholder.
3. `wb-confirm` is a modal variant on the `.wb-modal` wrapper.
4. `wb-stat` lives in `card.css`; there is no separate stat stylesheet.
5. `wb-page-header`, `wb-page-actions`, and `wb-stat-row` live in `dashboard-shell.css`; framed dashboard regions still use the card family from `card.css`.
6. `wb-divider` exists in both layout and primitive sources, but the richer primitive API is the canonical one to document.
7. `wb-grid-2`, `wb-grid-3`, and `wb-grid-4` exist in both layout and utility sources; both ship compatible behavior, but `container.css` is the broader layout primitive source.
8. `WBTheme` stores values in localStorage under `wb-*` keys and re-syncs control buttons automatically.
9. `data-wb-mode-cycle` updates the icon inside the button if it contains either `<use>` or `<i class="wb-icon">`.
10. `WBAjaxToggle` disables the checkbox during the request and reverts its state on failure.
11. `WBCommandPalette` uses `Cmd/Ctrl + K`; `data-wb-cmd-shortcut` is mentioned in comments but is not actually wired in the shipped JS, so do not rely on custom shortcut attributes.
12. `wb-navbar` is sticky by default; add `wb-navbar--static` to opt out.
13. `wb-sidebar` stays visible on desktop unless explicitly opted into desktop full-hide; see Desktop sidebar visibility.
14. `sitemap` is not a shipped Lucide icon in this set; use `wb-icon-folder-tree` when you need that concept.

---

## Build and Source of Truth

Package build command:

```bash
./build.sh
```

Implementation source of truth:

- CSS: `packages/webblocks/src/css/`
- JS: `packages/webblocks/src/js/`
- icon source: `packages/webblocks/src/css/icons/webblocks-icons.svg`
- icon CSS source: `packages/webblocks/src/css/icons/webblocks-icons.css`
- build manifest/order: `packages/webblocks/build.sh`

Build output includes the standard dist files:

- `dist/webblocks-ui.css`
- `dist/webblocks-icons.css`
- `dist/webblocks-ui.js`
- `dist/webblocks-icons.json` maintained as a preserved manifest artifact

Use these standard files for downstream production/CDN integrations. The canonical build conservatively formats CSS in these same files; it does not publish separate `.min` artifacts, compact JavaScript, or regenerate the icon manifest. Functions and declaration values retain their original whitespace, and licenses, selectors and rule order are preserved. See [CSS browser checks](tests/css-compaction.html) and run `bash scripts/validate-css-compaction.sh` after building.

If this guide conflicts with the source files, trust the source files and update this guide.
- utility helpers are override-first; in normal usage they should win over component or base defaults
- prefer logical alignment utilities (`wb-text-start`, `wb-text-end`) in new markup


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

#### Selected filter fields

Inside `wb-filter-bar`, add `is-filtered` to a `wb-field` whose selected filter
value differs from its scoped default. The direct `wb-input`, `wb-select` or
`wb-filter-select` receives an accent border and soft fill from `--wb-accent-text`
and `--wb-accent-soft`; its text stays on `--wb-text`. The select arrow and
existing focus ring remain intact. Disabled controls (including disabled
fieldsets), `[aria-invalid="true"]`, `wb-input-error` and `wb-select-error`
retain their normal disabled/error appearance. Other forms are unaffected.

The host renders or toggles this class when its filter values change and removes
it on return to the defaults, including reset and search clearing. Compare actual
domain defaults: `0`, `false` and nonempty values can all be valid defaults or
non-default filters. Do not infer this state from `:valid`, `:placeholder-shown`
or the presence of a value. Keep the native labels and selected values visible.
This is a CSS-only indication of the selected filter value, not confirmation
that a request completed or the displayed results changed. Submitted/AJAX hosts
still own draft versus applied state, queries, errors and response timing.

This state adds no status text, check icon, filter badge or chip row, and needs
no WebBlocks JavaScript. Do not copy its styles into consuming projects.

---

## Chart

`wb-chart` is a dependency-free, table-driven SVG component. It supports line and
grouped vertical bar charts with one to eight series and up to 500 category rows.
It does not load libraries, fetch URLs, aggregate records or infer missing values.
Source: `src/js/chart.js`, `src/css/primitives/chart.css`. Included by `build.sh`.

```html
<div class="wb-chart" data-wb-chart="line" aria-label="Monthly orders"
     data-wb-chart-help="Left/right: categories. Up/down: series. Home/end: first/last. Escape: clear."
     data-wb-chart-empty="No measurements yet."
     data-wb-chart-error="The chart could not be drawn. Read the table below.">
  <div class="wb-table-wrap">
    <table class="wb-table">
      <caption>Monthly orders</caption>
      <thead><tr><th scope="col">Month</th><th scope="col">Orders</th></tr></thead>
      <tbody>
        <tr><th scope="row">January</th><td data-wb-chart-value="12">12</td></tr>
        <tr><th scope="row">February</th><td data-wb-chart-value="">Not measured</td></tr>
        <tr><th scope="row">March</th><td data-wb-chart-value="0">0</td></tr>
      </tbody>
    </table>
  </div>
</div>
```

### Contract

- Set `data-wb-chart="line"` or `"bar"` on `.wb-chart`.
- The default source is the first descendant table. `data-wb-chart-table="id"`
  instead resolves a document table by ID, useful for a host-owned `wb-modal`.
  Keep that table reachable through a labelled button. UI never hides, moves or
  rewrites the source table. Without JavaScript, inline source tables still work.
- A category header may set `data-wb-chart-label` to a shorter visual label. The cell text remains the full accessible table and event label; the shorter value is used only on the axis, mark title and visible readout.
- A single header row names the category column followed by the series columns.
  Every body row must have exactly the same number of cells. Do not use spanning
  cells or nested charts/tables as a data source.
- `data-wb-chart-value` contains an unformatted decimal number, including optional
  exponent notation; an empty attribute means missing. Without the attribute the
  trimmed cell text must be a number or empty. Localized numbers, currency and
  missing-data labels require the attribute. Cell text supplies the displayed
  value in the readout; use server-side escaping for all host-provided content.
- A missing cell leaves a gap in a line and no bar. Zero is a measured value.
  Rows are equally spaced categories in their supplied order, not a continuous
  time scale. Hosts must insert dates and choose any aggregation themselves.
- Source numbers must be finite, with nonzero absolute values between `1e-100`
  and `1e100`. Invalid sources emit an error and preserve the accessible table;
  they are never silently coerced, truncated or sampled.
- Provide an `aria-label` or table caption. Supply localized `data-wb-chart-help`,
  `data-wb-chart-empty` and `data-wb-chart-error` text. Axis formatting follows
  `lang`; source table text controls exact localized readout formatting.
- The plot is one keyboard stop. Left/right skip missing cells; up/down change
  series at the same category; Home/End select first/last measured values;
  Escape clears selection. Mouse and touch select values in the same readout.
  A semantic source table remains the comprehensive alternative for screen readers.
- A one-series chart omits its redundant legend and series prefix in the readout. Multi-series legend labels and eight CSS color tokens identify series; lines also use dash
  patterns. Color is not the only source of meaning: series names and exact values
  appear in the readout and table. No animation is required to understand data.
- Zero is always included in the scale. Negative values and all-zero series work.
  Axis ticks use rounded steps; crowded category labels are thinned and shortened,
  with the complete labels retained in the readout and source table.
- The SVG uses a local `ResizeObserver` for container changes, including hidden
  tabs becoming visible. Without ResizeObserver, call `WBChart.update` after a
  layout change. No global observers, network requests or timers are installed.

### API

```js
WBChart.init();                     // all charts; automatically called on DOM ready
WBChart.init(container);            // chart root or subtree; safe to repeat
WBChart.update(chartElement);       // reread a changed table/type; returns success
WBChart.destroy(chartElement);      // disconnect observer, remove generated UI
```

Source elements may change through host code; call `update` afterward. Call
`destroy` before removing a dynamically mounted chart. `init` can then remount it.
The component dispatches bubbling `wb:chart:ready` (`type`, `rows`),
`wb:chart:select` (`index`, `series`, `label`, `value`, for keyboard selection),
`wb:chart:error` (`code`) and `wb:chart:destroy` events. Error codes are
`missing-table`, `invalid-config`, `invalid-row` or `invalid-value`.

### Styling and ownership

Use existing `wb-card`, `wb-table`, `wb-modal` and layout components around charts.
Do not add a second chart engine or copy rendering code into consumers. Customize
`--wb-chart-height` and `--wb-chart-color-1` through `--wb-chart-color-8` in an
external stylesheet when needed. Chart defaults follow UI accents, light/dark/auto
mode, borders and typography. There are no inline scripts or CSS requirements.

CMS report filters, previous-period comparisons, privacy, authorization, retention
and the decision to show a table in a modal belong to CMS. They never enter WBChart.

A working local example is available at `docs/chart.html`. Run
`packages/webblocks/scripts/validate-chart.sh` after building dist to verify the
source/dist API and the no-module, no-network dependency boundary. Interactive
browser review uses that self-contained example; canonical validation must not
require Node, npm, Playwright, or another downloaded test runtime.

## Meter

Use native `<meter class="wb-meter">` for a bounded measurement or a share of a
known total, such as a poll option's percentage. This is a read-only measurement,
not a task's progress. Use the existing progress/loading family for work in flight.

```html
<div class="wb-stack wb-gap-2">
  <div class="wb-cluster wb-cluster-between">
    <strong id="photography-label">Photography</strong>
    <span>60% (12 votes)</span>
  </div>
  <meter class="wb-meter" min="0" max="100" value="60"
         aria-labelledby="photography-label" aria-valuetext="60% (12 votes)">60%</meter>
</div>
```

The native `min`, `max` and `value` attributes control the fill without JavaScript,
inline styles, or an extra data attribute. Supply valid finite values with
`min <= value <= max` and `max > min`. Supply an accessible name with a label,
`aria-labelledby`, or `aria-label`, plus visible localized value text. Keep that
text and `aria-valuetext` synchronized. Do not add `role="progressbar"`, an input
interaction, or a misleading success/danger color based on vote share.

UI owns the track, accent fill, radius, theme and native-engine styling. Hosts own
values, labels, formatting, validation, totals, authorization and result visibility.
The meter is 12 CSS px tall, including a 2 px neutral frame on all sides. The
track is empty at the minimum value. At the maximum, the fill covers the inner
track and the frame remains visible.
For independent poll choices use the same 0–100 scale for every option; multiple
choice percentages may sum above 100.
Missing measurements should be described as missing rather than silently set to zero.
Long labels should wrap using ordinary layout; keep values readable on small screens.
See [native meter examples](../../docs/meter.html). No chart library is required.


### Overlay keyboard focus

Modal and drawer initial focus and Tab boundaries use the same current tabbable
sequence. Closed disclosure bodies, hidden or inert subtrees, disabled controls
and negative tabindex values are excluded. Positive tabindex ordering is
respected, though ordinary document order is preferred. A dialog without a
tabbable descendant temporarily focuses its container; authored tabindex is
preserved and the temporary attribute is removed on blur. Native details
changes and dynamic descendants are read again on each key press.

Open [overlay focus checks](tests/overlay-focus.html) for modal/drawer regressions
with native accordion and collapse, and repeat with `?source=1`. Complete the live
Tab/Shift+Tab, Enter/Space and Escape checks in both overlays as well.

Action Feedback accepts inherited `data-wb-action-progress="false"` to suppress generated bars while retaining button feedback and locking. Explicit API options and nearer declarations override inheritance. `inline: "compact"` with a connected `feedbackTarget` places a small spinner and live status beside buttonless work, outside its busy surface. Invoked control labels, including `data-wb-busy-label`, precede form/shell fallbacks.

## Administration selection cards

Use `label.wb-radio-card.wb-radio-card--outline` for administration choices.
Keep the native radio or checkbox immediately before `.wb-radio-card-body`.
The checked option has an accent border and a visible shipped `check` icon;
hover and selection retain the normal surface and text colors. Include
`i.wb-icon.wb-icon-check.wb-radio-card-indicator[aria-hidden="true"]` in the body
and `.wb-radio-card-title` around the visible title. The indicator sits at the
logical upper end; title padding reserves its space in LTR and RTL.

Use `.wb-radio-group--grid` on the inner `.wb-radio-group` for equal-width,
equal-height responsive choices. It stacks when one 12rem choice fits. Preserve
native labelled grouping and any explicitly approved product grouping exception;
the visual group does not replace accessible group naming. Labels remain fully
clickable and the browser owns keyboard selection, checked and disabled state.

Put an optional preview between title and short explanation only when it helps
compare choices. Use a normal text element with `.wb-radio-card-value` for
addresses or technical values; `wb-mono` may add monospace. Do not use an error
color or a code-block surface merely because a value is technical.

The check means selected, not saved or active. Hosts show active-state labels
separately and keep review/save actions in the owning form or card footer.
Existing unmodified filled cards and button-check controls stay compatible.
Do not copy the outline, selected-check or responsive-grid styles into products.

```html
<fieldset class="wb-fieldset">
  <legend>Mail connection</legend>
  <div class="wb-fieldset-body">
    <div class="wb-radio-group wb-radio-group--grid">
      <label class="wb-radio-card wb-radio-card--outline">
        <input type="radio" name="mail_mode" value="shared" checked>
        <span class="wb-radio-card-body">
          <span class="wb-radio-card-title">Shared mail address</span>
          <i class="wb-icon wb-icon-check wb-radio-card-indicator" aria-hidden="true"></i>
          <span class="wb-radio-card-value wb-mono">mail.example.com</span>
          <span class="wb-text-sm wb-text-muted">Use the shared server address.</span>
          <span>Currently in use</span>
        </span>
      </label>
      <label class="wb-radio-card wb-radio-card--outline">
        <input type="radio" name="mail_mode" value="custom">
        <span class="wb-radio-card-body">
          <span class="wb-radio-card-title">Site-specific mail address</span>
          <i class="wb-icon wb-icon-check wb-radio-card-indicator" aria-hidden="true"></i>
          <span class="wb-radio-card-value wb-mono">mail.site.example</span>
          <span class="wb-text-sm wb-text-muted">DNS and TLS preparation is required.</span>
        </span>
      </label>
    </div>
  </div>
</fieldset>
```

Load the same pinned `webblocks-icons.css` as the UI stylesheet for the shipped
check glyph. This composition needs no JavaScript and changes no form payload.

## Accessibility maintenance (v2.51.0)

- Modal/drawer focus includes implicit top-level `contenteditable` surfaces, controlled media and iframes while preserving authored negative tabindex and hidden/inert/disabled exclusions. Keep containment upstream; do not install a second host focus trap.
- `WBTabs` initializes missing tab roles/relationships and roving focus without emitting an initial change event, preserves authored IDs/labels and isolates nested groups. Hosts still render the initial active tab and should provide complete first-paint semantics. Use `WBTabs.init(container)` after structural changes when immediate setup is needed.
- Supplemental tooltips preserve existing `aria-describedby`, are hoverable, and close on Escape before their parent overlay. They remain suppressed while the same trigger is focused/hovered after dismissal. Tooltip text never replaces an icon-only control's localized accessible name.
- Editable native field boundaries use `--wb-control-border`, derived from theme text and surface, separately from decorative `--wb-border`. Check at least 3:1 against adjacent surfaces after custom brand/theme overrides. Focus uses the readable accent text color; native/forced-colors semantics remain intact.
- Supply `data-wb-slider-label="Show slide {index} of {count}"` in the page language for generated dots; omitted templates retain the English fallback. Authored dots keep their labels.
- Run the source/dist `packages/webblocks/tests/accessibility.html` fixture and relevant existing regressions. These targeted checks do not certify complete WCAG conformance.


## Visible selection controls (v2.52.0+)

Opt in with `wb-radio-card wb-radio-card--control`. Keep one direct native
`input[type="radio|checkbox"]` immediately before `.wb-radio-card-body`.
The real control stays visible at the logical start; checked border/fill and
keyboard focus update immediately from native state without JavaScript. Keep
fieldset/legend grouping, names, values, checked and disabled attributes native.
Do not add a second decorative radio, checkbox or selection controller.

Simple text choices may retain the outer native label. For rich content or
independent image controls, use a `div.wb-radio-card` root, a matching input ID,
and a direct `label.wb-radio-card-label[for]` inside the card body before the
content. Give the input a content-based `aria-labelledby`. Put only the native
label's accessible text in that label; keep headings, lists, images and buttons
outside it. Add `wb-radio-card-interactive` to independent zoom/retry controls.
UI owns hit-area positioning and input visibility. Clicking media controls must
not select an answer. Disabled choices stay disabled while independent media
buttons remain usable; the host decides which buttons are permitted.

Use a normal radio for single choice and true/false, and a checkbox for multiple
choice. Selection means the current browser choice, not a saved answer. Hosts
keep saved-state feedback and persistence separate. Existing filled and outline
cards retain their hidden controls and historical appearance. Pin v2.52.0 or
later before adopting this modifier; never override the hidden-input rules in a
consumer stylesheet.

Error input/select/textarea/file/color boundaries use `--wb-control-error-border`, including focus, to retain readable error state in light and dark themes. Route-link navigation styled with tab classes is not initialized as a tablist unless it contains paired in-page tab controls and panels.
