# WebBlocks UI AI Contract

Version: @WEBBLOCKS_UI_VERSION@

This is the canonical downstream AI usage contract for WebBlocks UI. Downstream projects should reference the copy shipped with the pinned WebBlocks UI release.

## Source Priority

When a question requires deeper source inspection, use this priority order:

1. `packages/webblocks/src/`
2. `packages/webblocks/dist/`
3. `packages/webblocks/INTEGRATION.md`
4. `INTEGRATION.md`
5. `PATTERNS.md`
6. `PRIMITIVES.md`
7. `docs/`
8. `ai/`

`INTEGRATION.md` is the implementation-accurate integration reference. This contract is the downstream AI summary of the rules; it does not replace shipped source or integration docs.

## Required Pattern-First Behavior

- Keep canonical build and validation tooling dependency-free. Do not introduce Node, npm, Playwright, or another package runtime without explicit project-owner approval.
- CSS output formatting must preserve complete function/declaration values (including whitespace), strings, URLs, selectors, rule order and license notices. Do not apply blanket whitespace removal or compact JavaScript through the CSS formatter.

- Start from the shipped pattern that matches the screen before composing primitives.
- Use `wb-dashboard-shell` for admin and dashboard screens.
- Use `wb-auth-shell` for authentication screens.
- Use `wb-settings-shell` for settings and account screens.
- Use `wb-content-shell` for editorial, documentation, or content-heavy public pages when it fits.
- Use `wb-slider` for media/content carousel sections such as hero sliders, split sections, and contained sliders.
- Use `wb-card` as the only generic framed content surface.
- Compose layout with shipped helpers such as `wb-stack`, `wb-cluster`, `wb-split`, `wb-grid`, and `wb-grid-auto` before adding project-specific CSS.
- `wb-stack` uses a flex gap; add `wb-stack-1/2/3/4/6/8` for its size. Explicit `wb-gap-*` utilities win and do not add a second spacing layer. Hidden inputs and non-rendered children create no gaps. Child margins remain additive; use nested stacks for deliberate larger intervals. Existing size-only roots retain their block-flow margin spacing for compatibility; include the base class in new stacks.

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

## Admin List Contract

Admin index and list screens must use the canonical table/action structure:

- page-level `wb-page-header`
- filters before the list card when filters exist
- `section.wb-card`
- `.wb-card-body`
- `.wb-table-wrap`
- `table.wb-table`
- explicit `Actions` header
- `td.wb-table-actions`
- `.wb-action-group` for grouped row actions
- pagination or result summaries in `.wb-card-footer`

Row actions should be compact, icon-first where appropriate, and accessible through `aria-label` and preferably `title`.

For tabular key/value or key/value/context rows, apply `wb-table-key` to the key
`th`. It sizes that column from its intrinsic label width, keeps the key intact,
and lets `wb-table-wrap` handle overflow. Do not replace semantic table markup
with a description list merely to reproduce this column layout.

Labelled filter forms use `wb-filter-bar--fields` with one `wb-filter-bar-fields` flow. Use direct `wb-field` children, optional `wb-filter-bar-search`, and `wb-filter-bar-actions > .wb-action-group`. Do not combine these fields with `wb-stack` or gap utilities; UI owns field alignment, row separation, and intrinsic-width actions that wrap together only when needed.

Inside `wb-filter-bar`, use `wb-field is-filtered` when its selected filter value
differs from the scoped default. UI gives direct `wb-input`, `wb-select` and
`wb-filter-select` controls the readable accent border and soft fill, preserving
text, select arrows, focus and disabled/error states. Hosts own default detection
and class updates on selection, reset and clearing; nonempty, `0` or `false`
alone does not determine the state. This CSS-only state adds no status text or
filter chips and does not confirm request completion or applied results. Keep
native labels/values and host-owned draft versus applied behavior. Do not copy
the styles into products or use this API with an older release that lacks it.

Use `search.wb-filter-bar` for standalone search and filtering regions. Use
`form.wb-filter-bar` for filters that submit to a URL. Use localized **Filter**
and **Reset** labels. Show Reset when it would restore default filters or a
non-default sort it controls. Preserve access scope and parent context. Live
search uses the search input's built-in clear control.

## Semantic Detail Lists And Tables

