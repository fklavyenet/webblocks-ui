/* ============================================================
   WebBlocks UI — Tabs (tabs.js)

   Usage (two equivalent patterns):

   Pattern A — attribute-based:
     <div class="wb-tabs" data-wb-tabs>
       <div class="wb-tabs-nav" role="tablist">
         <button class="wb-tabs-btn is-active" data-wb-tab="panel1">Tab 1</button>
         <button class="wb-tabs-btn" data-wb-tab="panel2">Tab 2</button>
       </div>
       <div class="wb-tabs-panels">
         <div class="wb-tabs-panel is-active" id="panel1">Content 1</div>
         <div class="wb-tabs-panel" id="panel2">Content 2</div>
       </div>
     </div>

   Pattern B — class-based (simpler):
     <div class="wb-tabs">
       <div class="wb-tab-list">
         <button class="wb-tab-item is-active" data-wb-tab="panel1">Tab 1</button>
         <button class="wb-tab-item" data-wb-tab="panel2">Tab 2</button>
       </div>
       <div class="wb-tab-panels">
         <div class="wb-tab-panel is-active" id="panel1">Content 1</div>
         <div class="wb-tab-panel" id="panel2">Content 2</div>
       </div>
     </div>

   Optional — sync the active tab into a form field (data-wb-tabs-field):

     A host page whose tabs sit inside a <form> often needs to know, on the
     server, which tab was active when the form was submitted — for example
     to redisplay the same tab after a validation error, instead of silently
     reopening on the first one. Point the container at a field with
     data-wb-tabs-field (a selector resolved with container.querySelector);
     WBTabs writes the active tab id into it on every change, so the host
     never has to listen for wb:tabs:change itself just to keep a hidden
     input in sync.

     <div class="wb-tabs" data-wb-tabs data-wb-tabs-field="[data-tab-field]">
       <div class="wb-tabs-nav" role="tablist">
         <button class="wb-tabs-btn is-active" data-wb-tab="panel1">Tab 1</button>
         <button class="wb-tabs-btn" data-wb-tab="panel2">Tab 2</button>
       </div>
       <div class="wb-tabs-panels">
         <div class="wb-tabs-panel is-active" id="panel1">Content 1</div>
         <div class="wb-tabs-panel" id="panel2">Content 2</div>
       </div>
       <input type="hidden" name="active_tab" value="panel1" data-tab-field>
     </div>

     The field's initial value is the host's responsibility (it should match
     whichever panel is rendered .is-active on load); WBTabs only keeps it in
     sync from that point on, the same way the rest of the widget never
     initializes state that the server already rendered correctly.
   ============================================================ */

(function () {
  'use strict';

  // Accept both wb-tabs-btn and wb-tab-item; both wb-tabs-panel and wb-tab-panel
  var BTN_SEL   = '.wb-tabs-btn[data-wb-tab], .wb-tab-item[data-wb-tab]';
  var PANEL_SEL = '.wb-tabs-panel, .wb-tab-panel';

  function setPanelState(panel, isActive) {
    panel.classList.toggle('is-active', isActive);
    panel.hidden = !isActive;
    panel.setAttribute('aria-hidden', isActive ? 'false' : 'true');
  }

  function activate(container, targetId) {
    // Deactivate all tabs + panels in this container
    container.querySelectorAll(BTN_SEL).forEach(function (btn) {
      btn.classList.remove('is-active');
      btn.setAttribute('aria-selected', 'false');
      btn.setAttribute('tabindex', '-1');
    });
    container.querySelectorAll(PANEL_SEL).forEach(function (panel) {
      setPanelState(panel, false);
    });

    // Activate target
    var targetBtn = container.querySelector('[data-wb-tab="' + targetId + '"]');
    var targetPanel = container.querySelector('#' + targetId);

    if (targetBtn) {
      targetBtn.classList.add('is-active');
      targetBtn.setAttribute('aria-selected', 'true');
      targetBtn.removeAttribute('tabindex');
    }
    if (targetPanel) {
      setPanelState(targetPanel, true);
    }

    // Mirror into a host-declared form field, if any (data-wb-tabs-field).
    var fieldSelector = container.getAttribute('data-wb-tabs-field');
    if (fieldSelector) {
      var field = container.querySelector(fieldSelector);
      if (field) field.value = targetId;
    }

    // Emit event
    WBDom.emit(container, 'wb:tabs:change', { tabId: targetId });
  }

  // ── Keyboard navigation ────────────────────────────────────

  function handleKeydown(e, container) {
    var btns = Array.from(container.querySelectorAll(BTN_SEL));
    var idx  = btns.indexOf(document.activeElement);
    if (idx === -1) return;

    // The navigation row owns order; an individual label may use another direction.
    var list = document.activeElement.closest('.wb-tabs-nav, .wb-tab-list');
    var rtl = getComputedStyle(list && container.contains(list) ? list : container).direction === 'rtl';
    var forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    var backward = rtl ? 'ArrowRight' : 'ArrowLeft';
    var next = null;
    if (e.key === forward || e.key === 'ArrowDown') {
      next = btns[(idx + 1) % btns.length];
    } else if (e.key === backward || e.key === 'ArrowUp') {
      next = btns[(idx - 1 + btns.length) % btns.length];
    } else if (e.key === 'Home') {
      next = btns[0];
    } else if (e.key === 'End') {
      next = btns[btns.length - 1];
    }

    if (next) {
      e.preventDefault();
      next.focus();
      activate(container, next.getAttribute('data-wb-tab'));
    }
  }

  // ── Event delegation ──────────────────────────────────────

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.wb-tabs-btn[data-wb-tab], .wb-tab-item[data-wb-tab]');
    if (!btn) return;
    var container = btn.closest('.wb-tabs');
    if (!container) return;
    e.preventDefault();
    activate(container, btn.getAttribute('data-wb-tab'));
  });

  document.addEventListener('keydown', function (e) {
    var btn = e.target.closest('.wb-tabs-btn, .wb-tab-item');
    if (!btn) return;
    var container = btn.closest('.wb-tabs');
    if (!container) return;
    handleKeydown(e, container);
  });

  // ── Public API ─────────────────────────────────────────────

  window.WBTabs = {
    activate: function (containerEl, tabId) {
      activate(containerEl, tabId);
    },
    activateById: function (tabId) {
      var btn = document.querySelector('[data-wb-tab="' + tabId + '"]');
      if (!btn) return;
      var container = btn.closest('[data-wb-tabs]');
      if (container) activate(container, tabId);
    }
  };

})();
