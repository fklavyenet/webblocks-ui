# Admin Product Brand Standard

This standard binds how WebBlocks ecosystem products render product identity in admin shells, auth screens, sidebars, favicons, and app icons. It applies to CMS, QuizTem, Herne Panel, Publisher/Plugins, and future WebBlocks-based products.

WebBlocks UI owns the layout slots, class contracts, token behavior, and sizing hooks. Each product owns its product mark artwork, accessible name, final retained asset list, and product-specific contrast choices.

## Browser page titles — approved 2026-11-26

Product panels, workspaces, sign-in, password recovery and product-owned error
screens use `{localized page title} - {product name}` with the literal ` - `
separator. Put distinguishing page information first and the canonical product
name last, exactly once. With no page title, render only the product name.
A standalone single-purpose tool may retain its descriptive product title when
no separate screen exists.

Reuse the localized visible page title and current breadcrumb's page meaning:
`Record type: Record name` for detail pages, `Action + record type: Record name`
for edit pages, and `Edit profile: {name}` for the authenticated operator's
profile, using the current name after a change. Include a named parent before
the record name where applicable. Keep product suffixes out of the visible
heading and breadcrumb; do not strip product-name text from authored record
titles merely because it also appears in the suffix.

Compose titles at one product-owned server-side helper/layout boundary with
escaped text and one `title` element. Do not repair titles through global
JavaScript. Preserve normal framework updates on existing dynamic screens
without adding a runtime. Public SEO/editorial titles, custom-site branding
and host-owned titles remain separate; packages must not replace unrelated
host screens' titles.

## Product Shell Brand Marks

Admin, auth, and sidebar product marks should be rendered with a project-owned inline SVG component or partial.

- The visible mark color must use `currentColor`.
- Product shell marks should not render with `img`, `picture`/`source` switching, or CSS masks by default.
- Do not add `width` or `height` attributes to product brand SVG or image markup. Sizing comes from WebBlocks UI classes and local scoped classes.
- Keep the product brand component small, local to the product, and reusable across auth panels, auth cards, and sidebar brand slots.

Preferred shape:

```html
<svg class="wb-sidebar-brand-logo product-brand-mark" viewBox="0 0 64 64" role="img" aria-label="Product">
  <path fill="currentColor" d="..." />
</svg>
```

Do not use this for product shell marks:

```html
<img class="wb-sidebar-brand-logo" src="/brand/logo-dark.svg" alt="Product">
<picture>...</picture>
<span class="wb-sidebar-brand-logo product-brand-mask"></span>
```

## Color Behavior

Product marks must be mode-aware and accent-aware through WebBlocks UI tokens.

- Accent surfaces use `color: var(--wb-accent-on)`.
- Normal and admin surfaces use `color: var(--wb-accent)` or a product-approved `var(--wb-text)` when contrast requires it.
- Avoid duplicated light and dark image assets when inline SVG plus `currentColor` can solve the color problem.
- Keep color decisions in the consuming shell/card/surface class rather than hardcoding colors inside the SVG.

## Sidebar Contract

Products must keep the WebBlocks UI sidebar brand DOM contract:

- `wb-sidebar-brand`
- `wb-sidebar-brand-logo`
- `wb-sidebar-brand-copy`
- `wb-sidebar-brand-note`

Products may render inline SVG as the brand mark, but the rendered mark must keep `wb-sidebar-brand-logo` so WebBlocks UI sizing remains standard.

```html
<a href="/admin" class="wb-sidebar-brand">
  <svg class="wb-sidebar-brand-logo product-brand-mark" viewBox="0 0 64 64" aria-hidden="true">
    <path fill="currentColor" d="..." />
  </svg>
  <span class="wb-sidebar-brand-copy">
    <span>Product</span>
    <span class="wb-sidebar-brand-note">Admin</span>
  </span>
</a>
```

The inline SVG is a direct child of the brand link. Use the shared 3 rem
(48 CSS px at the default root font size) logo slot. For sidebar artwork,
choose a separate SVG viewBox that yields a visible drawing about 30 CSS px
on its longer side and preserves the original aspect ratio.

For opt-in desktop-collapsible sidebars (UI v2.48.1+), use an arrowless
`wb-icon wb-icon-panel-left wb-icon-lg` with `data-wb-sidebar-icon="panel"`
in the external navbar toggle. Its sidebar pane fills while expanded. Supply
localized Show sidebar / Hide sidebar labels through
`data-wb-sidebar-label-collapsed` / `data-wb-sidebar-label-expanded`;
the shared controller owns their ARIA and existing tooltip synchronization.
This panel control works on mobile too; keep the internal × close button.

For legacy mobile-only sidebars, use the shipped `wb-navbar-toggle` with the
`wb-icon wb-icon-menu wb-icon-lg` classes in the top bar. The shared
`wb-icon-lg` class sizes the glyph to 24 CSS px. The open sidebar overlays
the top bar, so put a
mobile-only `wb-btn wb-btn-ghost wb-btn-icon wb-btn-sm` with `wb-icon-x`
beside the brand link in the sidebar header. Give the close button a localized
accessible name. Wire both controls to the same sidebar ID with
`data-wb-toggle="sidebar"`, `data-wb-target` and `aria-controls`. Compose
the header with WebBlocks UI layout utilities and keep both controls as native
buttons.

