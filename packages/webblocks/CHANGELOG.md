# Changelog

All notable changes to WebBlocks UI are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [2.52.2] — 2027-01-01

### Fixed
- Let Down and Up enter standard dropdowns from the trigger, including after a mouse click. Arrow keys wrap between available links and buttons. Home and End reach the first and last items in an open menu.
- Keep keyboard focus separate from selection and form submission. Escape restores trigger focus. Tab and Shift+Tab leave action menus in page order, while rich panels retain native control navigation.
- Cover native popovers, regular panels and language options in separate forms with source and distribution regression tests. Existing markup and APIs remain compatible.

## [2.52.1] — 2026-12-28

### Fixed
- Keep input, select, textarea, file and color error boundaries readable in light/dark themes and focus states with the dedicated `--wb-control-error-border` token.
- Preserve ordinary route-link navigation without injecting tablist semantics when no in-page tab/panel pairs exist.
- Extend source/dist accessibility regressions across error states, presets and adjacent surfaces. Existing APIs and markup remain compatible.

## [2.52.0] — 2026-12-27

### Added
- Add the opt-in `wb-radio-card--control` variant with visible native radio/checkbox controls, immediate checked/focus feedback and unchanged compact card spacing.
- Support rich blocks with a separate native card label and independent zoom/retry controls, including read-only previews. Keep keyboard, form payloads, RTL and forced-color behavior native.
- Document the shared markup and add source/dist regressions without changing existing filled or outline cards or adding JavaScript.

## [2.51.0] — 2026-12-27

### Fixed
- Include implicit editable surfaces and native focusable media in shared modal/drawer focus handling.
- Initialize semantic tab relationships and roving focus, preserving authored labels, nested groups and existing activation APIs.
- Make supplemental tooltips hoverable and dismissible, preserving existing descriptions and parent overlays; name icon-only documentation controls.
- Preserve a mobile sidebar opened while an earlier breakpoint resize is still debounced.
- Separate readable form-control boundaries from decorative borders and retain forced-colors behavior.

### Added
- Add localized slider-dot label templates and dependency-free source/dist accessibility regressions.
- Document runtime ownership, compatibility and the limits of automated checks.

## [2.50.0] — 2026-12-25

### Added
- Add an opt-in persistent dashboard header with one visible product identity outside the sidebar. Collapsing navigation expands content without hiding or moving the brand.
- Keep mobile navigation and its backdrop below the actual header, including wrapped/stacked headers and RTL, without height measurement or a new controller.
- Support a static outline sidebar button and pointer cursor in the new header; preserve optional filled indicators and all existing shell layouts.
- Document the composition and add source/dist responsive and legacy regression coverage.

## [2.49.0] — 2026-12-18

### Added
- Add an opt-in four-appearance, six-tone button family, warning/info solid shorthands, contrast-aware accent colors and existing shared busy feedback support. Preserve historical flat variants.
- Add stronger opt-in soft alerts with neutral text and optional structured title, real UI icon and close control. Align 18px icons to the first line with a 12px logical gap, including multiline and RTL content.
- Add source/dist state, contrast, original-v2 appearance, responsive anatomy and action-feedback regressions, plus English, German and Turkish live references and integration contracts.

## [2.48.0] — 2026-12-18

### Added
- Add opt-in desktop full-hide for sidebars, an always-visible restoring toggle and a product-scoped browser preference. Keep desktop visibility independent of mobile overlay state, with UI-owned ARIA, inertness and focus return.
- Preserve existing unmarked desktop sidebars and mobile drawer interactions. Cover reloads, blocked storage, grouped links, 768/769 px transitions and light/dark LTR/RTL states with source/dist browser regressions.

## [2.47.0] — 2026-12-16

### Added
- Add the CSS-only `wb-field is-filtered` state inside `wb-filter-bar` for selected values that differ from host-owned defaults. Use current accent tokens without status text or filter chips, preserving select arrows, focus and disabled/error presentation.
- Document host-owned default detection and selection/reset/clearing in the integration and AI contracts, with English, German and Turkish examples. See [the v2.47.0 upgrade notes](releases/v2.47.0.md).

## [2.46.1] — 2026-12-16

### Fixed
- Draw native `wb-rating-input` buttons with the shared filled-star SVG mask, retaining existing HTML, fallback text, submitter/hidden-field values, localized accessible labels, pressed state and keyboard focus/activation without icon CSS or required JavaScript.
- Preview the enabled hovered value even below a saved selection, restore selection on pointer leave and ignore disabled hover. Preserve optional shared busy spinner/label and adjacent feedback, restoring SVG after cleanup.
- Add source/dist native form and state regressions and update English, German and Turkish rating guidance. Average percentage/fractional fill remains unchanged. See [the v2.46.1 upgrade notes](releases/v2.46.1.md).

## [2.46.0] — 2026-12-16

### Added
- Add `wb-icon-star-filled` with the same geometry as the existing outline star, register it in the icon catalog and preserve the local filled variant during optional upstream icon refreshes.

### Changed
- Draw `wb-rating-stars` with self-contained SVG masks instead of font glyphs, retaining the existing empty span, percentage API, size/color properties and accessible numeric labels without requiring icon CSS or JavaScript.
- Keep continuous fractional fill on fixed square tiles, follow inline start in LTR/RTL and visually clamp percentages to 0–100%. Native rating input buttons retain their existing text stars and behavior.
- Add English, German and Turkish examples, integration and AI guidance, and source/dist browser regressions. See [the v2.46.0 upgrade notes](releases/v2.46.0.md).

## [2.45.1] — 2026-12-14

### Fixed
- Keep neutral dropdown invokers visibly tinted while their menu is open, including shared language/user menus and legacy topbar/More actions. Separate hover, expanded and keyboard-focus states without changing the dropdown runtime or filled button variants.
- Strengthen full-row menu hover and selected fills, preserve selection under keyboard focus, and add one decorative selection check without replacing submenu arrows or duplicating authored check icons. Keep disabled and danger states distinct.
- Make the default blue accent text and border readable in explicit and automatic dark modes. Add shared integration guidance, native/legacy live examples and dependency-free source/dist state and contrast regressions.

## [2.45.0] — 2026-12-14

### Added
- Add opt-in outlined administration selection cards with a neutral surface, accent border and a shipped check indicator at the logical upper end.
- Share responsive equal-sized choice grids, title spacing and neutral wrapping technical values. Preserve native keyboard/focus/disabled behavior and distinguish selection from saved or active state.
- Document the common administration contract and add source/dist browser regressions. Existing filled cards and button-check controls remain unchanged.

## [2.44.1] — 2026-12-13

### Fixed
- Apply system-dark text colors to all four semantic alert variants in automatic mode, using the canonical `data-mode` attribute and the system color-scheme query.
- Keep info, success, warning and danger callout titles readable in explicit and automatic dark modes without changing the light palette.
- Add dependency-free source/dist browser contrast regressions for alerts, callouts, toasts and adjacent action results across light, dark and automatic modes, both system preferences, narrow/wide layouts and LTR/RTL.

## [2.44.0] — 2026-12-11

### Added
- Extend `WBActionFeedback` with opt-in adjacent pending and explicit success/error outcomes, retaining invoked control content, dimensions, accessible names and existing request guards.
- Share persistent, localized, accessible result rendering with Clipboard and password generation. Keep existing unopted behavior and detailed progress flows compatible.
- Add seven live action examples and source/dist browser coverage for results, slots, overlays, repeated actions, payloads and instant-operation adapters.
- Verify 109 browser acceptance checks each against source and built JavaScript, including native multipart payloads, narrow layouts, explicit/system dark mode and RTL.

## [2.43.1] — 2026-12-07

### Fixed
- Honor inherited progress-bar opt-out for single-request action feedback while preserving button spinners, meaningful invoked-action labels and repeat protection.
- Add compact adjacent spinner/status feedback for buttonless work without a generic progress bar. Preserve existing defaults, detailed host progress, native payloads, overlay guards and cleanup.
- Verify source and dist with 62 browser acceptance checks each.

## [2.43.0] — 2026-12-06

### Added
- Opt-in `wb-gallery--physical-auto` packing for direct figures, without manual rows, rotation or independent artwork resizing. Positive physical measurements preserve one common scale, including 70 × 80 versus 7 × 8 artwork frames.
- Automatic addition/removal, metadata/caption and container/figure resize handling, invalid-data fallback, observer cleanup and `WBGallery.destroy`/`update` lifecycle support.
- English, German and Turkish live examples, integration and AI guidance, and source/dist Chrome browser regressions. Existing gallery modes and shared modal viewing remain compatible.

## [2.42.3] — 2026-12-01

### Fixed
- Follow the tab navigation row's writing direction for horizontal arrow keys: Left advances in RTL and Right advances in LTR.
- Preserve Up/Down, Home/End, wraparound, focus, panel state, form-field synchronization and change events across both supported tab vocabularies, nested directions and direction changes.
- Add 80 dependency-free browser regression checks for LTR/RTL tab navigation and state.

## [2.42.2] — 2026-11-30

### Added
- Opt-in fixed table layout, length/percentage column widths, compact automatic columns and independent wrapping, nowrap and ellipsis text policies.
- English and Turkish side-by-side table comparisons with full text available on hover and keyboard focus through the shared tooltip runtime.
- Localized primitive examples, integration and AI guidance, and dependency-free source/dist browser regressions.

