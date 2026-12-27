# Tabs runtime contract

Hosts pair each native button with one panel ID inside the same `.wb-tabs` group and choose the initial active tab. From v2.51.0, `WBTabs` initializes missing `tablist`, `tab` and `tabpanel` roles, stable control IDs, `aria-controls`, panel labels, inactive visibility and roving tabindex on DOM readiness. Authored IDs and labels remain intact. Initial setup emits no change event. Nested groups keep independent state; disabled controls are skipped during navigation.

```html
<div class="wb-tabs" data-wb-tabs>
  <div class="wb-tabs-nav" role="tablist" aria-label="Project sections">
    <button type="button" id="overview-tab" class="wb-tabs-btn is-active" role="tab" data-wb-tab="overview" aria-controls="overview" aria-selected="true">Overview</button>
    <button type="button" id="diagnostics-tab" class="wb-tabs-btn" role="tab" data-wb-tab="diagnostics" aria-controls="diagnostics" aria-selected="false" tabindex="-1">Diagnostics</button>
  </div>
  <div class="wb-tabs-panel is-active" id="overview" role="tabpanel" aria-labelledby="overview-tab" tabindex="0">...</div>
  <div class="wb-tabs-panel" id="diagnostics" role="tabpanel" aria-labelledby="diagnostics-tab" tabindex="0" hidden aria-hidden="true">...</div>
</div>
```

Render complete semantics and initial hidden states when possible for first paint. Existing abbreviated markup and the `.wb-tab-list`/`.wb-tab-item`/`.wb-tab-panel` vocabulary remain supported. Inserted groups are initialized automatically; call `WBTabs.init(container)` after structural changes when immediate initialization is needed. The runtime owns active/hidden/selected state and tabindex. Do not copy its handlers into a host.

Use `data-wb-tabs-field` to synchronize a form field to the selected panel ID. `WBTabs.activate(container, panelId)` and `activateById(panelId)` retain their existing behavior and emit `wb:tabs:change` after a valid activation. Invalid or disabled targets leave the current state intact.

Arrow navigation follows the navigation row's current direction: Right advances in LTR, Left advances in RTL. Up/Down, Home/End and wrapping remain supported. A label's own `dir` does not reverse row order.

Run `packages/webblocks/tests/tabs-direction.html` and `tests/accessibility.html` in the already-running browser. These fixtures never launch a browser process.
