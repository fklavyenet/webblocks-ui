# Downstream UI Review Checklist

Use this checklist after downstream UI changes that use WebBlocks UI.

## Shell

- [ ] Admin and dashboard screens use `wb-dashboard-shell`.
- [ ] Auth screens use `wb-auth-shell`.
- [ ] Settings screens use `wb-settings-shell`.
- [ ] No project-local shell wrapper duplicates a shipped shell pattern.

## Desktop sidebar visibility

- [ ] Desktop full-hide is explicitly enabled on the sidebar, with an always-visible restoring button outside it. Existing consumers without opt-in remain unchanged.
- [ ] UI owns viewport-specific visibility, ARIA, inert state, focus return and an optional product-scoped browser preference. No host controller or mutable desktop/mobile shared preference exists.
- [ ] Desktop has no backdrop/scroll lock; mobile Escape, backdrop, close button and grouped links close the drawer. Reload, 768/769 px transitions, blocked storage, keyboard focus, light/dark and LTR/RTL are checked with source and dist.

## Persistent dashboard header

- [ ] New brand-first headers explicitly use `wb-dashboard-header--split`, one direct brand column and one navbar column. The brand matches the shell sidebar width; the toggle follows the brand inside the navbar. The entire top bar and bottom divider retain their geometry when only navigation/footer below are hidden.
- [ ] Older v2.50.0 header markup retains its computed geometry. Source/dist checks include the new split anatomy, custom sidebar width, RTL, 320px wrapping and extra navbar rows without host measurement.

- [ ] The optional header shell has one direct header, one product brand and an external restoring toggle. Existing shells stay unchanged.
- [ ] Brand position survives desktop collapse/reload. Mobile drawer/backdrop start below the actual header, including stacked/wrapped headers and RTL, without host height measurement.
- [ ] The panel icon is static and unfilled, its button uses a pointer cursor, and localized action names, keyboard activation and focus return stay shared-runtime-owned.
- [ ] Source/dist checks cover 320 px, 768/769 px, long identity text, multirow headers, internal scrolling, light/dark and LTR/RTL.

## Surfaces

- [ ] Generic framed content uses `wb-card`.
- [ ] No new generic `wb-panel`, `wb-box`, or project-local framed surface appears.
- [ ] Card header, body, and footer roles are clear and not over-wrapped.

## Tables

- [ ] Admin lists start with a page-level `wb-page-header`.
- [ ] Filters appear before the list card.
- [ ] Submitted filters use localized Filter and Reset labels. Reset restores defaults within the current scope and appears when it changes filter or controlled sort state. Live search uses the input’s built-in clear control.
- [ ] Selected non-default filter fields use `wb-field is-filtered` inside `wb-filter-bar`, with direct native controls and current theme tokens. Hosts update the class on selection/reset/clearing using scoped defaults; the state adds no status text/chips or implied request success and preserves focus, select arrows and disabled/error appearance.
- [ ] Tables live in `section.wb-card > .wb-card-body > .wb-table-wrap`.
- [ ] Action columns have an explicit `Actions` header.
- [ ] Row actions use `td.wb-table-actions` and `.wb-action-group`.
- [ ] Pagination lives in `.wb-card-footer`.
- [ ] Compact key columns use `th.wb-table-key` without replacing semantic table markup.
- [ ] Table sizing stays automatic unless `wb-table-fixed` is explicitly selected; widths use `wb-table-col`/`--wb-table-col-width` on colgroup columns or first-row cells in fixed layout. Fit/key/action columns receive adequate explicit space in fixed layout.
- [ ] Cell wrapping/nowrap is explicit; ellipsis uses a text-only `wb-table-truncate` child with access to the complete value. Keys, actions and sort controls are not clipped. Narrow layouts scroll inside `wb-table-wrap`.
- [ ] Sorting uses `WBTableSort` with explicit client/server mode; paginated data is sorted by the server before pagination, and AJAX sort state is committed only after successful data rendering.

## Detail Lists