### Fixed
- Keep intrinsic key/action width hints from squeezing columns in explicitly selected fixed layout; existing automatic table behavior remains unchanged.

## [2.42.1] — 2026-11-29

### Fixed
- Space `wb-stack` children with one flex gap so hidden inputs and panels do not offset visible controls.
- Preserve size-only stack layouts, explicit gap utilities, component gaps and independent nested stack sizes.
- Add dependency-free browser regressions for stack sizes, density settings, hidden children and existing spacing combinations.

## [2.42.0] — 2026-11-28

### Added
- Shared `WBActionFeedback` request lifecycle with localized generated feedback, repeat click/submit protection, external form controls and payload-preserving guards.
- Native/legacy modal and drawer close guards, asynchronous cleanup, BFCache restoration and explicit update-check link support without replacing detailed install stages/time/recovery.
- A canonical Action Feedback contract and source/dist browser regressions including actual multipart submitter payloads.

### Fixed
- Route legacy `WBBusySubmit` hooks through the shared registry, preserve submitter name/value and restore canceled/back-navigation state instead of disabling successful controls during serialization.

## [2.41.0] — 2026-11-28

### Added
- Opt-in card media viewports with independent fit, aspect, surface, thumbnail size and focal position, preserving all historical media sizing.
- Responsive start/end media cards and content-over-image layouts with uncropped captions, linked/picture image support, and grid composition.
- English, German and Turkish examples and shared integration/review guidance.

## [2.40.2] — 2026-11-28

### Fixed
- Use native `dl`/`dt`/`dd` statistic cards in documentation and Playground examples, keeping each value and its supporting delta in one description while preserving legacy div/span layouts.
- Group the remaining related radio controls with the existing `wb-fieldset` and `legend`, and label search and domain inputs in English, German and Turkish examples.
- Replace the Playground input group's invalid label/div nesting with a native label and matching control id.
- Move command palette keyboard focus to native links and buttons, preserve browser activation and the search Enter submission guard, skip hidden/disabled results, and keep visual selection synchronized with focus.
- Preserve legacy command groups and APIs, filter complete native list rows, and restore search focus before replacing a focused asynchronous result.
- Align integration and downstream AI guidance, add a semantic command palette Playground starter, and cover source/dist behavior and native/legacy statistic layouts with browser regressions.

## [2.40.1] — 2026-11-27

### Fixed
- Use native `fieldset` and `legend` with the existing `wb-fieldset` anatomy in radio-card and button-check examples.
- Give settings-row controls native labels matching their visible headings and connect their descriptions with `aria-describedby` in English, German and Turkish examples.
- Use native `ul`/`ol` roots and `li` children for list-group and link-list examples, including localized documentation and dynamically generated playground rows.
- Preserve interactive row separators, full-height link cards, media variants and retained legacy div/direct-link layouts when adding native list wrappers.
- Align primitive, integration and downstream AI guidance with the semantic list and form contracts, and add source/dist browser regression coverage for native lists.

## [2.40.0] — 2026-11-26

### Added
- Add ruled horizontal, `wb-detail-list--borderless` horizontal and `wb-detail-list--stacked` indented presentations for native `dl`/`dt`/`dd` markup.

### Fixed
- Restore the v2.39.2 styling contract for existing div/span detail lists, including original typography, column widths, separators and mobile stacking. No immediate consumer migration is required.
- Keep the AI examples source filename consistent on case-sensitive filesystems.

### Deprecated
- Keep div/span-only detail lists supported for compatibility, but require semantic description lists or native tables in new and rewritten markup. See [the v2.40.0 migration notes](releases/v2.40.0.md).

### Release status
- Remove the v3.0.0 release and tag and continue the supported v2 line with v2.40.0. Use the explicit `v2.40.0` asset and AI contract pins.

## [3.0.0] — 2026-11-26 — Withdrawn

Historical record only: this release and its tag have been removed. Use
[v2.40.0 and its compatibility guidance](releases/v2.40.0.md) for current
installation, upgrades and migration.

### Breaking
- The withdrawn release required native `dl`/`dt`/`dd` markup and stopped styling div/span substitutes. v2.40.0 restores their compatibility styling while retaining semantic markup for new authoring.

### Changed
- Support ruled horizontal (default), `wb-detail-list--borderless` horizontal and `wb-detail-list--stacked` indented presentations with shared readable typography, responsive stacking and logical RTL indentation.
- Separate semantic description lists from field/value table summaries in integration docs, localized live examples and downstream AI rules; installation summaries now use native tables.

### Fixed
- Normalize the AI examples source filename to `ai/examples.md` so canonical builds and exports work on case-sensitive filesystems.

## [2.39.2] — 2026-11-26

### Changed
- Document the shared localized browser-title contract for product panels, workspaces, authentication and product-owned errors.
- Specify standalone product favicon/app icon assets, shared head declarations, cache versioning, existing PWA requirements and package/host ownership.
- Align the AI contract, downstream review checklist, brand standard and English, Turkish and German admin guidance with the shared semantic icon dictionary, pinned registry/CSS checks, accessibility and sidebar sizing/indent rules.
- Preserve public SEO and custom-site branding, Craft native control panels, native-app identity and separate game interfaces. Release and consumer adoption remain separate operations.

## [2.39.1] — 2026-11-25

### Fixed
- Keep a 2 px theme-aware frame visible around native `wb-meter` indicators at every value, including full capacity. The meter is 12 px tall.

## [2.39.0] — 2026-11-24

### Added
- Add cascading dropdown submenus with flush side placement, mouse hover, touch activation, keyboard navigation, and focus return.
- Add themed native fieldsets with compact control spacing and native legend and disabled semantics.
- Document both components and add a live navbar submenu example and form group examples.

## [2.38.0] — 2026-11-16

### Added
- Let Physical scale galleries align image boxes at the top, center, or bottom of each row. Bottom remains the default.

## [2.37.0] — 2026-11-16

### Added
- Add physical-scale Gallery rows. Use actual item dimensions to keep a shared scale across rows and when items stack at narrow widths.

## [2.36.0] — 2026-11-16

### Added
- Add opt-in weighted columns and uncropped equal-height Gallery rows. Both stack at narrow gallery widths and retain the shared viewer.

## [2.35.2] — 2026-11-15

### Changed
- Document sentence case for interface copy, punctuation for brand taglines, and the shared breadcrumb spacing contract.

## [2.35.1] — 2026-11-11

### Fixed
- Keep dropdown row highlights within rounded menu corners, including native dropdowns and scrollable panels.
- Align the active tab underline with the tab strip divider.

## [2.35.0] — 2026-11-11

### Added
- Support opt-in native dialog roots for the command palette with the existing markup classes, API, shortcut, and guarded dismissal.
- Support opt-in native details/summary navigation groups with script-free disclosure, mixed sibling groups, and the existing WBNavGroup API.
- Add opt-in native Popover API rendering for existing dropdown/popover panels, preserving APIs, placement, manual-state policies, persistent panels and nested native/legacy overlays. Reconcile native toggles and canceled opening, prevent native invoker double activation, and add live before/after comparisons.
- Add opt-in native dialog roots for modal and drawer using the existing anatomy, APIs, data hooks and lifecycle events. Coordinate browser modality, native backdrops, return values, cancel/dialog-form guards and mixed native/legacy child overlays in the shared manager.
- Add localized native dialog examples and source/dist lifecycle, nesting, placement and interactive-layer regression checks.

### Fixed
- Keep menus, popovers, tooltips and cached toast containers inside the active native dialog subtree, and restore focus inside an active legacy parent after a native child closes.

## [2.34.1] — 2026-11-11

### Fixed
- Remove the extra bottom border from row headers and data cells in the final table row while retaining dividers between body groups and above totals.

## [2.34.0] — 2026-11-04

### Added
- Support native details/summary accordion and collapse panels without JavaScript, including initial open state, natural content height, native named groups, runtime APIs, mixed legacy/native accordion groups and independent nested disclosures.
- Support labelled native progress elements with value/max, indeterminate work, themed colors, thin/thick sizes, reduced motion and forced-color fallbacks. Existing div/fill progress remains supported.
- Render a UI-owned CSS chevron at the inline end of every accordion and collapse panel heading. It follows native/legacy state, RTL and reduced motion without JavaScript or the icon stylesheet; host-provided artwork does not control its presence.
- Add localized native examples and dependency-free browser regression checks for disclosures, progress, chevrons and modal/drawer focus.

### Fixed
- Filter modal/drawer initial focus and Tab boundaries through one current tabbable sequence. Exclude closed disclosure content, hidden/inert subtrees, disabled controls and negative tabindex; respect positive tabindex order and keep empty dialogs contained with temporary container focus.
- Fetch CSS comparison inputs without cache so repeated development checks compare the current source and distribution.

### Migration
- Remove manually supplied accordion/collapse disclosure icons when adopting this release. The UI runtime does not remove host markup or suppress its own indicator based on content icons. Downstream upgrades remain separate operations.

## [2.33.0] — 2026-11-04

### Added
- Add repeat-safe `WBSlider.update` and `WBSlider.destroy` lifecycle methods, including dynamic slide/control refresh and restoration of authored state on teardown.
- Add dependency-free browser regression fixtures for slider focus and autoplay, all icon glyphs and aliases, and parsed/computed CSS source/dist equivalence.