## Auth Contract

Auth panels and auth cards should use the same product brand component as the sidebar.

- Accent panel marks use `var(--wb-accent-on)`.
- Auth card marks use `var(--wb-accent)` or `var(--wb-text)`, depending on product contrast.
- Do not use duplicated light/dark `img` assets for auth marks when inline SVG with `currentColor` can solve the problem.
- Keep auth mark sizing on WebBlocks UI classes such as `wb-auth-brand-mark`; do not add `width` or `height` attributes to the SVG.
- Auth panel brand titles and auth form/card brand titles must use the same inline row pattern by default: the brand mark sits beside the heading text, not stacked above it.
- CMS is the reference implementation for auth brand title alignment.

Default auth panel pattern:

```html
<h1 class="wb-auth-panel-title wb-auth-brand">
  <svg class="wb-auth-brand-mark product-brand-mark" viewBox="0 0 64 64" aria-hidden="true">
    <path fill="currentColor" d="..." />
  </svg>
  <span>Product Name</span>
</h1>
```

Default auth form/card pattern:

```html
<h1 class="wb-auth-header-title wb-auth-brand">
  <svg class="wb-auth-brand-mark product-brand-mark" viewBox="0 0 64 64" aria-hidden="true">
    <path fill="currentColor" d="..." />
  </svg>
  <span>Welcome back</span>
</h1>
```

```css
.wb-auth-brand {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--wb-s3);
}

.product-brand-on-accent {
  color: var(--wb-accent-on);
}

.product-brand-on-card {
  color: var(--wb-accent);
}
```

Required auth alignment behavior:

- `wb-auth-brand` uses `inline-flex` or `flex`.
- `align-items: center` keeps the mark and heading text on the same vertical axis.
- `justify-content: center` is used where the auth title should be centered in its panel or card.
- `gap: var(--wb-s3)` is the default spacing, unless the product has an approved equivalent.
- The mark and heading text render on the same row.

Default auth mark sizes:

- Auth panel mark: `3rem` by `3rem`.
- Auth form/card mark: `2rem` by `2rem`.
- Sizing must come from CSS classes only.
- Do not add SVG `width` or `height` attributes.

Stacked or large hero-logo auth layouts are not the WebBlocks product shell default. A stacked auth brand layout requires an explicit product decision and must not be introduced accidentally while implementing product marks.

## Favicon And App Icons

**Product favicons and app icons — approved 2026-11-26.** Use each product's own
approved recognizable mark. Favicons and app icons are standalone file assets,
separate from the inline SVG product brand component. Standalone SVG artwork
must not depend on page CSS or inherit the shell's `currentColor` contract.
Retain product-specific contrast choices; no product rebrand, forced
squircle/container or user-selected accent binding is authorized.

| Asset | Required dimensions | Delivery |
|---|---|---|
| SVG favicon | Scalable | `rel="icon"`, `type="image/svg+xml"`, `sizes="any"` |
| PNG fallbacks | 16 x 16 and 32 x 32 | `rel="icon"`, `type="image/png"`, matching `sizes` |
| Multi-size ICO | 16/32/48 px frames | `rel="icon"`, `type="image/vnd.microsoft.icon"`, `sizes="16x16 32x32 48x48"` |
| Apple touch icon | 180 x 180 | `rel="apple-touch-icon"`, `type="image/png"`, `sizes="180x180"` |
| Actual PWA/installable manifest only | 192 x 192, 512 x 512 and an appropriate maskable icon | Manifest entries with matching `src`, `type`, `sizes` and maskable `purpose` |

- Declare used assets explicitly in one shared product head partial/helper on panel, authentication and product-owned error screens. Do not rely solely on browser root-favicon discovery.
- Version URLs when file content changes, preferably with a content hash. Verify nonempty files, actual dimensions including ICO frames, successful asset responses and appropriate media types.
- Inspect the mark at 16 and 32 px in light and dark browser chrome; preserve product contrast rather than substituting a generic ecosystem icon.
- Add PWA sizes/maskable artwork only for an actual PWA/installable manifest. Preserve its identity, scope and behavior; do not create a PWA for this rule.
- Keep package assets namespaced without overwriting a host's root favicon. Preserve public CMS sites' configured favicons, branding and SEO choices.
- Product docs/tests list the final retained files and manifest references. Remove obsolete assets only after reference and installation/package-flow checks.

## Semantic interface icons — approved 2026-11-26