- Use native HTML first. `wb-detail-list` belongs on `dl`, `wb-detail-label` on `dt`, and `wb-detail-value` on `dd`. Each direct `div.wb-detail-row` groups one `dt` followed by one `dd`; the div does not replace either semantic element. Multiple paragraphs or values may live inside that `dd`.
- Three CSS-only presentations share that markup: default ruled horizontal; `wb-detail-list--borderless` horizontal without separators; `wb-detail-list--stacked` term above an inline-start-indented description without separators. Put the modifier on the same `dl` as `wb-detail-list`; select one presentation. Horizontal forms stack at 640 px. No JavaScript is required.
- Use description lists for term/description or independent name/value associations, including suitable metadata. Keep field/value table summaries (such as installation or assignment summaries), comparable records and column-based datasets in `table.wb-table`, using `th[scope="row"].wb-table-key` and `td` for key/value rows. Provide an accessible table name. Do not invent an `Actions` column for a read-only summary.
- A detail page does not automatically need a description list. Choose by information relationships, not two-column appearance, borders or page name. Do not turn a real table into a description list for sizing or styling.
- Legacy div/span-only detail lists retain their original v2 styling as deprecated compatibility support. Do not introduce or reproduce that anatomy in new or rewritten markup; migrate to semantic description lists or native tables when touching the host template. The three new presentations target native markup. CSS, ARIA roles and JavaScript do not repair semantics. Removing legacy support would require a future breaking release.

## Table Sizing And Overflow

- `wb-table` keeps automatic layout by default. Opt in to `wb-table-fixed` on
  the table for native fixed layout; no JavaScript or new surface is needed.
- Use `wb-table-col` with `--wb-table-col-width` (length or percentage) on
  `col` inside `colgroup`, or a cell. Fixed layout uses col widths or first-row
  cell widths; unspecified columns share the remaining space. Automatic widths
  are hints that content may exceed, not strict min/max or flex constraints.
- Use `wb-table-fit` on header/body cells for compact, unbroken automatic
  columns. Fixed layout drops intrinsic width hints on fit/key/action cells;
  explicitly allocate enough column width for their labels and controls.
- Select one cell text policy: `wb-table-wrap-text` permits even machine-string
  breaks; `wb-table-nowrap` keeps unbroken text without clipping. The existing
  `wb-table-break` and `wb-nowrap` remain supported. Wrapping classes go on
  cells, not on `col` elements.
- `wb-table-truncate` belongs on a text-only child inside a constrained cell,
  preferably in fixed layout. Keep full text in the DOM and provide a visible,
  keyboard-accessible route to the complete value; `title` alone is insufficient.
  Never clip cells, sort controls, keys or row actions. Sizing does not imply
  truncation. Keep horizontal overflow inside `wb-table-wrap`; fixed tables may
  need a host-owned `min-width` for readable narrow-screen columns.

## Table Sorting

- Opt in with `table.wb-table[data-wb-table-sort="client|server"]`; sortable headers use `th[data-wb-sort="key"] > .wb-table-sort` with a native button, or a server-rendered link in server mode.
- Use `WBTableSort` for controls, icons, localized announcements, `aria-sort`, and client comparisons. Load the shipped `webblocks-icons.css` for the existing arrow masks; no icon runtime is needed. Do not copy sorting CSS/JS into downstream apps.
- Client mode requires a complete local dataset with one header row, one body, and no spanning cells. Use explicit `data-wb-sort-type` and raw cell `data-wb-sort-value` for formatted numbers/dates.
- Paginated/remote lists use server mode. Hosts own allowlisted queries, filters, full-dataset ordering before pagination, and the actual rendered sort state. A request does not change the current rows or `aria-sort`.
- AJAX hosts cancel `wb:table-sort:request` and call `WBTableSort.update` only after rendering a successful response; hosts own loading, race handling and inline errors. Destroy/reinitialize when replacing headers.
- Keep `Actions` and selection columns unsortable and retain the standard table/card/footer contract.

## Overlays And Feedback