### Fixed
- Keep inactive slides out of keyboard and programmatic focus with native inert support and an observed fallback. Preserve authored attributes, nested slider ownership, active gallery/modal controls and focus outside the departing slide.
- Stop autoplay when focus enters the slider until an explicit opt-in through the existing option/update lifecycle. Keep hover pauses effective through manual navigation and updates, and respond immediately to live reduced-motion changes with modern and legacy MediaQueryList cleanup.

### Changed
- Store each icon SVG once per rule and share it between both mask properties. Preserve all 200 icons, three compatibility aliases, existing classes, SVG geometry and upstream notices.
- Conservatively format built CSS with the bundled POSIX awk formatter. Remove standalone explanatory comments, blank lines and unprotected indentation while preserving complete declaration/function values, selectors, rule order, strings, URLs and licenses. No dependency or JavaScript minification is added.

## [2.31.0] — 2026-10-23

### Added
- Add opt-in `WBTableSort` with client sorting for complete local datasets and server sorting for remote or paginated lists. Server requests preserve filters, reset pagination, support progressive links and cancelable AJAX integration, and commit the rendered sort state only after successful host updates.
- Support locale-aware natural text ordering, explicit raw numeric and ISO date values, stable ties, and missing or invalid values placed last in both directions.
- Keep semantic table headings with native keyboard controls, visible focus, single-column `aria-sort`, localized next-action labels and polite completion announcements. Local reordering preserves row identity and focus.
- Use the existing 16px WebBlocks arrow masks beside heading text, while retaining the full header click target and high-contrast support. No external icon, CSS, JavaScript or package runtime dependency is introduced.
- Add English, German and Turkish usage examples, an AJAX integration recipe, updated downstream contracts, shell validation and 29 dependency-free browser behavior checks.

## [2.30.0] — 2026-10-06

### Added
- Add opt-in `data-wb-popover-persistent` for non-modal panels that remain open on outside clicks and alongside other anchored toggles, while retaining Escape, dismiss, shared overlay layering and focus return.
- Expose `WBPopover.update(wrapper)` for positioning after host content changes and `WBPopover.supportsPersistent` for feature discovery. Ordinary popover defaults remain unchanged.

## [2.29.0] — 2026-10-06

### Added
- Expand the curated Lucide 0.577.0 set from 184 to 200 icons with `message-circle`, `message-circle-more`, `clock`, `tag`, `link`, `unlink`, `graduation-cap`, `blocks`, `component`, `network`, `mouse-pointer-click`, `database-backup`, `archive-restore`, `clipboard-list`, `list-checks`, and `headset`.
- Include navigation contexts, searchable metadata, and English, German and Turkish catalog examples for each added icon.
- Preserve upstream ISC and Feather MIT notices in generated icon CSS and in the source distribution.

## [2.28.0] — 2026-09-30

### Added
- Add `WBPasswordGenerator` with declarative `data-wb-password-generate` for cryptographically strong password generation, optional confirmation-field synchronization, localized accessible feedback, and password-toggle synchronization.
- Add the general `WBClipboard` runtime and `data-wb-copy` hook for copying form-control values or ordinary element text. It owns empty-target disabled state, localized accessible success/error feedback, Clipboard API failures, multiple independent instances, and repeat-safe page or modal initialization.

### Migration
- Downstream code using temporary `data-password-generate` / `data-password-copy` page handlers can move those buttons into the standard `wb-input-group`, rename the hooks to `data-wb-password-generate` / `data-wb-copy`, and keep the existing target selector in `data-wb-target`; no page-level JavaScript remains necessary.

## [2.27.2] — 2026-09-14

### Fixed
- Fix `wb-background-media` being erased by later single-class `background` shorthands such as `wb-promo`. The opt-in background-media primitive now has enough specificity to preserve its image, overlay, position, repeat, and size across compatible card, promo, section, and content-header compositions while ordinary promos keep their native gradient.

## [2.27.1] — 2026-09-09

### Fixed
- Keep an open mobile `wb-navbar-drawer` attached below its sticky or fixed navbar while the page scrolls. Tall drawers now scroll within the remaining viewport, while `wb-navbar--static` drawers continue in normal document flow.

## [2.27.0] — 2026-09-05

### Added
- Add native `wb-file`, `wb-color`, and `wb-range` form primitives with small and large sizes plus focus, disabled, and error states. The controls retain browser file selection, color picker, range semantics, and keyboard behavior without adding JavaScript.

## [2.26.4] — 2026-09-05

### Changed
- Remove Node and Playwright validation files, replace Chart and table contract checks with dependency-free shell validators, and make the no-package-runtime rule explicit. The shipped Chart runtime remains framework-free and has no module, package, or network dependency.

## [2.26.3] — 2026-09-05

### Added
- Add `wb-table-key` for intrinsic-width row-header columns in semantic key/value and key/value/context tables. Long keys remain intact, while `wb-table-wrap` owns overflow instead of fixed percentages or truncation.

## [2.26.2] — 2026-09-04

### Changed
- Let category cells provide concise visual labels with `data-wb-chart-label` while preserving full table labels for accessibility and events.
- Remove redundant legends and series-name readout prefixes from single-series charts.

## [2.26.0] — 2026-09-04

### Added
- Add a dependency-free `wb-chart` component for table-driven SVG line and grouped bar charts, up to eight series and 500 categories.
- Preserve gaps, zero and negative values; add keyboard, mouse and touch readouts, rounded axes, responsive layouts, theme tokens, lifecycle APIs and accessible source-table fallbacks.
- Ship a local Chart example, integration contract and browser regression suite covering strict CSP, data validation, themes, resize, keyboard access and lifecycle.

## [2.25.2] — 2026-09-04

### Fixed
- Let labelled filter actions use their intrinsic width in the same wrapping flow as fields: a single Apply button and Apply + Clear Filters stay inline when they fit, and the complete group moves down only when necessary.
- Align controls and buttons with a shared 2.75rem control size, keeping compact label spacing and distinct wrapped rows without subgrid or JavaScript measurements.
- Expand browser regression coverage to 54 layouts, including one-button states, real Clear Filters text, longer translated actions, and explicit available-space assertions.

## [2.25.1] — 2026-09-04

### Fixed
- Give labelled filter actions a full-width, end-aligned row instead of restricting them to one filter column. Apply and Clear Filters stay together at ordinary mobile and desktop widths, and action wrapping cannot inflate label-to-control spacing.
- Reproduce and guard the regression with the actual Clear Filters label and an explicit same-row assertion for both buttons.

## [2.25.0] — 2026-09-04

### Added
- Add the opt-in labelled filter layout: `wb-filter-bar--fields`, `wb-filter-bar-fields`, `wb-filter-bar-search`, and `wb-filter-bar-actions`. Shared grid rows align controls and actions even with multiline labels, while separate row and label gaps keep wrapped filters readable.
- Size selects within their grid tracks so long option text cannot force nested wrapping. Search occupies a full row in compact containers and two columns in wide containers; unlabelled filter bars retain their existing behavior.

## [2.24.4] — 2026-09-01

### Added
- `wb-theme-switcher` standardizes preset/accent dropdown triggers as a palette icon plus a chevron. WebBlocks UI now owns the affordance and spacing while hosts retain localized labels and menu choices.

## [2.24.3] — 2026-08-30

### Documentation
- The tabs ownership contract now documents the complete server-rendered markup, optional first-paint `hidden` state, accessibility attributes, keyboard state, `data-wb-tabs-field`, and the boundary that forbids downstream panel-visibility listeners.

---

## [2.24.2] — 2026-08-30

### Fixed
- Tabs now synchronize the panel's `hidden` and `aria-hidden` states together with `is-active`. A host can safely render inactive panels hidden for first paint and accessibility; activating a tab now reveals its panel instead of changing only the tab underline.

---

## [2.24.1] — 2026-08-30

### Fixed
- Nav groups now normalize `type="button"` and `aria-expanded` for both initially open and initially closed groups, keeping the declarative markup and accessibility state aligned from initialization.

### Documentation
- The nav-group ownership contract now explicitly requires `data-wb-nav-group` on the container and forbids downstream toggle attributes or copied click handlers. WebBlocks UI owns `is-open`, `aria-expanded`, accordion behavior, lifecycle events, and the public API.

---

## [2.24.0] — 2026-08-14

### Added
- `wb-btn-badge` adds a canonical numeric overlay for icon actions whose exact count matters, such as a shopping cart. It complements the decorative `wb-btn-dot`; hosts own the count, zero-state visibility, visual capping, and synchronized accessible label.
- `shopping-cart` is now available in the `navigation` icon context as well as `commerce`, so curated navigation pickers can offer the canonical cart glyph without widening their validation rules.

---

## [2.23.0] — 2026-08-08

### Fixed
- `wb-list` means one thing again. `foundation/elements.css` declared an undocumented `ul.wb-list, ol.wb-list` rule that restored list markers, while `primitives/list-group.css` declared `.wb-list` as the framed list-group surface — the name every document in the repo describes. A `<ul>` or `<ol>` carrying the class got both, and the element rule's extra specificity (0,1,1 against 0,1,0) meant it won the conflicts: `display: grid` instead of `flex`, plus `padding-left: var(--wb-s6)` and a 4px row gap bolted onto a surface that wants flush, full-bleed rows. The repo's own `docs/overlay-layer-regression.html` was rendering that way. The element rule is removed, so `wb-list` is the list-group surface and nothing else.