- [ ] New and rewritten `wb-detail-list` roots are `dl` elements; each direct `wb-detail-row` groups a native `dt.wb-detail-label` followed by `dd.wb-detail-value`. No new div/span substitutes, fake ARIA semantics or JavaScript repair exists.
- [ ] The root uses the default ruled horizontal, `wb-detail-list--borderless` horizontal, or `wb-detail-list--stacked` indented presentation; all preserve native semantics without JavaScript.
- [ ] Field/value table summaries and comparable records retain native table markup with row headers and an accessible table name. Read-only summaries have no invented `Actions` column. The page name or visual columns did not decide the element.
- [ ] Long terms, multi-paragraph descriptions, machine strings, nested lists, light/dark themes, 640 px stacking, narrow layouts and logical RTL indentation remain readable. Unrelated `dl` elements are unaffected.
- [ ] Old div/span-only consumers retain their original v2 layout and typography as deprecated compatibility support. Migrate them when rewriting templates; do not require an immediate migration or remove support in a compatible release.

## Forms

- [ ] Settings-row controls have native labels matching their visible setting headings; help text is connected with `aria-describedby`.
- [ ] Forms use shipped field and input primitives.
- [ ] Native file, color, and range inputs use `wb-file`, `wb-color`, and `wb-range` with the matching HTML input type.
- [ ] Submit actions stay in the owning form or card footer.
- [ ] Validation feedback appears near the field, form, card, or section it belongs to.
- [ ] Password generation uses `data-wb-password-generate`, copying uses the general `data-wb-copy` hook, feedback is localized, and no page-local random or Clipboard handler exists.

## Overlays

- [ ] Confirmations use `wb-modal`, not browser `confirm()`.
- [ ] The page uses one shared `#wb-overlay-root`.
- [ ] No custom overlay stack or duplicated modal root was introduced.

## Feedback

- [ ] Operation results that need to stay visible, validation, blocking and user-correctable errors, and persistent warnings use inline `wb-alert`.
- [ ] Acknowledgements that can expire may use `wb-toast`.
- [ ] Toasts do not block page interaction or behave like modals.

## Branding

- [ ] Admin, auth, and sidebar brand marks follow `docs/admin-product-brand.md`.
- [ ] Brand marks are project-owned inline SVG using `currentColor`.
- [ ] Brand mark markup avoids default `img`, `picture`, CSS-mask shells, and width/height attributes.

## Browser page titles — approved 2026-11-26

- [ ] Panel, workspace, sign-in, password recovery and product-owned error titles use `{localized page title} - {product name}` with literal ` - `, one final product suffix, or just the product name when the page title is empty.
- [ ] The localized heading and current breadcrumb share the page/record/edit-action/named-parent meaning; profile editing uses the authenticated account's current name. Visible headings/breadcrumbs omit the product suffix; authored record titles retain their text.
- [ ] One product-owned server-side helper/layout emits escaped text and one `title`; existing dynamic framework updates remain intact without a global JavaScript repair handler.

## Product favicons and app icons — approved 2026-11-26

- [ ] Standalone files reuse the approved product mark, separate from inline `currentColor` shell SVGs; favicon SVGs work without page CSS. No rebrand, forced container/squircle or user-accent binding was introduced.
- [ ] The retained set includes SVG, PNG 16/32, ICO frames 16/32/48, and Apple 180. Only an actual PWA/installable manifest adds 192/512 and an appropriate maskable icon, preserving its identity, scope and behavior.
- [ ] A shared product head explicitly declares assets with correct media types/size metadata on panel, auth and product-owned error screens; URLs change with content, preferably by hash.
- [ ] Files are nonempty, actual dimensions/ICO frames and successful responses/media types were checked, and 16/32 px marks were inspected in light/dark browser chrome with product contrast preserved.
- [ ] Retained files and manifest references are inventoried. Obsolete assets are removed only after reference and installation/package-flow checks; package assets stay namespaced and host root/public CMS site favicons remain intact.