- Use one shared `#wb-overlay-root.wb-overlay-root`.
- Use `wb-modal` for dialog and destructive confirmation flows.
- Do not use browser `confirm()` or `alert()` as product UI.
- Use inline `wb-alert` for validation, blocking and user-correctable errors, persistent warnings, and operation results that need to stay visible. Panels may use inline alerts for all action results.
- Use `wb-toast` for acknowledgements that can expire.
- Do not create duplicate overlay roots, custom overlay stacks, or project-local modal systems when WebBlocks UI primitives fit.
- Modal/drawer focus excludes closed disclosure bodies, hidden/inert nodes, disabled controls and negative tabindex. Keep focus containment in the shared runtime; do not add a competing host trap.

## Native anchored overlays

- Existing dropdown/popover markup stays supported. Add `popover="manual"` to
  `wb-dropdown-menu` or `wb-popover-panel` to opt into native top-layer rendering.
  Keep the existing wrapper, hooks, classes, modifiers and public APIs.
- Native panels normally remain in source DOM, non-modal, with browser visibility mirrored
  by the shared manager. UI still owns positioning, ARIA, grouping, persistence,
  close guards and nested overlay cleanup. Do not add a parallel click handler.
- Prefer manual native state to retain all WebBlocks policies. `popover="auto"`
  browser hides are reconciled but cannot be canceled by WebBlocks guards; native
  closing beforetoggle is not cancelable. Persistent panels require manual state.
- Externally targeted native panels may temporarily join their invoker’s active
  native/focus scope; the manager restores their source parent after close.
- Optional matching popovertarget must not double-toggle. Direct native methods
  reconcile asynchronously after initialization; use existing WB hooks/APIs to
  initialize and position the panel. Native opening can be canceled cleanly.

## Native modal, drawer, and command palette roots

- Existing div roots remain supported. Native roots are `dialog.wb-modal` with
  the existing `wb-modal-dialog`, `dialog.wb-drawer` with direct header/body/footer,
  or `dialog.wb-cmd-backdrop` with the existing `wb-cmd-dialog`.
- Open through existing WBModal/WBDrawer/WBCommandPalette APIs or data hooks
  with WebBlocks loaded. The command palette also retains its keyboard shortcut.
  The shared manager owns `showModal`/`close`, native child layers and runtime
  state. Do not initialize with open/is-open, popover or a second controller.
- Give dialogs accessible names; do not add a duplicate dialog role/modality or
  root tabindex. Native backdrops, inertness and autofocus remain browser-owned.
- Retain close-request guards for Escape, outside, close/dismiss, native cancel
  and dialog-form submission. Direct native close is a programmatic bypass;
  its asynchronous close event reconciles shared state and lifecycle events.
- Compose menus, popovers, tooltips and feedback with the shipped APIs so they
  remain in the active native subtree. Do not access internal native layers.
- Native drawer roots omit the root slide transform to preserve unclipped child
  layers; legacy div drawers retain their original transitions.

## Interface copy

Use sentence case for headings, navigation, breadcrumb labels, controls and
table labels. Follow the locale's spelling rules and preserve product names,
acronyms and authored record titles. Short labels and brand taglines omit the
terminal period. Write the intended casing in the source text or translation.
Do not use CSS to uppercase or capitalize interface copy. Use the shared
breadcrumb component for the decorative slash and its spacing.

## Branding

Admin, auth, and sidebar product brand marks should follow `docs/admin-product-brand.md`: project-owned inline SVG components using `currentColor`, standard WebBlocks UI sizing classes, no default `img`/`picture`/CSS-mask shell marks, and separate favicon/app icon files.

## Browser page titles — approved 2026-11-26

- Product panels, workspaces, sign-in, password recovery and product-owned error screens use `{localized page title} - {product name}` with the literal ` - ` separator. Put distinguishing page information first and the canonical product name last, exactly once. With no page title, render the product name once. A standalone single-purpose tool may keep its descriptive product title when it has no separate screen.
- Reuse the localized visible page title and current breadcrumb, including record, edit-action and named-parent meaning: `Record type: Record name`, `Action + record type: Record name`, and `Edit profile: {name}` using the authenticated account's current name. Put a named parent before the record name when applicable. Keep the product suffix out of the heading and breadcrumb; preserve product-name text inside authored record titles.
- Use one product-owned server-side helper/layout boundary, escaped text and one `title` element. Do not add a global JavaScript title repair handler. Preserve normal framework title updates on existing dynamic screens without introducing a runtime.

## Product favicons and app icons — approved 2026-11-26