### Added
- `wb-marker-list` is the primitive for hand-authored bullet and numbered lists. The global reset drops markers on every `ul`/`ol` so structural lists — nav, breadcrumb, pagination, tabs, `wb-inline-list` — do not each have to opt out, and `wb-rich-text` opts rendered editor output back in; until now nothing covered a list written by hand outside a rich-text wrapper except the colliding rule above. The class goes on the list element itself and covers descendant lists, so nesting needs no repetition. Markers use `list-style: revert` rather than a pinned `disc`/`decimal`, which preserves the browser's disc → circle → square ladder. Documented in `PRIMITIVES.md`, `packages/webblocks/INTEGRATION.md`, `ai/contract.md`, and the primitives docs page in all three locales.

### Migration
- A downstream `<ul class="wb-list">` or `<ol class="wb-list">` that was relying on the removed rule for markers moves to `<ul class="wb-marker-list">`. One that wanted the framed list-group needs no change and renders correctly for the first time.

---

## [2.22.0] — 2026-08-08

### Added
- `wb-slider-overlay-medium` completes the slider scrim ladder. The pattern shipped `none`, `soft` and `strong` while `wb-background-media--overlay-medium` already established `medium` as a rung of the shared overlay vocabulary, so the slider was the outlier. Downstream hosts that offered a four-step overlay choice had no class to map the third step to and had to collapse it onto `strong`, which oversaturates artwork that only needs a mid scrim. The new modifier interpolates between the existing `soft` and `strong` gradients on both the horizontal and vertical passes, so the four values now read as an even ramp.

---

## [2.21.0] — 2026-08-08

### Fixed
- Lists inside `.wb-rich-text` render their markers again. The global reset sets `ul, ol { list-style: none }` so that nav, breadcrumb, pagination, and every other structural list does not have to opt out one by one, but `.wb-rich-text :where(ul, ol)` only ever restored `padding-inline-start`, never the marker. Editor output is unclassed `<ul>`/`<ol>`, so nothing opted back in: every published rich-text list rendered indented and bullet-less, and had done so for the whole life of the primitive. The rule now also declares `list-style: revert`, which hands the list back to the user-agent style and therefore restores the disc → circle → square nesting ladder instead of pinning one marker type. `.wb-rich-text` (0,1,0) already outranks the reset (0,0,2), so no specificity bump or `!important` is involved, and lists outside rich text are untouched.

### Added
- Brand icons ship through a dedicated channel. Hand-drawn project marks live in `src/css/icons/webblocks-brand-icons.svg`, a source file `scripts/update-icons.js` never rewrites, so refreshing the Lucide set cannot silently delete them. They are emitted into the same `wb-icon-*` mask CSS as everything else and carry `"source": "webblocks-brand"` plus a `brand` category in `dist/webblocks-icons.json`, so consuming pickers can scope or exclude them. The first mark, `wb-icon-brand-cms`, takes the catalog from 183 to 184 glyphs. Because icons render via `mask-image` with `background-color: currentColor`, a brand mark is a single-colour silhouette — logo colours and gradients do not survive, and `packages/webblocks/README.md` documents the authoring steps.

---

## [2.20.1] — 2026-08-07

### Fixed
- A breakpoint column used on its own no longer collapses to one twelfth between its own breakpoint and the mobile stack. `.wb-col-md-*` was declared only inside `@media (min-width: 768px)`, and the full-width fallback only inside `@media (max-width: 575px)`, so from 576px to 767px the class matched no rule at all: `wb-col-md-8` fell back to grid auto placement and rendered as a single track — 77px inside a 536px row. The documented `wb-col-md-8` + `wb-col-md-4` main-and-sidebar pair was unusable across the whole small-tablet band. Responsive columns now carry a `grid-column: span 12` default below their breakpoint, matching the mobile-first stack. The rule is kept at single-class specificity and declared ahead of the column blocks, so an explicit `.wb-col-*` on the same element still wins by source order: `wb-col-6 wb-col-md-8` is unchanged at every width, as is everything at 575px and below or 768px and above.

---

## [2.20.0] — 2026-08-07

### Fixed
- `.wb-table td` no longer breaks ordinary words mid-word. The cell set `overflow-wrap: anywhere`, which does not only wrap an overflowing line — it drops the cell's min-content width to a single character, so `table-layout: auto` was free to squeeze a column far below the width of its longest word. Every admin listing paid for it: a short name column rendered `Os / man`, a date column `2026-08- / 06`. The declaration becomes `overflow-wrap: break-word`, which still wraps a string too long for its line but leaves min-content at word width, so a narrow viewport scrolls `.wb-table-wrap` — its whole purpose — instead of shredding the copy. Word-level wrapping inside a wide-enough column is unchanged.

### Added
- `wb-table-break` opts a cell (on the `td`) or a whole row (on the `tr`) back into `overflow-wrap: anywhere` plus `word-break: break-word`, for columns holding unbroken machine strings — URLs, tokens, hashes — that must wrap rather than widen the table. This is the deliberate, per-column version of what `.wb-table td` used to do to every cell unconditionally.

---

## [2.19.0] — 2026-08-07

### Changed
- `wb-language-switcher--code` now keeps the chevron instead of hiding it, which makes the recommended trigger *code + chevron*. Previously the chevron survived only in `--icon-code`, so the recommended `--code` trigger rendered as a bare `EN` with no affordance that it opened a menu — three consumer apps each solved that differently (one boxed the trigger, one moved to `--icon-code`, one left it bare), which is precisely the drift this composition exists to prevent. The chevron is now present in every variant that shows a code; `--icon` stays chevron-less on purpose, because there the compact icon square is the point. No markup change is required — the trigger already ships all three children and the variant class decides what stays visible. Consumers pinned to the old look can hide it locally, but the shipped default is the standard.

### Documentation
- The language menu **item anatomy** is now a stated rule rather than an example: every item is a `wb-language-switcher-item-code` code span followed by the language's own name (`Deutsch`, not `German`), identical across all three trigger variants. Code-only and name-only menus are non-conforming. `PATTERNS.md`, both `INTEGRATION.md` files, and `ai/contract.md` carry the rule; the docs site's own switcher moves to the recommended `--code` variant on all pages.
- `--code` is documented as the recommended default in every bar, not only in compact product topbars, and the package `INTEGRATION.md` example moves off the deprecated `wb-topbar-action` base onto `wb-btn wb-btn-ghost`.

---

## [2.18.0] — 2026-08-05

### Fixed
- Slide copy now follows the slider's text colour. `foundation/elements.css` sets `color` on `h1`–`h6` and `p` with element selectors, which beat the colour inherited from `.wb-slider`, so neither the default `color: #fff` nor the `wb-slider-text-light` / `wb-slider-text-dark` modifiers ever reached headings and paragraphs inside a slide — on a Light-mode hero this rendered dark theme text over dark artwork, illegible. `.wb-slider .wb-slide-content` now resets headings, paragraphs, lists, blockquotes, `small`, `strong` and `em` to `color: inherit`. The element list sits inside `:where()` so it adds no specificity, but the rule is deliberately scoped through two classes: a slider placed inside a prose scope such as `.wb-content-body` or `.wb-rich-text` picks up descendant rules like `.wb-content-body h3` (0,1,1), which a single-class rule would have lost to — the docs slider page was one such case. Author overrides go through the `wb-text-*` utilities, which are `!important` and still win. Links are deliberately untouched and keep their own colour.

### Changed
- **Breaking for layouts that relied on it:** the reset no longer sets `min-height: 100vh` on `body`. On a `display: block` body the declaration filled no height — nothing inside was told to consume it — but it did force the body box to the *large* viewport, so on mobile with browser chrome shown a page with nothing to scroll still scrolled by the height of that chrome. Removing the declaration fixes the phantom scroll for every consumer. If a layout depended on `body` being at least viewport-height (a child with `height: 100%`, or a sticky footer built on top of it), set the height on your own root element — `min-block-size: 100dvh` on a flex-column wrapper is the pattern the shipped shells already use.

---

## [2.17.0] — 2026-08-01

### Added
- `wb-tabs` gains an opt-in `data-wb-tabs-field="<selector>"` attribute on the tabs container. On every tab change, `WBTabs` writes the active tab's id into the matching field's `value`, resolved with `container.querySelector`. This closes the gap that pushed every downstream consumer with tabs inside a `<form>` to hand-roll its own `wb:tabs:change` listener just to keep a hidden input in sync — needed so a server-side validation failure can redisplay the form on the tab the error actually happened on, instead of silently reopening on the first tab. See `packages/webblocks/src/js/tabs.js` and the "Tabs inside a `<form>`" section of `INTEGRATION.md` for the full pattern.

---

## [2.16.3] — 2026-07-27

### Changed
- `WBUpdateIndicator` now fails **safe rather than silent**. A bad status, a body that will not parse, or a network error still leaves the badge hidden — the page never breaks over an update check — but the element is marked `data-wb-update-indicator-state="error"` and the reason goes to `console.warn`, naming the endpoint. Previously every failure was swallowed by an empty `catch`, so a `404`, a redirect to a login page (which arrives as `200` HTML and throws on parse) and a correct "no update available" were indistinguishable: the badge simply never appeared, with nothing in the console, the network panel verdict, or the DOM to tell them apart. Diagnosing one such case cost two rounds of guesswork across a fleet install.

---

## [2.16.2] — 2026-07-22