## Semantic interface icons — approved 2026-11-26

- [ ] Shared concepts/actions match the AI contract's dictionary across navigation, page links and controls; domain concepts and justified exceptions are documented in the product's focused UI contract.
- [ ] Literal and dynamic icon names were checked against the actual pinned release's AI contract, icon registry and shipped icon CSS, resolving CSS aliases to registered base glyphs; fallback glyphs were not accepted as evidence. No blanket pin upgrade, new icon library/runtime/plugin or vendored patch was introduced.
- [ ] Sidebar groups use direct `i.wb-icon.wb-nav-group-icon` elements and each child link has one meaningful decorative icon then a label span. Group, child and top-level icons are 18 x 18 px; the direct items container applies exactly 18 px inline-start padding once without extra wrappers/margins/indent. Older-pin adjustments are sidebar-scoped; routes, current state, active-child expansion and shared runtime state ownership remain intact.
- [ ] Other controls retain shipped sizes, including mobile shell controls. Headings need no icon; an optional heading icon matches its navigation concept.
- [ ] Decorative icons use `aria-hidden="true"`; icon-only native controls have localized accessible action names. Keyboard behavior/tooltips, required text and accessible states remain intact.

## Rollout boundaries for these three rules

- [ ] The local 2026-11-26 approval supplements older pinned contracts without requiring unshipped icons/APIs. Public SEO/editorial titles, custom-site branding, CMS package/host ownership, Craft native control-panel shell, native-app identity and the separate game interface system are preserved. Standalone single-purpose tools may retain descriptive product titles where no separate screen exists.
- [ ] Each exception records its owning surface, reason and retained behavior. Product logos, favicons and authored illustrations remain separate from functional icons; unrelated host screens are untouched.
- [ ] No framework migration, unrelated redesign or new general CSS/JS was introduced. The change report lists files, retained exceptions, validation and missing browser checks.
- [ ] Commit, merge/main integration, push, version bump, tag/release, publication, deployment, installation and consumer updates wait for fresh operator approval after this rollout's change report.

## Custom CSS/JS

- [ ] Dropdown invokers retain a visible ARIA-owned open fill after hover ends; menu row hover, selected/check and keyboard focus states remain distinct in light/dark modes. Disabled/semantic variants, submenu arrows, native/legacy overlays and host selection semantics are preserved without duplicate checks or local state/style patches.
- [ ] Preset/accent dropdowns use the shipped `wb-theme-switcher` palette-icon + chevron trigger.
- [ ] Standard dropdowns support arrow entry from closed and clicked triggers, wrapping, Home/End, Escape and both Tab directions. Check visible focus without scrolling, selection changes or unintended submissions. Run `tests/dropdown-keyboard.html` with source and dist for form buttons, links, disabled/hidden items and mixed controls.
- [ ] Custom CSS/JS was added only after shipped composition proved insufficient.
- [ ] Any custom CSS/JS has a narrow role and does not create a parallel UI layer.
- [ ] Navigation groups use `data-wb-nav-group` on the container and do not duplicate the shipped toggle behavior.
- [ ] Tabs pair controls and panels by id, and no project JavaScript duplicates panel visibility or accessibility state.
- [ ] No Tailwind, Vite, React, Vue, Inertia, or Livewire UI layer was introduced for WebBlocks UI surfaces.

## Tests

- [ ] Automatic physical galleries use direct figures with valid physical
  measurements in one unit; all media frames share one scale without cropping
  or rotation. Add/remove, metadata/caption changes, narrow widths, RTL, invalid
  data, empty grids, teardown/restart and the shared viewer are covered. DOM
  order stays intact; tiny works have an accessible selection/viewer route.