- Reuse each product's own approved recognizable mark as standalone files, separate from the inline `currentColor` shell component. Standalone SVG artwork must not depend on page CSS. Do not invent a new brand, force a squircle/container or bind icons to the user's accent.
- Keep an SVG favicon, 16 x 16 and 32 x 32 PNG fallbacks, a multi-size ICO with 16/32/48 px images, and a 180 x 180 Apple touch icon. Declare used assets explicitly in one shared product head partial/helper with appropriate media types and size metadata on panel, auth and product-owned error screens.
- Only an actual PWA/installable manifest needs 192 x 192, 512 x 512 and an appropriate maskable icon. Preserve existing PWA identity, scope and behavior; do not create a PWA for this rule.
- Version asset URLs when content changes, preferably with a content hash. Verify nonempty files, actual dimensions (including ICO frames), successful responses and media types; inspect the mark at 16 and 32 px in light and dark browser chrome. Keep product-specific contrast decisions.
- Keep package assets namespaced without overwriting the host's root favicon. Preserve configured public CMS site favicons, branding and SEO. Inventory retained files and manifest references; remove obsolete assets only after reference and installation/package-flow checks.

## Semantic interface icons — approved 2026-11-26

Shared concepts/actions use the same icon across products, sidebars, page links
and controls. Names below are the suffix after `wb-icon-`:

| Concept | Icon |
|---|---|
| Dashboard | `layout-dashboard` |
| Profile / users | `user-round` / `users` |
| Settings / security | `settings` / `shield-check` |
| Languages | `languages` |
| Pages / documents | `file-text` |
| Extensions | `plug` |
| History | `history` |
| View / edit / delete | `eye` / `pencil` / `trash` |
| Add / save | `plus` / `save` |
| Search / copy | `search` / `copy` |
| Refresh / check for updates | `refresh-cw` |
| Download / install an update | `download` |
| Open an external destination | `external-link` |

- Match the actual concept/action, not a similar label. Document product-specific domain concepts and justified exceptions in the product's focused UI contract. Headings need no icon; when present, match the corresponding navigation concept.
- Check literal and dynamically selected names against the exact pinned UI release's `packages/webblocks/dist/webblocks-icons.json` registry and `webblocks-icons.css`, together with that release's `dist/ai/contract.md`. Resolve shipped CSS aliases to their registered base glyphs; a fallback glyph is not proof of support. Do not guess names from another library or upgrade all UI pins for this rollout.
- Sidebar group icons are direct `i.wb-icon.wb-nav-group-icon` children of `wb-nav-group-toggle`. Every `a.wb-nav-group-item` has one meaningful decorative `i.wb-icon[aria-hidden="true"]` followed by a label span; use the item's icon or the group icon as fallback. Group, child and top-level sidebar icons are 18 x 18 px. Apply exactly 18 px inline-start padding once to the direct `wb-nav-group-items` container; no extra wrapper, child margin or second indent. For an older pin with different defaults, use only a sidebar-scoped product CSS adjustment, never a vendored-runtime patch. Preserve routes, current state, active-child expansion and UI ownership of open/closed state. Other controls retain shipped component/icon sizes, including mobile shell controls.
- Decorative icons beside text use `aria-hidden="true"`. Icon-only native buttons/links have a meaningful localized accessible action name. Preserve keyboard behavior and the existing tooltip contract; icons/color never replace required text or accessible state.
- Product logos, favicons, authored content illustrations and game artwork are separate from functional interface icons. No new icon library, runtime or plugin is authorized.

## Rollout boundaries for these three rules

These locally approved 2026-11-26 rules supplement an older pinned contract
that does not yet contain them; they do not authorize using unshipped APIs or
icons. Apply them only to product-owned web surfaces. Preserve public-site SEO,
editorial content titles, custom-site branding, CMS package/host ownership,
Craft's native control-panel shell, native-app identity and the separate game
interface system. Packages must not replace unrelated host titles or favicons.
Document each exception's owning surface, reason and retained behavior. Do not
migrate legacy frameworks, redesign unrelated UI, add general CSS/JS or patch
vendored runtimes. Report changed files, retained exceptions, validation and
missing browser checks. Commit, merge/main integration, push, version bump,
tag/release, publication, deployment, installation and consumer updates remain
separate operations requiring fresh operator approval after the change report
for this rollout.