### Added
- `wb-action-group`: nested method-spoofing `form` elements (delete/logout row actions) now lay out inline within the group (`display: inline-flex; margin: 0`) instead of breaking the row — previously every consumer carried this rule locally.

---

## [2.16.1] — 2026-07-22

### Fixed
- Closed drawers now leave the accessibility tree and tab order: `wb-drawer` gains `visibility: hidden` when not `.is-open`, flipped after the slide-out transition so the animation is preserved. Previously a closed drawer was only translated off-screen and its content stayed focusable.

---

## [2.16.0] — 2026-07-22

### Added
- Official `wb-btn` busy state: `.wb-btn.is-busy` shows a leading spinner, progress cursor, and a click shield (respects `prefers-reduced-motion`). New `busy-submit.js` runtime (`WBBusySubmit`): a submit button marked `data-wb-busy` locks itself on the owning form's submit — adds `.is-busy` + `aria-busy` + `disabled`, and swaps its `[data-wb-busy-text]` label to `data-wb-busy-label` when provided.
- Breadcrumb: `wb-breadcrumb-link` now breaks long segment text (`overflow-wrap: anywhere`), matching the existing `wb-breadcrumb-current` behavior, so breadcrumbs in tight bars never overflow.

---

## [2.15.0] — 2026-07-22

### Added
- Icon tone axis: `wb-icon-tone-soft` | `--brand` | `--accent` | `--highlight` | `--bold` | `--quiet` — host-themable editorial icon tones. Each reads a host-supplied `--wb-icon-tone-*` token and falls back to a core token (`--wb-muted`, `--wb-accent`, `--wb-warning`, `--wb-text`), so site themes and brand palettes can re-point every tone without new CSS classes.
- Utilities: `wb-gap-0` (zero flex/grid gap) and `wb-items-stretch` (completes the `wb-items-*` alignment set).
- Card: a `wb-cluster` that is a `wb-card-footer`'s only content now spans the full row so its own justification takes effect.
- PATTERNS.md: document the shipped navbar mobile-drawer contract — `wb-navbar-links` collapse below 769px, `wb-navbar-toggle` wired via the generic `data-wb-collapse` runtime, `wb-navbar-drawer` as the full-width mobile menu — and prefer it over project-local dropdown-panel mobile menus.

### Changed
- Docs: rewrite the Gallery pattern page for the 2.14 layout modifiers — modifier reference table, live overlay/hover-caption, masonry, and collage demos, the nested-meta overlay anatomy, the optional `wb-gallery-viewer-title`, and corrected pattern-boundary claims (masonry/collage are now official modifiers; carousel/zoom/mixed-media remain out of scope).

---

## [2.14.1] — 2026-07-22

### Changed
- Overlay gallery captions: a `wb-gallery-meta` nested inside an overlay/hover `wb-gallery-caption` now stacks cleanly as a block within the scrim (explicit `display: block` + top margin) instead of relying on inline flow. Clarify in PATTERNS.md that overlay meta nests inside the caption scrim rather than sitting as a sibling.

---

## [2.14.0] — 2026-07-22

### Added
- Extend the `wb-gallery` pattern with optional layout modifiers so hosts can drive column count, spacing, media ratio, layout variant, and caption placement declaratively (previously each consumer reimplemented these locally):
  - columns: `wb-gallery--cols-2` … `--cols-5` (fixed track count, clamps to 2 below 992px and 1 below 641px; the bare gallery stays a fluid auto-fit grid).
  - gap: `wb-gallery--gap-none` | `--gap-sm` | `--gap-md` | `--gap-lg`.
  - media ratio: `wb-gallery--aspect-square` | `--aspect-4-3` | `--aspect-16-9` | `--aspect-portrait` | `--aspect-auto`.
  - variants: `wb-gallery--masonry` (CSS-columns flow) and `wb-gallery--collage` (dense grid, every 5th item spans 2×2).
  - overlay captions: `wb-gallery--captions-overlay` / `--captions-hover` lift an in-trigger `wb-gallery-caption` onto the media as a scrim, with `--overlay-solid` / `--overlay-none` tone options (gradient is the default).
- Add `wb-gallery-viewer-title` for an optional heading above the shared modal viewer.

---

## [2.13.1] — 2026-07-22

### Changed
- Migrate every docs page and the playground header onto the v2.13 neutral navbar-utilities vocabulary: containers move from `wb-topbar-actions` to `wb-cluster`, icon actions to `wb-btn wb-btn-ghost wb-btn-icon`, and the language/user compound trigger demos to the `wb-btn wb-btn-ghost` base — the docs no longer teach the deprecated aliases.
- Update the PATTERNS.md and docs "Topbar language and user menus" prose to name the neutral vocabulary and mark `wb-topbar-actions`/`wb-topbar-action`/`wb-topbar-user` as deprecated pre-2.13 aliases.

### Deprecated
- Mark `wb-navbar-update-indicator` / `wb-navbar-update-dot` as deprecated aliases in the stylesheet: the canonical update-available badge is `wb-btn wb-btn-ghost wb-btn-icon` carrying the `wb-btn-dot` overlay (both alias classes remain shipped for pre-2.13 markup).

---

## [2.13.0] — 2026-07-21

### Added
- Neutral navbar-utilities vocabulary: icon actions standardize on `wb-btn wb-btn-ghost wb-btn-icon` inside a `wb-cluster` container; new `wb-btn-dot` overlay primitive (with `wb-btn-dot--accent`) for unread/available state on any icon button.
- Notifications composition: `wb-dropdown-menu--panel` and `wb-list-item--unread` for the bell + dropdown + list pattern (host owns data; no new runtime).
- `theme.js` mode-label i18n: `data-wb-mode-label-light|dark|auto` host overrides for the mode-cycle control.
- PATTERNS.md "Navbar utilities" contract: canonical utility order (search → notifications → update indicator → mode → language → user) and per-utility composition rules.

### Changed
- Compound utility triggers (`wb-language-switcher-trigger`, `wb-user-menu-trigger`, `wb-auth-entry`) rebase onto the `wb-btn wb-btn-ghost` button primitive.
- `update-indicator.js` example markup corrected to the shipped button primitive + `wb-btn-dot`.

### Deprecated
- `wb-topbar-actions` / `wb-topbar-action` / `wb-topbar-user` remain shipped as backward-compat aliases; new work uses the neutral vocabulary.

---

## [2.12.1] — 2026-07-20

### Added
- Ship the navbar update-indicator badge CSS (`wb-navbar-update-indicator`, `wb-navbar-update-dot`) consumed by the `data-wb-update-indicator` runtime. (Superseded by `wb-btn-dot` in 2.13.0.)

---

## [2.12.0] — 2026-07-20

### Added
- `WBUpdateIndicator` runtime (`data-wb-update-indicator`): reveals an update-available badge from a JSON status endpoint (visible/state/label/url contract), fails silently, and exposes `WBUpdateIndicator.refresh()`.

---

## [2.11.0] — 2026-07-17

### Added
- Add the opt-in `wb-background-media` primitive for Media Library and other host-owned background images. Hosts provide the safe image URL and position through `--wb-background-media-image` and `--wb-background-media-position`; WebBlocks UI owns cover rendering and the `--overlay-none`, `--overlay-medium`, and `--overlay-strong` modifiers. The base `wb-section` layout helper remains unchanged.

---

## [2.10.3] — 2026-07-14

### Changed
- Strengthen titles inside `wb-link-list--cards` with card-heading typography while preserving the existing `span` markup and the lighter typography of standard link lists.

---

## [2.10.2] — 2026-07-14

### Added
- Add a `wb-link-list--thumb-wide` modifier, so a link list can show landscape artwork instead of only a small square. The default `wb-link-list-thumb` is a fixed 4rem square, which crops 4:3 artwork and leaves wide rows looking sparse; the modifier gives the leading track a share of the row width (`clamp(5rem, 20%, 10rem)`, and a larger share below 960px) and lets the thumbnail fill it at a 4:3 ratio. It is additive and composes with `--stacked` and `--cards`; host markup is unchanged. The wide track is scoped to rows that actually carry a thumbnail, because an icon row shares the same leading track and would otherwise be stranded in empty space.

---

## [2.10.1] — 2026-07-14

### Added
- Add two composable `wb-link-list` layout modifiers, so a link list can render as a compact card list instead of only as a directory index. `wb-link-list--stacked` puts the description under the title and keeps a leading thumbnail or icon beside the whole text block, replacing the default wide description column. `wb-link-list--cards` detaches each row into its own `wb-card`-framed entry with spacing, instead of hairline separators inside one shared frame. Both are additive: host markup is unchanged and the default list keeps its current look. Under `--stacked` a leading visual spans the title and description rows, because otherwise it sizes the title row to its own height and the description drops below it.

---

## [2.10.0] — 2026-07-14

### Added
- Add a leading-visual slot to `wb-link-list`: `wb-link-list-item--media` gives the row a dedicated first column, `wb-link-list-thumb` styles a square thumbnail, and `wb-link-list-icon` styles a leading icon. Without the modifier a leading element consumed the main column, so icon rows pushed the description onto its own line.

---

## [2.9.0] — 2026-07-14

### Added
- Add a `wb-promo--split` layout modifier and a `wb-promo-media` element so a promo/hero panel can place copy beside a foreground image instead of a background image. The split grid collapses to a single column at 900px and left-aligns `wb-promo-actions`.

---

## [2.8.1] — 2026-07-13