- [ ] Stack gaps ignore non-rendered children, preserve size-only block-flow roots, respect explicit gap utilities/component gaps, reset nested defaults, and retain authored margins without doubling layout spacing.
- [ ] New or rewritten `wb-list` and `wb-link-list` collections use `ul`/`ol` with direct `li` children; interactive rows retain native buttons/links, separators and full-height card layout. Existing div/direct-link consumers remain compatible.
- [ ] Canonical build and validation commands do not require Node, npm, Playwright, or another downloaded runtime.
- [ ] Existing downstream tests or smoke checks still pass.
- [ ] UI changes were reviewed for shell, table, overlay, feedback, and responsive behavior.
- [ ] If no tests exist, the remaining risk is stated clearly in the final response.

## Bounded measurements

- [ ] Read-only ratings retain empty-span markup, percentage fill and accessible numeric labels. Source/dist checks cover fixed SVG geometry, fractional and zero/full values, fonts, sizes, colors and LTR/RTL without icon CSS or JavaScript. Native SVG rating inputs retain fallback text, submitter/hidden-field values, pressed state, enabled hover preview/restore, disabled behavior, native keyboard focus/activation and shared busy/adjacent feedback. Run `tests/rating-input.html` for source/dist checks.

- [ ] Bounded measurements use native `meter.wb-meter` with valid values, accessible names and visible localized value text.
- [ ] Zero/full values, long labels, light/dark modes and narrow layouts remain legible without JavaScript.

## Native disclosure and progress

- [ ] Native accordion/collapse use browser-owned open state and UI-owned chevrons; host markup does not add a second disclosure indicator.
- [ ] Modal/drawer keyboard tests include closed disclosure bodies and dynamic focus candidates in both Tab directions.
- [ ] Task progress uses labelled native progress with value/max, or the supported legacy div/fill pattern; unknown work omits the native value.


## Native dialog roots

- [ ] Native modal, drawer, and command palette roots open through the shared manager, use showModal, have accessible names and no authored open/is-open/root tabindex.
- [ ] Native cancel and dialog-form guards, direct close cleanup, returnValue, reopen races and body-lock/focus restoration work with source and dist.
- [ ] Native/legacy nesting and anchored menus, tooltips and feedback stay visible and interactive in the native modal subtree.


## Native anchored overlays

- [ ] Legacy/native dropdown and popover use the same public APIs, placement and accessible controls.
- [ ] Manual native panels retain guards, persistence and group policy; auto-state limitations are documented.
- [ ] Native toggles, canceled opening, invoker default prevention, fast reopen and lifecycle/ARIA reconciliation work in source and dist.
- [ ] Native/legacy nesting, modal/drawer hosts, viewport bounds and wide dropdown scrolling remain interactive and visible.


## Semantic statistics and command palette focus

- [ ] New statistic cards use native `dl/dt/dd`; a delta stays with its value in
  the same `dd`, and legacy cards retain their layout.
- [ ] Related radio controls use `fieldset.wb-fieldset` and `legend`. Controls
  have their own labels, and input-group labels do not contain div wrappers.
- [ ] Command results retain native links/buttons inside semantic lists. Arrow,
  Tab and click focus agree with the visual selection; disabled/hidden commands
  are skipped and Enter/Space retain native activation.
- [ ] Search clears selection and filters whole list rows; async replacement
  restores focus to search before removing a focused result. Native/legacy
  roots, custom HTML and nested dialogs are covered with source and dist.

## Opt-in card media

- [ ] Legacy card/media markup retains its original computed styles and aspect-auto limits.
- [ ] New frames support direct images, image links and picture sources; captions remain outside the cropped viewport. Overlay content sits inside the viewport, outside any image link.
- [ ] Horizontal and overlay cards work as direct children of shipped grids, keep captions visible, and do not overflow with long content. Horizontal start/end stack media first at 640 px and follow RTL direction.
- [ ] Whole-card links contain no nested media links or viewer controls. Missing/hidden media preserves the card content.

## WebBlocks Action Feedback