## Topbar Menus

- Use `wb-theme-switcher` for preset/accent selection. Its trigger uses `wb-theme-switcher-trigger` with the complete palette-icon + chevron anatomy; hosts provide menu labels and choices, not project-local trigger styling.
- Use `wb-language-switcher` for locale selection and choose one explicit trigger variant: `--code` (recommended default: code + chevron), `--icon` (icon only, the one variant without a chevron), or `--icon-code`.
- Give every language menu item the same anatomy in every variant: a `wb-language-switcher-item-code` code span followed by the language's own name. Code-only and name-only items are non-conforming.
- Use `wb-auth-entry` for guest login entry and choose `--icon`, `--label`, or `--icon-label`.
- Use `wb-user-menu` for authenticated account actions and choose `--full`, `--compact`, or `--avatar`; add `--responsive` when it should collapse on narrow screens.
- Render `wb-auth-entry` and `wb-user-menu` as mutually exclusive auth states; the host decides which state applies.
- Reuse the shipped `wb-dropdown` runtime. Do not add project-local language/user dropdown JavaScript when the canonical composition fits.
- From v2.52.2, Down and Up enter a standard dropdown even after a click. Use native `a.wb-dropdown-item[href]` or `button.wb-dropdown-item`, including submit buttons in separate forms. Focus moves without changing selection or submitting a form. Keep native activation and field keys. No submenu hooks, menu roles or host keyboard handler are required.
- Neutral dropdown invokers use runtime-owned `aria-expanded="true"` for a persistent accent fill/border, separate from hover and keyboard focus. Menu rows use full-row hover, an inset focus outline and a persistent `is-active` selection fill with a decorative check. Existing `wb-icon-check` content suppresses the automatic mark; submenu arrows remain independent. Hosts still provide selection semantics and own locale availability. Never use `is-active` to mirror an invoker's open state or copy this CSS into a consumer.
- Hosts own locale URLs and labels, current-language state, guest/authenticated state, login URLs, user identity, authorization, conditional items, CSRF, and POST logout behavior.
- Language code casing is content-defined; do not generate it with CSS text transformation.

## Lists

- The reset drops markers on every `ul`/`ol` so structural lists — nav, breadcrumb, pagination, tabs, `wb-inline-list` — do not each have to opt out. Marker-bearing lists opt back in explicitly.
- Use `wb-rich-text` for rendered editor output; its lists already carry markers and need no extra class.
- Use `wb-marker-list` on the `ul` or `ol` itself for hand-authored bullet or numbered prose lists outside a rich-text wrapper. Nested lists inherit it; do not repeat it on a child list.
- `wb-list` is the framed list-group surface built from `wb-list-item` rows. It is not a marker list and never restores bullets.
- New or rewritten `wb-list` and `wb-link-list` collections use native `ul` or `ol` roots with direct `li` children. Use `ol` when order conveys meaning. Static rows may be `li.wb-list-item` or `li.wb-link-list-item`; interactive rows put a native link/button inside the `li`, retaining the row classes on that control. Legacy div/direct-link layouts remain compatible; do not reproduce them in new markup. Keep list headings outside the list, not as non-li children.
- Do not write project-local `list-style` rules to bring markers back. That is exactly what `wb-marker-list` exists for.

## Native Form Controls

- Bind visible settings-row headings to their controls with native `label[for]` and matching control IDs. Connect descriptions with `aria-describedby`; a nearby div/strong or generic enabled-state label does not name the setting.
- Group controls that share a question in `fieldset.wb-fieldset` with a first-child `legend` and `.wb-fieldset-body` around the individually labelled controls. Keep native choice names, states and disabled behavior. `wb-form-group` remains a general layout helper.
- Use `wb-file` on `input[type="file"]`, `wb-color` on `input[type="color"]`, and `wb-range` on `input[type="range"]`.
- These are native controls, not composite widgets. Preserve the matching HTML input type and browser behavior.
- Use their `-sm`, `-lg`, and `-error` variants where needed; keep labels, hints, and errors in the canonical `wb-field` contract.
- Hosts own accepted file types, size limits, values, validation, upload handling, and any live range-value output. Do not add project-local replacement styling when these primitives fit.

## Password Generation And Clipboard