### Documentation
- Document the `wb-rating` primitive in `PRIMITIVES.md` (canonical vocabulary, boundary rules, and read-only/interactive markup) and add a Rating section to the AI examples so downstream tools get the star markup contract. No CSS or JS changes; `webblocks-ui.css` is unchanged from 2.8.0.

---

## [2.8.0] — 2026-07-13

### Added
- Add `wb-rating` star rating primitive: a read-only average display with partial fill via `--wb-rating-value`, and a no-JS interactive `wb-rating-input` where each star is its own submit control that fills on hover up to the pointed star. Colors and size are overridable with `--wb-rating-color`, `--wb-rating-empty`, and `--wb-rating-size`.

---

## [2.7.18] — 2026-07-11

### Added
- Add canonical additive `wb-language-switcher` topbar composition with icon, code, and icon-code trigger variants over the existing dropdown runtime.
- Add canonical additive `wb-user-menu` composition with full, compact, avatar, and responsive variants while preserving host ownership of authentication, authorization, CSRF, and logout behavior.
- Add canonical additive `wb-auth-entry` guest login composition with icon, label, and icon-label variants, explicitly paired with authenticated `wb-user-menu` as mutually exclusive host-rendered states.
- Document topbar menu boundaries, canonical markup, accessibility, responsive behavior, and host responsibilities across the pattern catalog, integration guide, docs site, and downstream AI contract.

---

## [2.7.17] — 2026-07-05

### Added
- Add `wb-spinner-pulse` with small, large, muted, and white variants for compact indeterminate loading states.

---

## [2.7.16] — 2026-07-05

### Added
- Add native navbar active indicator variants for `wb-navbar-nav`, including underline, pill, accent dot, background, and none styles that respond to `is-active` and `aria-current="page"`.

---

## [2.7.15] — 2026-07-04

### Added
- Extend `wb-slider` with height-auto, 4:3 ratio, and top/bottom start/center/end content-position modifiers so CMS block settings can map directly to native UI classes.

---

## [2.7.14] — 2026-07-04

### Added
- Add the canonical `wb-slider` track-based media/content carousel pattern with viewport, track, slide, media, content, arrow, dot, keyboard, swipe, loop, and optional autoplay support.
- Add the `WBSlider` runtime API and `data-wb-slider` hooks so downstream products can use shipped slider behavior without project-local carousel JavaScript.
- Document the Slider pattern across the package guide, pattern catalog, primitive boundary map, integration rules, AI contract source, and docs site.

---

## [2.7.13] — 2026-06-30

### Added
- Add versioned downstream AI contract artifacts under `dist/ai/`, including the canonical contract, review checklist, forbidden patterns, examples, downstream agent block, and manifest.
- Add AI knowledge export validation for the shipped `dist/ai/` contract version, pinned CDN base, local-path guidance, and private/API leakage risk patterns.
- Add shell-build and icon-validation guards so `dist/webblocks-icons.css` fails validation if generated icon mask selectors are missing.
- Replace normal icon and toast validation scripts with shell-only checks so release validation does not require Node.

### Changed
- Rename source AI contract files to lowercase kebab-case and make `ai/contract.md` the source for the shipped downstream contract.
- Publish versioned `dist/ai/` artifacts from the shell build so downstream projects can reference the pinned public contract alongside runtime assets.
- Restore the canonical build script to a shell-only concat flow with no Node, npm, Python, minification, icon generation, or validation subprocesses.
- Keep `dist/webblocks-icons.json` as a maintained dist artifact that the shell build preserves instead of regenerating.
- Define the canonical Admin Index/List Standard in docs so CMS Pages, Publisher Releases, QuizTem, Herne, and future admin lists share the same page header, filter placement, list card, table body, row action, and pagination DOM contract.
- Document the ecosystem admin product brand standard for CMS, QuizTem, Herne Panel, Publisher/Plugins, and future products, covering inline SVG shell marks, token-aware color, sidebar/auth contracts, favicon separation, asset cleanup, and implementation guards.
- Clarify the auth product brand standard so panel and form/card titles use the same inline mark-plus-text row pattern by default, with CMS as the reference implementation.
- Align the dashboard shell example table with the Admin Index/List Standard by moving filters before the list card, keeping table markup directly under `wb-card-body > wb-table-wrap`, and placing pagination in `wb-card-footer`.
- Document that project-specific list wrappers such as `wb-admin-table-card`, `wb-admin-table-card-body`, and `wb-admin-pages-table-wrap` should not be used in new canonical examples; compatibility aliases may remain only for older projects.
- Document the Admin Filter Bar Actions standard: canonical `Filter` and conditional `Clear` labels, normal `wb-btn` sizing instead of `wb-btn-sm`, existing `wb-filter-bar` / `wb-field` / utility alignment composition, and no project-specific filter alignment CSS.

### Removed
- Remove minified dist artifact generation from `packages/webblocks/build.sh` and stop publishing `dist/webblocks-ui.min.css`, `dist/webblocks-icons.min.css`, and `dist/webblocks-ui.min.js`.

---

## [2.7.12] — 2026-06-05

### Removed
- WebGames UI classes were split out into the standalone WebGames UI package and are no longer shipped in the core WebBlocks UI bundle.

---

## [2.7.11] — 2026-06-05

### Added
- Add auth brand-mark helper classes for normal, dark-safe, inverse, and on-accent logo assets inside auth cards and split panels.
- Document the auth brand asset contract: WebBlocks UI owns layout and sizing slots, while products provide appropriate logo variants for light, dark, accent, and favicon/browser-tab surfaces.

### Changed
- Align inline auth logo/title markup with centered flex behavior so marks and heading text share a stable vertical axis in auth headers.
- Update the auth shell docs, integration guide, pattern catalog, and playground starter to use the shared brand-mark contract instead of app-specific logo selectors.

### Fixed
- Restore generated icon mask selectors in `dist/webblocks-icons.css` for the canonical v2.7.11 CDN tag assets.

---

## [2.7.10] — 2026-05-26

### Changed
- Defer the minified CSS/JS production recommendation after a CSS grammar regression was found in the minification pipeline around meaningful whitespace in `calc()` and nested CMS sidebar navigation indentation.
- Restore downstream production/CDN guidance to the standard non-minified dist files: `dist/webblocks-ui.css`, `dist/webblocks-icons.css`, and `dist/webblocks-ui.js`.
- Keep committed `.min.css` / `.min.js` artifacts in the repository as experimental/deferred outputs so already-visible versioned CDN paths do not break, but mark them as not recommended for downstream production yet.
- Document that downstream integrations should use the standard non-minified dist files until minification hardening and regression coverage are completed.

---

## [2.7.9] — 2026-05-26

### Fixed
- Restore the shared toast lifecycle for server-rendered and dynamically inserted markup so success/info toasts auto-dismiss by default without consumer-project JavaScript.
- Keep warning, danger, and error toasts persistent by default while preserving manual close buttons and explicit timeout overrides.

### Changed
- Make top-right the default toast stack for programmatic and static usage, with bottom-right retained through `wb-toast-container-bottom-right` / `position: 'bottom-right'`.
- Document declarative toast lifecycle controls: `data-wb-toast-timeout` and `data-wb-auto-dismiss="false"`.

---

## [2.7.8] — 2026-05-26

### Added
- Add dependency-free minified production artifacts for CDN consumers: `dist/webblocks-ui.min.css`, `dist/webblocks-icons.min.css`, and `dist/webblocks-ui.min.js`.
- Add build guards that verify the minified CSS/JS banners, key icon selectors, public `window.WB*` APIs, and minified JS syntax when Node is available.

### Changed
- Clarify the official toast and contextual feedback standard in docs: transient success/info feedback uses `wb-toast` outside normal layout flow, while validation errors, user-correctable failures, persistent warnings, and blocking failures stay inline with contextual feedback such as `wb-alert`.
- Keep the existing non-minified dist files unchanged as backward-compatible debug/development assets.

---

## [2.7.7] — 2026-05-23

### Changed
- Direct `wb-card` children of `wb-grid`, `wb-grid-2`, `wb-grid-3`, `wb-grid-4`, `wb-grid-auto`, `wb-grid-auto-sm`, and `wb-grid-auto-lg` now stretch to the row height and keep `wb-card-footer` aligned to the bottom without requiring extra utility classes.

---

## [2.7.6] — 2026-05-16

### Changed
- Add HTML docs for overlay stack and `wb:overlay:close-request` behavior in the primitives reference, including default dismissible modal, nested modal stack, guarded unsaved-change flow, and confirmed programmatic close examples
- Keep `wb-modal` as the public top-layer primitive in the docs while treating `wb-overlay-root` as shared runtime infrastructure rather than a separate public component

---

## [2.7.5] — 2026-05-16

### Added
- Add a cancelable `wb:overlay:close-request` event for user-initiated overlay close attempts so host apps can guard unsaved state without introducing modal-only close rules

### Changed
- Document `wb:overlay:close-request` as the canonical overlay-level hook for unsaved-change guards while keeping dirty-state policy and confirmation UI in host apps

### Fixed
- Normalize user close reasons to `escape`, `outside`, `close-control`, and `dismiss-control` across the shared overlay runtime and shipped dialog-style overlay modules
- Keep trusted programmatic close APIs such as `WBModal.close(...)` and `WBDrawer.close(...)` outside the close-request flow so confirmed save/discard paths can close cleanly after guard logic

---

## [2.7.4] — 2026-05-15