Use the [shared concept/action dictionary](../ai/contract.md#semantic-interface-icons--approved-2026-11-26)
for navigation, page links and controls across products. It defines the same
`wb-icon-*` names for Dashboard, profile/users, settings/security, languages,
pages/documents, extensions, history and shared actions. Match the actual
concept/action, not a similar label. Record domain concepts and justified
exceptions in the product's focused UI contract. A heading needs no icon;
when present, match its corresponding navigation concept.

Check literal and dynamically selected icon names against the actual pinned
release's `packages/webblocks/dist/ai/contract.md`,
`packages/webblocks/dist/webblocks-icons.json` registry and shipped
`webblocks-icons.css`, including aliases. Do not treat the missing-icon fallback
as evidence of support. For refresh/check-for-updates actions use the semantic
`refresh-cw` alias; `rotate-cw` is its base glyph. Do not guess names from another
library or perform blanket UI-pin upgrades. No new icon library, runtime,
plugin or vendored-runtime patch is authorized.

Local verification baseline: `v2.39.1` (2026-11-26). All dictionary names have
shipped icon CSS selectors. The registry lists the base glyphs; `refresh-cw`
is absent as a literal registry entry but shares the shipped CSS rule with
the registered `rotate-cw` glyph. This is an existing supported alias, not a
new icon or a reason to change the dictionary. Validate that alias-to-glyph
relationship again for each consuming product's actual pin. The shipped
`v2.39.1` AI contract predates these three rules; the local approval supplies
the additional policy without changing that release's artifacts.

Sidebar navigation keeps the direct icon anatomy: group toggles contain a direct
`i.wb-icon.wb-nav-group-icon`; every `a.wb-nav-group-item` contains one meaningful
decorative `i.wb-icon[aria-hidden="true"]` followed by a label span. Use the
item's icon, or the group icon as fallback. Group, child and top-level sidebar
icons are 18 x 18 px. The direct `wb-nav-group-items` container has exactly
18 px inline-start padding applied once. Do not add wrappers, child margins or
a second indent. If an older pin's default differs, use only a sidebar-scoped
product CSS adjustment; preserve routes, `aria-current`, active-child expansion
and shared runtime ownership of open/closed state. Keep standard child-link
typography at 0.875 rem, weight 400 normally and 600 when current; the toggle
inherits the sidebar font. Verify visibility/alignment at desktop and narrow
widths. Other controls retain shipped component/icon sizing, including the
shipped 24 px mobile navbar menu icon; 18 px is not a global icon size.

Decorative icons beside text use `aria-hidden="true"`. Icon-only native
buttons/links need meaningful localized accessible action names. Preserve
keyboard behavior and the existing tooltip contract. Icons and color never
replace required text or accessible state. Product logos, favicons, authored
content illustrations and game artwork are separate from functional icons.

## Rollout boundaries for these three rules

The local 2026-11-26 approval supplements an older pinned contract that lacks
these rules; it does not authorize unshipped APIs or icons. Apply only to
product-owned web surfaces. Preserve public SEO/editorial titles, custom-site
branding, CMS package/host ownership, Craft's native control-panel shell,
native-app identity and the separate game interface system. Document each
exception's owning surface, reason and retained behavior. Do not migrate legacy
frameworks, redesign unrelated UI or add general CSS/JS.

Report changed files, retained exceptions, validation and missing browser
checks. Commit, merge/main integration, push, version bump, tag/release,
publication, deployment, installation and consumer updates are separate
operations requiring fresh operator approval after this rollout's change report.

## Asset Cleanup

Products should not keep historical brand files only because they might be useful later.

- Audit every brand asset before and after implementation.
- Remove obsolete pilot assets after reference checks.
- Keep only files referenced by templates, manifests, docs, tests, package metadata, or install/deploy flows.
- Product docs/tests should list the final kept brand files.

## Required Product Implementation Guards

Each product should add tests or assertions that verify:

- Auth and sidebar brand marks render inline `svg`.
- The inline SVG visible mark uses `currentColor`.
- The brand mark SVG has no `width` or `height` attributes.
- The sidebar rendered mark keeps `wb-sidebar-brand-logo`.
- Auth and sidebar product marks do not use `img`, `picture`, or CSS mask rendering.
- The auth panel mark is inside `h1.wb-auth-panel-title.wb-auth-brand` before the product text.
- The auth form/card mark is inside `h1.wb-auth-header-title.wb-auth-brand` before the title text.
- Auth and sidebar product mark tests reject `img`, `picture`/`source`, CSS mask rendering, and SVG `width` or `height` attributes.
- Obsolete brand assets are absent.
- Favicon files remain present.
- Browser titles follow the localized page/product composition with escaped text, one suffix and one `title` across panel, auth and product-owned errors.
- Favicon declarations, dimensions/ICO frames, media types and cache-versioned URLs match the retained asset inventory; PWA-only assets do not create a new PWA.
- Functional icons match the shared concept/action dictionary, exist in the actual pinned registry/CSS, and retain the sidebar and accessibility contracts above.

## Downstream Implementation Checklist

Use this checklist when updating CMS, QuizTem, Herne Panel, Publisher/Plugins, or another downstream product:

- Audit current brand assets and references.
- Add a product brand-mark component or partial.
- Update the auth shell.
- Update the sidebar.
- Remove obsolete files.
- Update docs, tests, and changelog.
- Report the changed files, retained exceptions and validation, including missing browser checks.
- Obtain fresh operator approval before committing, integrating, pushing, bumping/tagging/releasing, publishing, deploying, installing or updating consumers for this rollout.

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

With this opt-in shell, the persistent header is the product identity slot;
the sidebar brand anatomy above remains the contract for other shells.