- Use `data-wb-password-generate` with `data-wb-target` inside the standard `wb-input-group` contract. Use `data-wb-password-confirm` when one generated value should fill both password fields.
- Use the general `data-wb-copy` hook with `data-wb-target` for passwords, API keys, URLs, code, identifiers, and other copyable values. Do not create password-specific or product-specific Clipboard handlers.
- WebBlocks UI owns cryptographic generation, copy empty-state, Clipboard API feedback, localized live announcements, `WBPasswordToggle` synchronization, and repeat-safe initialization. Hosts still own password policy, validation, authorization, and submitted values.

## Navigation Groups

- Define a cascading dropdown with `button.wb-dropdown-item[data-wb-toggle="submenu"]` immediately followed by its `.wb-dropdown-menu` inside the parent panel. `WBDropdown` owns arrow indicators, hover and touch handling, positioning, keyboard navigation and focus return.
- Put `data-wb-nav-group` on the `.wb-nav-group` container. The existing
  div/button structure and native `details > summary` use the same
  `.wb-nav-group-toggle` and `.wb-nav-group-items` classes.
- Native state follows `open`. Keep the summary as the first child and let
  the browser expose its expanded state. Legacy groups use `is-open` and
  `aria-expanded` through the runtime.
- The runtime honors `data-wb-nav-group-open` and active items on initialization,
  handles mixed sibling accordion groups, and keeps the `WBNavGroup` API.
  Native lifecycle events follow the asynchronous, coalesced browser `toggle`.
- Do not invent a project-local toggle attribute or copy nav-group click handlers into downstream JavaScript.

## Accordion

- UI renders a CSS-only inline-end chevron on every heading, independent of host
  artwork. Remove manually supplied disclosure icons when upgrading. The
  indicator follows native/legacy state, RTL and reduced motion.
- Existing button/div accordion patterns remain supported. For native disclosure,
  use `details.wb-accordion-item > summary.wb-accordion-trigger` followed by one
  `wb-accordion-body`, optionally inside `wb-accordion-content`.
- Native `open` owns state; do not recreate it with `is-open`, `aria-expanded`,
  a button role, or a tabindex. Use a group-unique shared `name` for single-open
  behavior without JavaScript; omit it for independent disclosure.
- `WBAccordion` accepts native summary triggers. Native `wb:accordion:toggle`
  follows the browser's asynchronous, coalesced `toggle` event. The runtime's
  `data-wb-accordion-single="true"` also supports mixed groups and preserves
  nested accordion state. Hosts must not add a competing summary click handler.

## Collapse panels

- UI owns the inline-end chevron on every panel heading, as for accordion.
  Remove host-provided disclosure icons when upgrading; external buttons are unchanged.
- Existing div/button panels and standalone collapse remain supported. Native
  panels use `details.wb-collapse-panel > summary.wb-collapse-trigger` followed
  by one `wb-collapse-body`, optionally inside `wb-collapse`.
- Use native `open` for state; do not duplicate summary semantics with `is-open`,
  `aria-expanded`, a button role or tabindex. Native interaction and natural
  content height work without JavaScript.
- `WBCollapse.open/close/toggle(id)` and optional external `data-wb-collapse`
  controls target the details root id. External controls require the runtime;
  hosts render their initial ARIA state and UI synchronizes subsequent changes.
  Hosts must not install a competing summary click handler.

## Tabs

- Pair each `.wb-tabs-btn[data-wb-tab="panel-id"]` with a `.wb-tabs-panel#panel-id` inside the same `.wb-tabs` container.
- The host owns only the initial active tab. It may render inactive panels with `hidden` and `aria-hidden="true"` for first paint; WebBlocks UI removes and reapplies those states as tabs change.
- WebBlocks UI owns `is-active`, `hidden`, `aria-hidden`, `aria-selected`, `tabindex`, keyboard navigation, and `wb:tabs:change` after initialization.
- Horizontal tab arrows follow the navigation row's computed writing direction (or the tabs container when no row exists): Left advances in RTL, Right advances in LTR. Up/Down, Home/End, wrapping and state synchronization stay shared-runtime-owned. Individual label direction does not reverse row order.
- Do not add project-local panel visibility synchronization. Listen to `wb:tabs:change` only for domain state such as mirroring the active tab into a server field; prefer `data-wb-tabs-field` for that common case.