### Changed
- Document the shared overlay stack contract across the repo and package docs while keeping `wb-modal` as the canonical public top-layer primitive and `wb-overlay-root` as internal runtime infrastructure

### Fixed
- Harden the shared overlay runtime so nested modals, drawers, command palettes, and elevated anchored overlays stack deterministically with per-instance backdrops instead of relying on incidental DOM order
- Keep Escape, outside click, pointer ownership, focus return, and body scroll locking scoped to the topmost active overlay in stacked flows
- Preserve anchored overlay clipping avoidance under `#wb-overlay-root` while allowing nested picker/popover style overlays to elevate above parent dialog surfaces when enhanced runtime is active

---

## [2.7.3] — 2026-05-15

### Added
- `wb-card-media` as the canonical non-cropping media frame for card bodies so mixed image heights can keep text aligned and card grids visually even
- alignment modifiers for card media frames: `wb-card-media--start`, `wb-card-media--center`, `wb-card-media--end`, and `wb-card-media--stretch`
- aspect modifiers for card media frames: `wb-card-media--aspect-auto`, `wb-card-media--aspect-square`, `wb-card-media--aspect-wide`, and `wb-card-media--aspect-portrait`

### Changed
- card media guidance now defaults to `object-fit: contain` so logos, screenshots, and service images keep their full content visible instead of cropping by default

---

## [2.7.2] — 2026-05-14

### Fixed
- Unhide authored `#wb-overlay-root` infrastructure wrappers such as `.wb-overlay-layer` when a modal or gallery viewer target opens inside them, then restore `hidden` only after the last active overlay in that wrapper closes
- Add a docs regression fixture for hidden overlay-layer modal and gallery flows so the shared runtime behavior can be verified against CMS-style authored overlay markup

---

## [2.7.1] — 2026-05-13

### Fixed
- Restore the curated `arrow-down`, `arrow-up`, `arrow-up-down`, and `grip-vertical` glyphs to the shipped icon registry so the icon manifest, generated CSS, and `/icons` docs catalog no longer advertise classes without generated masks
- Add a maintainer icon validation step to the package build so manifest entries and docs-listed icon classes fail the build when they drift from generated `webblocks-icons.css`

---

## [2.7.0] — 2026-05-08

### Added
- Add a focused set of docs/admin navigation icons to the curated mask-image catalog: `box`, `circle-dot`, `cookie`, `images`, `megaphone`, and `route`
- Add generated `dist/webblocks-icons.json` so consumers can build icon pickers from the shipped WebBlocks UI catalog with generic categories, contexts, and keywords

### Changed
- Add a shared icon registry so the curated Lucide set, generated SVG/CSS output, and structured icon manifest all stay aligned through the existing build flow
- Update icon docs/catalog output and generic package docs so consumers can use the shipped icon manifest for picker UIs and filtered navigation icon sets

---

## [2.6.3] — 2026-05-08

### Changed
- table action groups now stay left-aligned and no-wrap inside `wb-table-actions` so compact icon actions remain on one line.

---

## [2.6.2] — 2026-05-08

### Changed
- Removed the remaining `wb-text-end` table action docs guidance; action headers, single action links/buttons, and grouped action buttons now use `wb-table-actions` and left alignment by default.

---

## [2.6.1] — 2026-05-07

### Changed
- Audit and tighten the v2.6.0 admin standards class surface so preferred docs/examples now reuse existing primitives and helpers such as `wb-card`, `wb-card-footer`, `wb-field`, `wb-field-hint`, `wb-field-error`, `wb-action-group`, `wb-grid-2`, `wb-stack-*`, and `wb-page-breadcrumb` where they already cover the same job
- Keep the redundant v2.6.0 names such as `wb-page-breadcrumbs`, `wb-form-field`, `wb-form-help`, `wb-form-error`, `wb-form-footer`, `wb-form-actions`, `wb-form-card`, `wb-form-grid`, `wb-form-grid-2`, `wb-breadcrumb-separator`, and `wb-action-icon` available as compatibility aliases instead of preferred API guidance
- Make no breaking removals while clarifying the smaller recommended admin-facing class surface for new downstream usage

---

## [2.6.0] — 2026-05-07

### Added
- Add canonical admin standards docs covering page headers, breadcrumbs, form cards, form footers, detail lists, action columns, danger zones, and health-notice presentation guidance

### Changed
- Remove the fixed `70ch` readable-width clamp from `wb-rich-text-readable` so parent layouts and containers own width decisions
- Existing page, card, form, table, and action primitives now document and support clearer admin-oriented aliases and helper classes such as `wb-page-title`, `wb-page-description`, `wb-form-grid-2`, `wb-form-footer`, `wb-detail-list`, `wb-table-actions`, and `wb-danger-zone`

---

## [2.5.0] — 2026-05-04

### Added
- Add `wb-rich-text` as a CSS-only primitive for sanitized editorial body copy, including opt-in readable measure and compact/loose rhythm modifiers

### Changed
- Add canonical docs, primitive-boundary guidance, and package integration coverage for the new scoped editorial body-copy contract

---

## [2.4.4] — 2026-04-30

### Added
- Add Lucide-sourced admin/builder icons to the WebBlocks UI mask-image icon set: `grip-vertical`, `arrow-up`, `arrow-down`, and `arrow-up-down`

### Changed
- Keep the existing WebBlocks UI icon architecture unchanged: class-based `wb-icon-*` names backed by CSS mask-image data URLs and generated icon CSS

---

## [2.4.3] — 2026-04-30

### Changed
- `packages/webblocks/VERSION` is now the single source of truth for the shipped package version, build banners, and generated docs version metadata
- `packages/webblocks/build.sh` now prepends official version banners to `webblocks-ui.css`, `webblocks-icons.css`, and `webblocks-ui.js`
- docs and playground version labels now read from generated `docs/version.js` instead of hardcoded page strings

---

## [2.4.0] — 2026-04-05

### Added
- Icon System v1: curated expansion for editorial, marketing, business, and social brand usage
- New high-value icons: `external-link`, `eye`, `eye-off`, `star`, `bookmark`, `heart`, `share2`, `book-open`, `newspaper`, `map-pin`, `briefcase`, `building2`, `linkedin`, `twitter`, `instagram`, `youtube`
- Action icon aliases for panel workflows: `refresh` and `sync`, mapped to the existing `rotate-cw` and `repeat` glyphs with stable public names
- Breadcrumb preset system: `minimal`, `surface`, `bordered`, `inline`, and `context`, with controlled separator modifiers and single-item context support
- `WBPasswordToggle` and `data-wb-password-toggle` for canonical password visibility behavior inside the standard field/input-group contract
- `wb-section-nav` as the canonical reusable section-level navigation pattern for settings rails, docs side navigation, and in-page section indexes
- `WBSectionNav` runtime behavior for in-page anchor navigation, including hash-aware active state, scroll-container-aware docs scroll spy, and `aria-current="location"` updates
- `wb-media`, `wb-media-img`, and `wb-media-caption` as the canonical media contract used by content-first modal viewers

### Changed
- Icon set refreshed to 173 curated Lucide icons for CSS mask-image delivery
- Icon reference docs updated to use the `wb-icon-*` symbol/class convention consistently
- Icon reference docs now explain the semantic split between refresh, sync, retry, and rotate actions
- Page/header guidance now treats breadcrumb as secondary context, keeps page title primary, and formalizes product-first topbar identity hierarchy
- Page title naming is now context-specific: use `wb-page-header-title` for dashboard page headers and `wb-page-intro-title` for intro/masthead headings
- `wb-card` is now the single canonical framed surface noun across the system, including dashboard work areas
- `wb-field-meta` is now the only valid assistive-content path for field hints and errors; docs/examples were normalized and row-aligned forms keep reserved meta space only where alignment is needed
- auth and form examples now use the shipped password toggle contract instead of implying app-level show/hide behavior
- pagination now uses a semantic `nav` plus ordered-list contract with explicit current, disabled, ellipsis, and compact states
- tables now follow a single-surface model: `wb-table-wrap` owns radius/border/clipping, inner toolbars stay control rows, and header cells no longer create competing surface corners or bands
- automatic uppercase casing was removed from shipped UI primitives and patterns so emphasis stays locale-safe and content-defined
- long-form docs pages now use canonical `wb-section-nav` rails for local section navigation instead of ad hoc page-specific indexes
- docs and playground local asset loaders now read the built package files from local published `packages/webblocks/dist/` paths
- overlay guidance now keeps `wb-overlay-root` and the shared overlay runtime as internal infrastructure while `wb-modal` remains the single public top-layer pattern
- modal guidance now treats lightbox, gallery, and content-first viewer experiences as `wb-modal` usage modes rather than a separate public overlay primitive

### Removed
- Breaking simplification: removed the old dashboard-only framed-surface family and converged all framed dashboard surfaces on `wb-card`, `wb-card-header`, `wb-card-title`, `wb-card-body`, and `wb-card-footer`
- removed the `wb-uppercase` and `wb-capitalize` text-transform utilities from shipped CSS
- removed the public `wb-overlay` pattern and `WBOverlay` API; content-first viewer usage now stays on `wb-modal`

