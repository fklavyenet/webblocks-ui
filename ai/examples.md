# WebBlocks UI AI Examples

These examples are intentionally short. They show the expected direction without replacing the canonical docs.

## Admin Index Table

Wrong:

```html
<div class="wb-admin-table-card">
  <table>...</table>
</div>
```

Right:

```html
<div class="wb-page-header">...</div>
<form class="wb-filter-bar">...</form>
<section class="wb-card">
  <div class="wb-card-body">
    <div class="wb-table-wrap">
      <table class="wb-table">
        <thead>
          <tr><th>Name</th><th>Actions</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Example</td>
            <td class="wb-table-actions"><div class="wb-action-group">...</div></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="wb-card-footer">...</div>
</section>
```

## Semantic Detail Lists

Deprecated for new authoring: div/span markup does not express term/description
relationships. Existing markup remains styled for v2 compatibility; do not
copy it into new or rewritten templates.

```html
<div class="wb-detail-list">
  <div class="wb-detail-row">
    <span class="wb-detail-label">Draft</span>
    <span class="wb-detail-value">Unpublished content.</span>
  </div>
</div>
```

Right: default ruled horizontal. For borderless horizontal add
`wb-detail-list--borderless` to the `dl`; for a term above an indented description
add `wb-detail-list--stacked` instead. The semantic children remain identical.

```html
<dl class="wb-detail-list">
  <div class="wb-detail-row">
    <dt class="wb-detail-label">Draft</dt>
    <dd class="wb-detail-value">Unpublished content that can still be edited.</dd>
  </div>
</dl>
```

Field/value table summaries use native tables instead. A detail page name does
not imply a description list, and read-only summaries need no action column.

```html
<div class="wb-table-wrap">
  <table class="wb-table" aria-label="Assignment summary">
    <tbody>
      <tr><th scope="row" class="wb-table-key">Subject</th><td>Mathematics</td></tr>
      <tr><th scope="row" class="wb-table-key">Attempts</th><td>4</td></tr>
    </tbody>
  </table>
</div>
```

## Destructive Delete Modal

Wrong:

```html
<button onclick="return confirm('Delete this item?')">Delete</button>
```

Right:

```html
<button type="button" class="wb-btn wb-btn-danger" data-wb-toggle="modal" data-wb-target="#delete-item">
  Delete
</button>

<div id="delete-item" class="wb-modal" role="dialog" aria-modal="true">
  ...
</div>
```

## Auth Brand Mark

Wrong:

```html
<img class="wb-auth-brand-mark" src="/logo.svg" width="48" height="48" alt="">
```

Right:

```html
<span class="wb-auth-brand-mark" aria-hidden="true">
  <svg viewBox="0 0 48 48" fill="none">...</svg>
</span>
```

## Sidebar Brand Mark

Wrong:

```html
<span class="wb-sidebar-brand-logo" style="background-image:url('/logo.svg')"></span>
```

Right:

```html
<span class="wb-sidebar-brand-mark" aria-hidden="true">
  <svg viewBox="0 0 48 48" fill="none">...</svg>
</span>
```

## Settings Page

Wrong:

```html
<main class="settings-page custom-settings-layout">...</main>
```

Right:

```html
<main class="wb-settings-shell">
  <section class="wb-card">...</section>
</main>
```

## Form Card

Wrong:

```html
<div class="wb-panel">
  <form>...</form>
</div>
```

Right:

```html
<section class="wb-card">
  <form>
    <div class="wb-card-body">...</div>
    <div class="wb-card-footer">
      <button class="wb-btn wb-btn-primary" type="submit">Save</button>
    </div>
  </form>
</section>
```

## Toast vs Alert

Use toast for transient success/info:

```html
<div class="wb-toast wb-toast-success" role="status">...</div>
```

Use alert for user-correctable validation errors:

```html
<div class="wb-alert wb-alert-danger" role="alert">Please fix the highlighted fields.</div>
```

## Rating

Read-only average (partial SVG fill via `--wb-rating-value` percentage). The host owns the number; the primitive only draws it. Keep the empty span: no icon CSS, child icons or JavaScript is required. The five fixed tiles match `wb-icon-star-filled` and fill from inline start in LTR/RTL:

```html
<span class="wb-rating-stars" style="--wb-rating-value: 86%"
      role="img" aria-label="Average 4.3 out of 5"></span>
```

Interactive SVG input works without JavaScript or icon CSS. Keep the original `★` fallback text: each star remains a real submit button. Enabled hover previews up to the pointed star, leaving restores the server-rendered `aria-pressed` selection, and keyboard focus/activation remain native. Optional shared busy feedback keeps its spinner/label and restores the star on cleanup. The host owns the form action, hidden fields, localized labels and storage:

```html
<form class="wb-rating-input" method="post" action="/ratings">
  <button type="submit" name="rating_value" value="1" aria-label="1 star">★</button>
  <button type="submit" name="rating_value" value="2" aria-label="2 stars">★</button>
  <button type="submit" name="rating_value" value="3" aria-label="3 stars">★</button>
  <button type="submit" name="rating_value" value="4" aria-label="4 stars">★</button>
  <button type="submit" name="rating_value" value="5" aria-label="5 stars">★</button>
</form>
```

Override colors and size with `--wb-rating-color`, `--wb-rating-empty`, and `--wb-rating-size`. `wb-rating` carries no endpoints, storage, or CSRF and does not own a visible heading.


## Native statistic card

```html
<dl class="wb-stat">
  <dt class="wb-stat-label">Revenue</dt>
  <dd>
    <strong class="wb-stat-value">$24.8k</strong>
    <span class="wb-stat-delta wb-stat-delta-up">+12%</span>
  </dd>
</dl>
```

Keep a statistic's supporting delta inside the same description. Existing
non-native cards remain supported for compatibility.

## Opt-in feedback controls (v2.49.0+)

```html
<button type="button" class="wb-btn wb-btn--solid wb-btn--warning">
  <i class="wb-icon wb-icon-pause" aria-hidden="true"></i>Pause service
</button>
<button type="button" class="wb-btn wb-btn--outline wb-btn--neutral">Cancel</button>
<button type="button" class="wb-btn wb-btn--soft wb-btn--success">Approve</button>
<button type="button" class="wb-btn wb-btn--ghost wb-btn--info">Details</button>
```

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

Do not mix new button modifiers with old flat variants. Icon, title and close are optional; omit the elements. See the package integration contract for complete semantics and compatibility.

## Brand-first persistent dashboard header (v2.50.1+)

The fixed brand comes before the navbar, and the toggle stays inside the navbar.
Earlier header markup remains supported. Localize the control names in hosts.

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