## Forbidden Patterns

Do not introduce these in new downstream work:

- `wb-panel` or `wb-box` as generic framed surfaces
- `ul.wb-list` or `ol.wb-list` used to restore list markers; `wb-list` is the framed list-group surface and `wb-marker-list` is the marker list
- project-local replacements for `wb-dashboard-shell`, `wb-auth-shell`, or `wb-settings-shell`
- project-specific admin table wrappers that replace `section.wb-card > .wb-card-body > .wb-table-wrap`
- duplicated modal roots
- browser `confirm()` or `alert()` for product UI
- Tailwind, Vite, React, Vue, Inertia, Livewire, or another UI layer to replace WebBlocks UI surfaces
- custom CSS or JavaScript before shipped WebBlocks UI composition is proven insufficient

## Public Media Patterns

- Use the opt-in `wb-background-media` primitive when an existing semantic root needs host-owned background media. Supply the safe image URL and position through `--wb-background-media-image` and `--wb-background-media-position`, then choose no modifier for the soft default overlay or add `wb-background-media--overlay-none`, `wb-background-media--overlay-medium`, or `wb-background-media--overlay-strong`. The host owns media selection, URL safety, and accessible content; the background image remains decorative.
- Use `wb-gallery` for equal-tile inline image collections and shared modal viewing.
- Use `wb-gallery--physical-auto` for automatic, upright packing at one shared
  physical scale. Figures are direct grid children with positive
  `data-wb-gallery-physical-width` / `data-wb-gallery-physical-height` in the same
  unit. Hosts supply actual measurements; pixel dimensions are not physical
  measurements. UI preserves relative sizes, uses contain, measures captions
  and observes DOM/size changes. It may change visual positions but never DOM
  or keyboard order. Tiny works stay tiny; retain an accessible selection/viewer
  route. Invalid visible measurements fall back to the standard grid. Do not
  author internal positions/ready state or combine layout modes. Use
  `WBGallery.update` for immediate refresh/restart and `WBGallery.destroy` for
  explicit teardown; grouped `wb-gallery--physical-scale` stays supported.
- Use `wb-slider` for track-based media/content carousel sections.
- `WBSlider` owns inactive-slide `inert`/focus suppression and moves focus to the root only when a transition would hide it. Preserve authored focus attributes; do not add a competing host focus manager. Call `WBSlider.update` after slide/control structure changes and `WBSlider.destroy` before unmounting.
- Autoplay pauses on focus entry until explicitly re-enabled through the existing autoplay option/update lifecycle. Hover and live reduced-motion pauses also apply to manual navigation and update; keep their timer/listener management in `WBSlider`.
- Keep slider anatomy explicit: `.wb-slider > .wb-slider-viewport > .wb-slider-track > .wb-slide`, with optional `.wb-slide-media`, `.wb-slide-content`, `.wb-slider-controls`, and `.wb-slider-dots`.
- Prefer real `img` or `picture` elements with `wb-slide-media`; coverage is handled by shipped `object-fit: cover` CSS.
- Do not replace `WBSlider` with project-local carousel JavaScript unless the shipped behavior is proven insufficient.

## Review Checklist

Before finishing downstream UI work, verify:

- the screen starts from the correct shell
- generic framed surfaces use `wb-card`
- forms use shipped field/input/button primitives
- admin tables follow the table/action contract
- destructive actions use WebBlocks modal confirmation
- feedback uses `wb-toast` or `wb-alert` according to persistence and severity
- custom CSS/JS is narrow and justified
- no forbidden vocabulary or framework UI layer was introduced

## Charts

- Use `.wb-chart[data-wb-chart="line"]` or `data-wb-chart="bar"` with a semantic source table.
- UI owns SVG rendering, scales, readouts, keyboard behavior and container resizing.
- Hosts own data, localized labels, authorization, aggregation and any `wb-modal` containing the value table.
- An empty `data-wb-chart-value` means missing; zero means measured zero. Never infer or fill missing records in UI.
- Keep tables accessible, use `WBChart.update` after host changes, and `WBChart.destroy` before unmounting.
- Do not copy the renderer into a downstream app or introduce a second chart library.

## Bounded measurements