### Fixed
- CSS icon mappings are now generated from the source icon set so `<i class="wb-icon wb-icon-*"></i>` stays stable across rebuilds
- Added refresh icon CSS aliases for `wb-icon-refresh-cw`, `wb-icon-refresh`, and `wb-icon-rotate-cw`, mapped to the existing `wb-icon-rotate-cw` glyph for downstream compatibility
- Added a default `help-circle` mask fallback for `<i class="wb-icon ..."></i>` so unknown or missing `wb-icon-*` classes do not render as empty squares
- playground asset loading now resolves the correct local `dist/` path for the docs surface and the root `playground/` entry point
- docs `wb-section-nav` active state now follows the real docs scroll container instead of assuming `window` scroll
- docs `wb-section-nav` no longer lets the current hash permanently override scroll spy after anchor clicks

---

## [2.2.5] — 2026-03-17

### Added
- `src/js/ajax-toggle.js` — `WBAjaxToggle` module: AJAX POST on checkbox change
  - Attribute convention: `data-wb-ajax-toggle`, `data-wb-url`, `data-wb-field`, `data-wb-id`
  - POST body: `{ "id": "42", "name": "publish", "checked": "true" }`
  - `X-CSRF-TOKEN` header auto-read from `<meta name="csrf-token">` (Laravel compatible)
  - Failure reverts checkbox to previous state
  - `data-wb-feedback="toast|none"` — default `toast`; uses `WBToast` for success/error
  - Accepts HTTP 200–299 and/or `{ "success": true }` JSON body as success signal
  - Custom events: `wb:ajax-toggle:success` / `wb:ajax-toggle:error` (bubble on checkbox)
  - `data-wb-success-msg` / `data-wb-error-msg` for custom toast messages

### Changed
- `build.sh` — added `ajax-toggle.js` to JS concat order (after `dismiss.js`)
- `dist/webblocks-ui.js` rebuilt: 2015 → 2208 lines

### Notes
- Zero breaking changes
- Designed for Laravel admin panels; works with any backend returning 2xx on success

---

## [2.2.4] — 2026-03-17

### Added
- `src/js/toast.js` — `WBToast` module: programmatic `WBToast.show(msg, opts)` with type, title, position, duration, and optional close button
- `src/js/popover.js` — `WBPopover` module: `data-wb-toggle="popover"` toggle, Escape key and outside-click to close, `WBPopover.open/close/closeAll()` API
- `src/js/tooltip.js` — `WBTooltip` module: programmatic `show/hide/hideAll()` + `data-wb-tooltip-delay` support for shipped tooltip behavior
- `src/js/dismiss.js` — `WBDismiss` module: centralised `data-wb-dismiss="alert|banner"` handler with `is-leaving` animation
- `alert.css` — `is-leaving` fade + slide-up transition for dismissed alerts

### Changed
- `build.sh` — added 4 new JS modules to concat order (after `command-palette.js`)
- `dist/webblocks-ui.js` rebuilt: 1499 → 2015 lines
- `dist/webblocks-ui.css` rebuilt: 6520 → 6540 lines

### Notes
- Zero breaking changes — existing projects unaffected
- Toast containers are created automatically in `<body>` on first call; no HTML required
- Popover CSS was already complete; this release adds the JS toggle behaviour
- Tooltip CSS handles all hover/focus states; JS module is opt-in for programmatic control

---

## [2.2.0] — 2026-03-16

### Added
- Theme mode icons for light/dark/auto mode selection:
  - `wb-icon-sun` — Light mode (Lucide `Sun`)
  - `wb-icon-moon` — Dark mode (Lucide `Moon`)
  - `wb-icon-sun-moon` — Auto/system mode (Lucide `SunMoon`)
- Icon count: 130 → 133 (both `webblocks-icons.svg` and `webblocks-icons.css`)
- Icon gallery reference updated with all 133 icons

### Changed
- **Build system refactor**: `scripts/build-icons.js` now fetches Lucide icon bundle directly from unpkg.com CDN
- Removed hardcoded `/tmp/wb-lucide-build/node_modules/lucide` dependency
- Dynamic UMD bundle parsing for icon extraction (all 133 icons still generated identically)

### Improved
- Better documentation: separated **user** vs **developer** build workflows in README
- Marked `build-icons.js` as **development-only tool** with ⚠️ warning header
- Users warned not to run icon build script (requires internet, not needed for existing projects)
- Icon validation in `build.sh` continues working seamlessly

### Notes
- Zero breaking changes — existing projects unaffected
- Pre-built icon files (`dist/webblocks-icons.svg` and `.css`) ship ready-to-use
- Developers can update icon list by editing `scripts/build-icons.js` and running `node scripts/build-icons.js`

---

## [2.1.0] — 2026-03-16

### Added
- `wb-icon-trash` — Lucide `Trash` icon (simple, no inner lines); complements existing `wb-icon-trash2`
- `wb-icon-home` — Lucide `Home`
- `wb-icon-layout` — Lucide `Layout`
- `wb-icon-bar-chart` — Lucide `BarChart`
- `wb-icon-bar-chart2` — Lucide `BarChart2`
- `wb-icon-log-out` — Lucide `LogOut`
- `wb-icon-arrow-up-circle` — Lucide `ArrowUpCircle`
- `wb-icon-info` — Lucide `Info`
- `wb-icon-help-circle` — Lucide `HelpCircle`
- `wb-icon-circle-help` — Lucide `CircleHelp`
- Icon count: 120 → 130 (both `webblocks-icons.svg` and `webblocks-icons.css`)
- `wb-sidebar-brand` — alias for `wb-sidebar-header`; same styles, more intuitive name for logo/brand areas

### Fixed
- `.wb-sidebar` width fallback corrected: `var(--wb-sidebar-w, 240px)` → `var(--wb-sidebar-w, 260px)` to match the `--wb-sidebar-w: 260px` token definition

---

## [2.0.1] — 2026-03-15

### Fixed
- Replace all emoji and HTML entity icons in example pages with proper `<i class="wb-icon">` tags
- Add missing `webblocks-icons.css` link to `content/examples/public-pages/contact.html`
- Fix dead `forgot-password.html` link in `content/examples/auth/login.html` (changed to `#`)
- Fix typo `wb-icon-bar-chart3` → `wb-icon-bar-chart-3` in `content/examples/admin/dashboard.html`

### Added
- CSS aliases `wb-stat-meta`, `wb-stat-up`, `wb-stat-down`, `wb-stat-bar` in `card.css`
- CSS aliases `wb-shell`, `wb-shell-main`, `wb-shell-body` in `dashboard-shell.css`
- CSS alias `wb-dropdown-menu-end` in `dropdown.css`
- Utility classes `wb-mb-5` and `wb-mt-5` in `helpers.css`

### Fixed (CSS)
- `wb-grid-2`, `wb-grid-3`, `wb-grid-4` were missing `display: grid` — corrected in `container.css`

---

## [2.0.0] — 2026-03-15

### Added
- Full V2 primitive set: Drawer, Command Palette, Popover, Tooltip, Divider, List Group, Nav Group, Filter Bar, Action Menu, Loading/Spinner, Confirmation Dialog
- V2 layouts: Settings Shell, Content Shell
- Multi-axis theme engine: `data-mode`, `data-accent`, `data-preset`, `data-radius`, `data-density`, `data-shadow`, `data-font`, `data-border`
- 8 accent color themes: `ocean`, `forest`, `sunset`, `royal`, `mint`, `amber`, `rose`, `slate-fire`
- 5 named presets: `modern`, `minimal`, `editorial`, `playful`, `corporate`
- Bootstrap-style `<i>` tag icon support via `dist/webblocks-icons.css` (120 Lucide icons, mask-image technique)
- SVG sprite `dist/webblocks-icons.svg` with 120 Lucide icons
- `WBDrawer` JS module — focus trap, keyboard (Escape), `is-leaving` animation pattern
- `WBCommandPalette` JS module — Cmd/Ctrl+K, arrow navigation, search callback API
- `WBNavGroup` JS module — accordion-aware collapsible sidebar groups
- `WBTheme` JS module — `setMode()`, `setAccent()`, `setPreset()`, `setRadius()`, `setDensity()`
- Toast container position modifier classes: `wb-toast-container-top-right`, `wb-toast-container-top-center`, `wb-toast-container-top-left`, `wb-toast-container-bottom-center`, `wb-toast-container-bottom-left`
- `wb-confirm` confirmation dialog variant (inside `modal.css`)
- `wb-stat` stats card primitive (inside `card.css`)
- Proprietary LICENSE — Copyright (c) 2026 fklavye.net

### Changed
- Theme toggle attribute renamed from `data-wb-theme-set` to `data-wb-mode-set` (bug fix)
- Removed Blade stub files — "HTML stays HTML" philosophy, no framework coupling
- `--wb-primary*` tokens kept as backward-compatible aliases for `--wb-accent*`

### Removed
- All Blade/PHP stub files from the repository

---

## [0.1.0] — 2026-01-01

### Added
- Initial release — V1 core primitive set
- Primitives: Button, Badge, Card, Alert, Form, Table, Modal, Dropdown, Tabs, Accordion, Pagination, Breadcrumb, Avatar, Toast, Skeleton, Empty State
- Layouts: Dashboard Shell, Auth Shell, Navbar, Sidebar, Container
- JS modules: WBModal, WBDropdown, WBTabs, WBAccordion, WBSidebar
- Design token system (`tokens.css`) — surfaces, text, accent, semantic, spacing, radius, shadow, typography, z-index
- Dark mode support via `data-mode="dark|light|auto"`
- Zero dependencies — no npm, no build step required
