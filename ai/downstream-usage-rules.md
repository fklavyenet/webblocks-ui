# Downstream Usage Rules

These rules apply to CMS, QuizTem, Herne Panel, Publisher, Plugins, Workbench, and other downstream projects that consume WebBlocks UI.

## Shells

Use the shipped shell that matches the screen:

* Admin and dashboard screens: `wb-dashboard-shell`
* Auth screens: `wb-auth-shell`
* Settings screens: `wb-settings-shell`

Do not create project-local shell wrappers when a shipped shell pattern fits.

## Desktop sidebar visibility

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


## Surfaces

Use `wb-card` as the only generic framed surface.

Do not use `wb-panel`, `wb-box`, or project-local framed wrappers as generic content containers in new work.

## Admin Index Lists

Use the canonical admin list structure:

```html
<div class="wb-page-header">...</div>

<!-- Filters come before the list card. -->
<form class="wb-filter-bar">...</form>

<section class="wb-card">
  <div class="wb-card-body">
    <div class="wb-table-wrap">
      <table class="wb-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Example</td>
            <td><span class="wb-badge">Active</span></td>
            <td class="wb-table-actions">
              <div class="wb-action-group">...</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="wb-card-footer">...</div>
</section>
```

Required pieces:

* page-level `wb-page-header`
* filters before the list card
* `section.wb-card`
* `.wb-card-body`
* `.wb-table-wrap`
* explicit `Actions` table header
* `td.wb-table-actions`
* `.wb-action-group`
* pagination inside `.wb-card-footer`

For a compact key column in a semantic table, add `wb-table-key` to each key
`th`. It is content-sized rather than percentage-sized. Keep genuine tabular
data in `table` markup; do not switch to `dl` only for visual column sizing.

For sorting, opt in with `data-wb-table-sort="client|server"` on `wb-table` and
use `th[data-wb-sort="key"] > .wb-table-sort`. Use `WBTableSort` instead of local
header handlers. Server mode is required for paginated/remote datasets; hosts
allowlist query keys, sort before pagination, and commit AJAX state with `update`
only after successful rendering. Keep action/selection columns unsortable. See
the package integration guide for raw values, localization and lifecycle rules.

Admin filter bar actions:

* use the localized equivalents of `Filter` and `Reset` on submitted filters
* render `Reset` only when it restores default filters or a non-default sort it controls, and preserve the user's scope and parent context
* live search uses the search input's built-in clear control
* use normal `wb-btn` sizing for filter action buttons; do not use `wb-btn-sm`
* for labelled filters, use `wb-filter-bar wb-filter-bar--fields` and a single `wb-filter-bar-fields` flow; put each control in `wb-field`, search in `wb-field wb-filter-bar-search`, and an action group in `wb-filter-bar-actions`
* do not mix `wb-stack` or gap utilities into labelled filter fields; the component owns label spacing, row separation, wrapping, and intrinsic-width, end-aligned actions that stay inline when space permits
* do not add project-specific filter alignment CSS
* inside `wb-filter-bar`, mark a field with `wb-field is-filtered` when its selected value differs from its scoped default; direct `wb-input`, `wb-select` and `wb-filter-select` controls receive theme-owned accent styling without status text or filter chips
* hosts own default detection and class updates on selection/reset/clearing, including meaningful `0`, `false` and nonempty defaults; the CSS-only state does not imply request completion or applied results, and retains native labels/values, focus and disabled/error presentation
* keep row actions and compact toolbar icon buttons under their separate action standards

## Semantic Detail Lists And Tables

Use `dl.wb-detail-list` for term/description or independent name/value
associations. Each direct `div.wb-detail-row` contains one `dt.wb-detail-label`
followed by one `dd.wb-detail-value`. A grouping div is allowed; new or rewritten
markup must not substitute div/span roots, terms or descriptions. Keep multi-paragraph or multiple-value content
inside the same `dd`. Do not add ARIA roles to imitate native semantics.