- Use native `meter.wb-meter` for a measurement within a known range, such as a poll share.
- Supply native `min`, `max` and `value`, an accessible name and visible localized value text.
- Preserve meter semantics; do not label measurements as task progress or add a progressbar role.
- UI owns the themed track and fill without JavaScript or inline CSS. Hosts own values, validation, formatting, aggregation and visibility.
- Keep the same scale for compared values. Multiple-choice poll options remain independent percentages.

## Rating

Use the existing empty `span.wb-rating-stars` with `--wb-rating-value` as a
percentage, `role="img"` and a localized accessible numeric label. UI draws five
fixed SVG masks matching `wb-icon-star-filled`, clips fractional fill from inline
start in LTR/RTL and visually clamps the value to 0–100%. Main UI CSS contains
the masks; no icon stylesheet, child icons or JavaScript is required. Retain the
existing size and color properties. `wb-rating-input` uses the same SVG mask on
native submit buttons, keeping the original `★` fallback text, name/value,
localized accessible labels and server-rendered `aria-pressed`. Enabled hover
previews the pointed value; leaving restores selection. Preserve disabled,
keyboard/focus and optional shared busy/adjacent feedback behavior. No child
icons or separate submission handler are needed. Hosts own calculation, storage
and submission.


## Task progress

- Prefer native `progress.wb-progress-bar` for new task-completion indicators.
  Use valid `max` and `value`; zero is measured zero, while an omitted `value`
  means indeterminate. Do not add `min` or a competing ARIA value state.
- Supply an accessible label and visible localized status text. Native progress
  needs no WebBlocks JavaScript or child `wb-progress-bar-fill`.
- Existing div/fill markup and width-based updates remain supported. The same
  color and thin/thick modifiers work with both structures. Native state follows
  `value`, not `wb-progress-bar-indeterminate`; hosts update the native value.
- Use `meter.wb-meter` for bounded measurements, and progress for work in flight.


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

## Opt-in card media

New framed card images use `wb-card-media--frame` and a direct `wb-card-media-viewport`; keep captions outside the viewport. Fit, aspect, surface and thumbnail size are independent. Use `wb-card--media-start`, `wb-card--media-end` or `wb-card--media-overlay` with `wb-card-content` only on explicitly enabled new layouts. Preserve all legacy card/media anatomy and aspect-auto behavior. Never nest an interactive media link or viewer trigger in a linked whole card. See package INTEGRATION.md for the complete API.

## WebBlocks Action Feedback

For small adjacent outcomes, opt in with `data-wb-action-feedback="adjacent"`
or `begin(..., {inline: 'adjacent'})`. Use `wb-action-feedback` for aligned
wrapping layout and `wb-action-result` for a dedicated optional live slot.
The runtime owns pending/result icons, localized text announcements and
cleanup; the invoked control keeps its content/name/size and the existing
registry guards form/modal work. This mode adds no generic progress bar.

Only verified outcomes go to `finish({status: 'success'|'error', message})`.
Plain `finish()` is cleanup without success. Instant/external completed work
can call `WBActionFeedback.result(control, {status, message, feedbackTarget})`;
it never releases a pending request. Messages persist until the next operation
or `clearResult(control)`, which retains authored slots. Hosts own localized
messages (`data-wb-action-success`/`data-wb-action-error` fallbacks), transport,
domain validation, favorite/pin state and recovery. No invented outcomes,
timed unlocks, duplicate result mechanisms or inserted HTML labels.

Copy and password generation use the shared renderer when opted in, retaining
their existing localized attributes and status targets. Migrate dedicated
targets from `wb-alert`/`wb-sr-only` to `wb-action-result` for this mode.
Slots selected by `data-wb-action-result`/`feedbackTarget` stay connected,
outside busy controls and in the same overlay. Invalid explicit slots reject
`begin` before acquiring a lock. Keep `webblocks-icons.css` for the shipped
`check`/`triangle-alert` glyphs. Existing default hooks, contextual validation
alerts and detailed job progress remain compatible. See the public contract
and `docs/action-feedback.html` for the seven action examples.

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

Error input/select/textarea/file/color boundaries use `--wb-control-error-border`, including focus, to retain readable error state in light and dark themes. Route-link navigation styled with tab classes is not initialized as a tablist unless it contains paired in-page tab controls and panels.
