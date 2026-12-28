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

     Hosts render the initial active tab. WBTabs initializes missing semantics,
     inactive visibility and roving focus without emitting a change event.
     Authored IDs and labels are retained; nested groups keep independent state.
   ============================================================ */

(function () {
  'use strict';

  var BTN_SEL = '.wb-tabs-btn[data-wb-tab], .wb-tab-item[data-wb-tab]';
  var PANEL_SEL = '.wb-tabs-panel, .wb-tab-panel';
  var sequence = 0;

  function owned(container, selector) {
    return Array.from(container.querySelectorAll(selector)).filter(function (node) {
      return node.closest('.wb-tabs') === container;
    });
  }

  function missing(node, name, value) {
    if (!node.hasAttribute(name)) node.setAttribute(name, value);
  }

  function pairs(container) {
    var panels = owned(container, PANEL_SEL);
    return owned(container, BTN_SEL).map(function (button) {
      var panel = panels.find(function (item) { return item.id === button.getAttribute('data-wb-tab'); });
      return panel ? { button: button, panel: panel } : null;
    }).filter(Boolean);
  }

  function enabled(pair) {
    return !pair.button.disabled && pair.button.getAttribute('aria-disabled') !== 'true';
  }

  function prepare(container) {
    var items = pairs(container);
    if (!items.length) return items;
    owned(container, '.wb-tabs-nav, .wb-tab-list').forEach(function (list) { missing(list, 'role', 'tablist'); });
    items.forEach(function (pair) {
      if (!pair.button.id) {
        do { pair.button.id = 'wb-tab-' + (++sequence); } while (document.getElementById(pair.button.id) && document.getElementById(pair.button.id) !== pair.button);
      }
      missing(pair.button, 'role', 'tab');
      missing(pair.button, 'aria-controls', pair.panel.id);
      missing(pair.panel, 'role', 'tabpanel');
      missing(pair.panel, 'aria-labelledby', pair.button.id);
      missing(pair.panel, 'tabindex', '0');
    });
    return items;
  }

  function apply(container, items, selected) {
    items.forEach(function (pair) {
      var active = pair === selected;
      pair.button.classList.toggle('is-active', active);
      pair.button.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) pair.button.removeAttribute('tabindex');
      else pair.button.setAttribute('tabindex', '-1');
      pair.panel.classList.toggle('is-active', active);
      pair.panel.hidden = !active;
      pair.panel.setAttribute('aria-hidden', active ? 'false' : 'true');
    });
    var selector = container.getAttribute('data-wb-tabs-field');
    var field = selector ? container.querySelector(selector) : null;
    if (field && field.closest('.wb-tabs') === container) field.value = selected.panel.id;
  }

  function init(container) {
    if (!container) { document.querySelectorAll('.wb-tabs').forEach(init); return; }
    var items = prepare(container);
    var selected = items.find(function (pair) { return enabled(pair) && pair.button.classList.contains('is-active'); }) ||
      items.find(function (pair) { return enabled(pair) && pair.button.getAttribute('aria-selected') === 'true'; }) ||
      items.find(function (pair) { return enabled(pair) && pair.panel.classList.contains('is-active'); }) || items.find(enabled);
    if (selected) apply(container, items, selected);
  }

  function activate(container, targetId) {
    var items = prepare(container);
    var selected = items.find(function (pair) { return pair.panel.id === targetId && enabled(pair); });
    if (!selected) return;
    apply(container, items, selected);
    WBDom.emit(container, 'wb:tabs:change', { tabId: targetId });
  }

  function handleKeydown(event, container) {
    var items = pairs(container).filter(enabled);
    var buttons = items.map(function (pair) { return pair.button; });
    var index = buttons.indexOf(document.activeElement);
    if (index === -1) return;
    var list = document.activeElement.closest('.wb-tabs-nav, .wb-tab-list');
    var rtl = getComputedStyle(list || container).direction === 'rtl';
    var next = null;
    if (event.key === (rtl ? 'ArrowLeft' : 'ArrowRight') || event.key === 'ArrowDown') next = buttons[(index + 1) % buttons.length];
    else if (event.key === (rtl ? 'ArrowRight' : 'ArrowLeft') || event.key === 'ArrowUp') next = buttons[(index - 1 + buttons.length) % buttons.length];
    else if (event.key === 'Home') next = buttons[0];
    else if (event.key === 'End') next = buttons[buttons.length - 1];
    if (next) {
      event.preventDefault();
      next.focus();
      activate(container, next.getAttribute('data-wb-tab'));
    }
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest(BTN_SEL);
    if (!button) return;
    var container = button.closest('.wb-tabs');
    if (!container) return;
    event.preventDefault();
    activate(container, button.getAttribute('data-wb-tab'));
  });
  document.addEventListener('keydown', function (event) {
    var button = event.target.closest(BTN_SEL);
    if (button && button.closest('.wb-tabs')) handleKeydown(event, button.closest('.wb-tabs'));
  });

  function ready() {
    init();
    new MutationObserver(function (records) {
      var containers = new Set();
      records.forEach(function (record) {
        if (!record.addedNodes.length) return;
        if (record.target.nodeType === 1 && record.target.closest('.wb-tabs')) containers.add(record.target.closest('.wb-tabs'));
        record.addedNodes.forEach(function (node) {
          if (node.nodeType !== 1) return;
          if (node.matches('.wb-tabs')) containers.add(node);
          node.querySelectorAll('.wb-tabs').forEach(function (group) { containers.add(group); });
        });
      });
      containers.forEach(init);
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();

  window.WBTabs = {
    init: init,
    activate: activate,
    activateById: function (tabId) {
      var button = Array.from(document.querySelectorAll(BTN_SEL)).find(function (node) { return node.getAttribute('data-wb-tab') === tabId; });
      if (button && button.closest('.wb-tabs')) activate(button.closest('.wb-tabs'), tabId);
    }
  };
})();