The default is ruled horizontal. Add `wb-detail-list--borderless` to that `dl`
for horizontal without separators, or `wb-detail-list--stacked` for a term above
an indented description without separators. Choose one presentation. Horizontal
forms stack at 640 px; indentation follows the writing direction. No local
CSS or JavaScript is needed. Use `wb-detail-value-mono` only on an appropriate `dd`.

Use `table.wb-table` inside `wb-table-wrap` for field/value table summaries,
including installation and assignment summaries, and for comparable records or
column-based datasets. Key cells use `th scope="row" class="wb-table-key"`;
values use `td`. Give the table an accessible name; omit an `Actions` column
when there are no row actions. Metadata can also be expressed as a description
list when its relationships suit one: page type, two-column layout and borders
alone never determine semantics.

Existing div/span-only detail lists remain styled with their original v2
geometry, typography, separators and mobile stacking as deprecated compatibility
support. No immediate migration is required for a v2 upgrade. Migrate to
`dl`/`dt`/`dd`, or native table markup for tabular summaries, when rewriting the
template. The three new presentations target native markup; legacy markup
retains its historical presentation. Do not patch a vendored stylesheet or add
an ARIA/JavaScript repair. Removal would require a future breaking release.

## Native Lists

Use `ul.wb-list` or `ul.wb-link-list` for unordered collections, and `ol` when
order conveys meaning. Keep direct children as `li`. Static entries may carry
the row class on the `li`; interactive entries wrap a native link/button in
`li` and retain the row classes on the control. Keep list headings outside the
list. Preserve link-list media, stacked, cards and wide-thumbnail modifiers.
Legacy div/direct-link layouts remain supported for compatibility; do not
introduce that anatomy in new or rewritten markup.

## Forms

Settings-row headings label their native controls through `label[for]` and
matching IDs. Connect descriptions with `aria-describedby`; generic enabled
state text must not replace the setting's accessible name.

Use shipped field, input, select, textarea, checkbox/radio, button, card, and layout primitives. Put page-level submit actions in the owning form or card footer, not in the page header.

Use `wb-file`, `wb-color`, and `wb-range` for native file, color, and range inputs. Preserve the corresponding HTML `type`; do not replace these controls with project-local wrappers or JavaScript merely to restyle them.

Password generation stays in the standard `wb-input-group` contract. Use `data-wb-password-generate` with `data-wb-target`, and use `data-wb-password-confirm` when generation should fill a confirmation field. For passwords and every other copyable value, use the general `data-wb-copy` hook with `data-wb-target`. Localize the shipped live feedback attributes instead of adding page-local Clipboard or random-password handlers.

## Overlays

Use `wb-modal` for modal confirmation flows. Do not use browser `confirm()`.

Use one shared overlay root:

```html
<div id="wb-overlay-root" class="wb-overlay-root"></div>
```

Do not duplicate modal roots or create project-local overlay stacks.
For persistent non-modal support panels, use `wb-popover` with
`data-wb-popover-persistent`; use `WBPopover.update` after content resizing.
Do not call the internal `WBDom.overlay` API from downstream applications.

## Feedback

Use inline `wb-alert` for validation errors, blocking and user-correctable failures, persistent warnings, and operation results that need to stay visible. Panels may use inline alerts for all action results.

Use `wb-toast` for acknowledgements that can expire. Toasts should live outside normal layout flow, preferably under `#wb-overlay-root`.

## Branding

Admin, auth, and sidebar brand marks should follow the shipped admin product brand standard. Prefer project-owned inline SVG components using `currentColor`, WebBlocks sizing classes, and separate favicon/app icon files.