- [ ] Adjacent results explicitly opt in, retain control nodes/names/dimensions, use shipped visible icon anatomy and wrap with readable light/dark/auto and RTL styles. No alert box is added for a short acknowledgement.
- [ ] Outcomes are verified and localized; plain/repeated cleanup invents no success. Pending locks cannot be bypassed by `result`/`clearResult`; generated/explicit slots, missing text/targets, repeated messages and native/legacy overlays are checked.
- [ ] Copy/generation reuse the renderer when opted in and retain old hooks otherwise. Favorite/pin state, contextual validation alerts and detailed jobs remain host-owned. Authored slots stay connected, outside busy controls and inside the active overlay.

- [ ] Product-owned actions use the released `WBActionFeedback` registry with localized labels, explicit scopes/exclusions and no copied generic JS/Blade feedback mechanism.
- [ ] Validation/cancellation, double click/Enter, successful-control and file/submitter payloads, external controls, original disabled/ARIA states, icon dimensions and source/dist are verified.
- [ ] Native/legacy overlay close guards, connected live status outside busy subtrees, appropriate async cleanup, independent surfaces and BFCache behavior are verified.
- [ ] Update checks stay in scope with persistent inline results; detailed update modals retain stages, elapsed time, logs/results and recovery without a second generic progress UI.
- [ ] GET filters, alternate targets and downloads retain native behavior; acceptance or disconnection never means queued-job completion. No timer unlock, automatic mutation retry or bypass of server guards.

- [ ] Action feedback verifies inherited progress suppression, explicit opt-in precedence, invoked busy labels, compact buttonless placement and cleanup without changing detailed job progress.

## Administration selection cards

- [ ] Administration choices use the outlined radio-card variant, shared title, shipped check indicator and optional neutral value.
- [ ] Native labels/group naming, keyboard selection, focus-visible and disabled behavior remain intact; no second choice controller is added.
- [ ] Selected, unsaved, pending and active states remain distinct; save/review controls stay in the owning footer.
- [ ] Responsive equal-size choices, long values, light/dark and LTR/RTL are checked; existing filled cards remain compatible.

- [ ] Optional sidebar panel indicators remain arrowless, with a filled pane only
  while expanded. Localized action names and existing tooltips agree with ARIA
  after initialization, reload, viewport transitions and host pageshow cleanup.
  Unmarked controls retain their original icon and accessible name.

## Opt-in feedback controls

- [ ] Keep historical flat button/alert markup and computed appearance compatible.
- [ ] New buttons choose one appearance and one tone, without legacy variants.
- [ ] Cover all 24 combinations, normal/hover/pressed/focus, disabled and shared busy feedback.
- [ ] Check text (4.5:1), icon/focus (3:1), source/dist, light/dark/auto, accents and presets.
- [ ] Verify optional title/icon/close anatomy, 18px first-line icon alignment, 12px gap, RTL and 320px wrapping without empty columns.
- [ ] Use shipped icons, localized names and existing dismissal/action controllers.

## Accessibility maintenance

- [ ] Modal Tab/Shift+Tab includes implicit editing surfaces, native media controls and frames, preserving exclusions and focus return.
- [ ] Initial and dynamic tabs expose roles, selected state and labelled/controlled panels; nested groups and disabled controls stay independent.
- [ ] Tooltips preserve descriptions, stay hoverable and dismiss before their parent without moving focus; icon-only controls retain authored names.
- [ ] Field boundaries, including resting/focused error input/select/textarea/file/color controls, reach 3:1 against adjacent surfaces in supported themes/states, with native forced-color behavior. Route-link navigation without tab/panel pairs retains its authored semantics.
- [ ] Generated slider-dot labels use the host locale. Source/dist accessibility fixtures and relevant existing regressions pass.

## Visible choice cards

- [ ] The opt-in control variant shows the real radio/checkbox with immediate checked/focus styling; legacy cards remain hidden-control variants.
- [ ] Rich content uses a separate native label and independent media controls; zoom/retry does not toggle the choice, including disabled previews.
- [ ] Native keyboard, payload, disabled/fieldset-disabled, long text, image-only content, light/dark, RTL, narrow and forced-color behavior is preserved.
- [ ] Selection and persisted-answer feedback remain distinct; no host CSS or second state controller overrides the component.