Admin sidebars use `wb-sidebar-brand-logo` on the inline SVG and a sidebar
viewBox sized to show about 30 px of artwork in the shared 48 px slot. On
mobile, open the sidebar with `wb-navbar-toggle` and the 24 px
`wb-icon wb-icon-menu wb-icon-lg` icon. Put a WebBlocks icon button with
`wb-icon-x` and a localized accessible name inside the sidebar header for
closing. Both buttons use the same sidebar target. See the
[admin product brand standard](../docs/admin-product-brand.md#sidebar-contract).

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

## Browser page titles — approved 2026-11-26

Product panels, workspaces, sign-in, password recovery and product-owned error
screens use `{localized page title} - {product name}` with the literal ` - `
separator. Reuse the localized heading/current breadcrumb's page, record,
edit-action and named-parent meaning. Append the canonical product name once;
with no page title, use only that name. Do not add the suffix to visible headings
or breadcrumbs or strip product-name text from authored record titles. Profile
editing uses `Edit profile: {name}` with the authenticated account's current name.
A standalone single-purpose tool may keep its descriptive product title when
there is no separate screen.

Use one product-owned server-side helper/layout boundary with escaped text and
one `title` element. Preserve existing framework title updates for dynamic
screens; do not introduce a runtime or global JavaScript repair handler.

## Product favicons and app icons — approved 2026-11-26

Keep standalone files using the product's existing approved recognizable mark:
SVG, 16 x 16 and 32 x 32 PNG, a multi-size ICO with 16/32/48 px images, and a
180 x 180 Apple touch icon. These are separate from inline `currentColor` shell
marks; the SVG file must work without page CSS. Use one explicit shared product
head partial/helper on panel, auth and product-owned error screens, with media
types, size metadata and content-versioned URLs (prefer a content hash).

Only an actual PWA/installable manifest needs 192 x 192, 512 x 512 and an
appropriate maskable icon. Preserve its identity, scope and behavior. Do not
create a PWA, invent a brand, force a squircle/container or follow user accents.
Check nonempty files, dimensions including ICO frames, asset responses/media
types, and 16/32 px legibility in light/dark browser chrome. Preserve product
contrast choices. Inventory retained files and manifest references; remove
obsolete assets only after reference and installation/package-flow checks.
Keep package assets namespaced and preserve host root and configured public
CMS site favicons, branding and SEO. See the
[brand asset contract](../docs/admin-product-brand.md#favicon-and-app-icons).

## Semantic interface icons — approved 2026-11-26

Use the [shared concept/action dictionary](contract.md#semantic-interface-icons--approved-2026-11-26)
for navigation, page links and controls across products. Document domain
concepts and justified exceptions in the product's focused UI contract. Check
literal and dynamic icon names against the actual pinned release's AI contract,
`packages/webblocks/dist/webblocks-icons.json` and shipped `webblocks-icons.css`,
resolving shipped CSS aliases to registered base glyphs; a rendered fallback
does not prove support. Do not guess
names from another library or update every UI pin for this rollout.

Sidebar group icons are direct `i.wb-icon.wb-nav-group-icon` children of
`wb-nav-group-toggle`. Every `a.wb-nav-group-item` has one meaningful decorative
`i.wb-icon[aria-hidden="true"]` followed by a label span, using its own icon or
the group icon as fallback. Group, child and top-level icons are 18 x 18 px.
The direct `wb-nav-group-items` container has exactly 18 px inline-start padding
once; no nested icon wrapper, child margin or second indent. If an older pin
differs, apply only a sidebar-scoped product CSS adjustment, never a vendored
patch. Preserve routes, current state, active-child expansion and shared runtime
ownership of open/closed state. Other controls retain shipped sizes, including
mobile shell controls. A heading needs no icon; if present, use its navigation
concept's icon.

Decorative icons beside text have `aria-hidden="true"`. Icon-only native
buttons/links need a localized accessible action name, with keyboard behavior
and the existing tooltip contract preserved. Icons/color do not replace text
or accessible state. Logos, favicons, authored illustrations and game artwork
are separate. No new icon library, runtime or plugin is authorized.

## Rollout boundaries for these three rules

The local 2026-11-26 approval supplements older pinned contracts that lack these
rules without authorizing unshipped icons/APIs. Apply only to product-owned web
surfaces. Preserve public SEO, editorial titles, custom-site branding, CMS
package/host ownership, Craft's native control-panel shell, native-app identity
and the separate game interface system. Packages must not replace unrelated
host titles or favicons. Record each exception's owning surface, reason and
retained behavior. Do not migrate frameworks, redesign unrelated UI, add general
CSS/JS or patch vendored runtimes.

Report changed files, retained exceptions, validation and missing browser checks.
Commit, merge/main integration, push, version bump, tag/release, publication,
deployment, installation and consumer updates are separate operations requiring
fresh operator approval after this rollout's change report.

## Interface copy

Use sentence case for headings, breadcrumb labels, navigation, tabs,
form and table labels, and buttons. Follow the locale's spelling rules and
preserve product names, acronyms, and authored record titles. Omit terminal
periods on short labels and brand taglines. Use normal punctuation in messages
and help written as sentences.

Store the intended casing in the source text or translation. Do not apply
CSS `text-transform: uppercase`, `text-transform: capitalize`, or equivalent
utilities. Breadcrumb labels stay separate from the shared decorative
separator and its CSS spacing.

## Table sizing and overflow

Keep default automatic sizing unless fixed allocation is required. Use
`wb-table-fixed` on the table, `wb-table-col` and `--wb-table-col-width` on
colgroup columns (or first-row cells in fixed layout), and `wb-table-fit` on
cells for compact automatic columns. In fixed layout, explicitly size
fit/key/action columns; their intrinsic width hints no longer apply.
Use `wb-table-wrap-text` or `wb-table-nowrap` on cells. Use
`wb-table-truncate` only on a text-only child with a constrained width and a
visible, keyboard-accessible route to the complete value. Never clip controls
or keys, never infer truncation from fixed sizing, and retain `wb-table-wrap`
for horizontal scrolling. See the package table sizing contract for native
width hints, remaining-space allocation and narrow-screen limits.

## Custom CSS and JS

For automatic artwork packing with real size relationships, use
`wb-gallery--physical-auto`, direct figures and positive physical width/height
metadata in a common unit. Keep one shared viewer and one layout mode. The
shared `WBGallery` runtime owns position, common scaling, caption measurement
and DOM/size observation; do not copy a packing algorithm into consumers.
Use `update` for immediate refresh/restart and `destroy` for explicit teardown.
Preserve native DOM order and provide access to tiny works through labelled
controls. See the package's automatic physical scale contract for fallback,
observer limits and the distinction between physical measurements and pixels.

Custom CSS or JS is allowed only when shipped WebBlocks UI composition cannot cover the need. Before adding it, explain which shipped pattern, primitive, surface, utility, or hook was insufficient.

Preset/accent dropdowns use `.wb-theme-switcher` and the complete `.wb-theme-switcher-trigger` palette-icon + chevron anatomy. Do not create a project-local icon-only variant or add product CSS for its affordance.

Navigation groups use `.wb-nav-group[data-wb-nav-group]`, a `.wb-nav-group-toggle` button or native summary, and `.wb-nav-group-items`. Use `open` on a native details root and use `WBNavGroup` for programmatic changes to either form. Do not add a second toggle handler or state manager.

Tabs pair `[data-wb-tab]` controls with panels by id. Hosts may render the initial inactive panels with `hidden` and `aria-hidden="true"`, but the shipped runtime owns all panel visibility and accessibility state after a tab change. Do not copy tab visibility listeners into project JavaScript; use `data-wb-tabs-field` when the server needs the active tab value.

## Bounded measurements

- Use native `meter.wb-meter` for a measurement within a known range, such as a poll share.
- Supply native `min`, `max` and `value`, an accessible name and visible localized value text.
- Preserve meter semantics; do not label measurements as task progress or add a progressbar role.
- UI owns the themed track and fill without JavaScript or inline CSS. Hosts own values, validation, formatting, aggregation and visibility.
- Keep the same scale for compared values. Multiple-choice poll options remain independent percentages.


## Semantic statistics, fields and command palettes

- New statistic cards use `dl.wb-stat > dt.wb-stat-label + dd`; keep the value
  and optional delta inside the same `dd`. Legacy div/span cards remain supported.
  Use tables for comparable records with columns.
- Related radio controls use `fieldset.wb-fieldset` with a first-child `legend`.
  Give every input/select/textarea its own native label. Placeholder text and a
  labelled search region or dialog do not replace a control's label. Input groups
  use a separate `label[for]` and matching id; do not put div wrappers in a label.
- New command groups use `ul.wb-cmd-group > li` with native destination links and
  command buttons. Legacy div groups remain supported. The shared runtime moves
  real focus with arrow keys, retains native activation and returns typing to
  search. Do not erase control semantics with listbox/option roles or install a
  parallel keyboard handler. Custom search HTML follows the same anatomy.

## WebBlocks Action Feedback

Use opt-in `data-wb-action-feedback="adjacent"` or `inline: 'adjacent'` for
small pending/results beside the original control. Compose with
`wb-action-feedback` and optional `wb-action-result` live slots, the shipped
icon stylesheet and host-localized labels. Report verified outcomes through
`finish({status, message})`; plain cleanup never implies success. Completed
instant work uses `WBActionFeedback.result`; it never releases a pending lock.
Copy/generation share this renderer only when opted in. Migrate dedicated
status slots from `wb-alert`/`wb-sr-only` to `wb-action-result` for that mode.
Results persist until the next operation or `clearResult`, retaining authored
slots. Keep live regions outside busy controls and in the active overlay;
invalid explicit slots reject work before dispatch. Hosts retain favorite/pin
state, validation errors and detailed job progress. Do not fork this design
or infer job success from request acceptance. See `docs/action-feedback.md`.

Use the shared `WBActionFeedback` runtime for processing feedback and repeat
activation protection on product-owned action flows. Opt in owning forms/shells
with `data-wb-action-feedback` and localized `data-wb-action-label`; exclude
specialized native handling with `off`. Existing `data-wb-busy` and
`WBBusySubmit.bind()` use the same registry. Do not copy generic JS locks or
feedback Blade templates into each product.

Preserve validation/confirmation, successful controls and submitter payloads,
external form buttons, icon dimensions, modal close guards and native Back
restoration. Asynchronous callers use `begin`/`isPending` and the returned
cleanup callback with their actual lifecycle. HTTP acceptance/disconnection is
not job completion; no timer unlock or automatic mutation retry.

Update checks are included, with explicit `data-wb-action-link` opt-in for GET
links and persistent inline `wb-alert` results. Preserve detailed install modals,
stages, elapsed time, logs and recovery; Publisher Client owns their progress.
Use explicit exclusions/narrow adapters rather than duplicate generic bars.
See `docs/action-feedback.md` and package INTEGRATION for API/options, host
ownership, compatibility and acceptance. Never treat this API as shipped in an
older pin or pin a nonexistent release.

Action feedback supports inherited `data-wb-action-progress="false"` to suppress generic bars without disabling button feedback or repeat protection. For buttonless work, `inline: "compact"` with an explicit `feedbackTarget` composes a small spinner and live status beside the control or list header. Existing defaults and detailed host-owned progress remain compatible.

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


## Opt-in alert and button families (v2.49.0+)

- Preserve existing flat `wb-btn-*` and semantic `wb-alert-*` rendering. New
  button appearances are `wb-btn--solid|outline|soft|ghost` with one tone
  `wb-btn--primary|neutral|success|warning|danger|info`; never combine with old
  flat variants. Omitting the tone defaults to primary. `wb-btn-warning`/`wb-btn-info`
  are new solid shorthands, not alert roles. Keep native controls, sizes,
  icon-only accessible names and shared `WBActionFeedback` ownership.
- `wb-alert--soft` is an opt-in component palette with neutral text. Combine
  independently with `wb-alert--structured`, optional direct decorative
  `i.wb-icon.wb-alert-icon`, one `.wb-alert-content`, optional title inside
  content, and optional direct `.wb-alert-close[data-wb-dismiss="alert"]`.
  Omit absent elements. UI owns the 18px icon, 12px logical gap, first-line
  alignment, wrapping, RTL and no-icon column removal. Keep inherited first
  line typography. Use `info`, `check`, `triangle-alert`, `octagon-alert`.
- Existing alerts, toasts, callouts and global semantic/accent tokens are not
  restyled. See package INTEGRATION and `docs/feedback-controls.html`. Consume
  these APIs only after they exist in the consumer's pinned release; pin
  updates require host authorization; never copy these components locally.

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
