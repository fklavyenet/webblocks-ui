/* ============================================================
   WebBlocks UI — Tooltip (tooltip.js)

   Tooltips are anchored and positioned by the shared overlay
   runtime using the [data-wb-tooltip] attribute. This module adds:

   1. Programmatic show/hide API.
   2. Support for tooltips on disabled elements (which don't
      receive :hover). Wrap the disabled element in a
      <span data-wb-tooltip="..."> to work around this.
   3. data-wb-tooltip-delay — show delay in ms (default: 0).

   Usage (HTML):
     <button data-wb-tooltip="Save changes">Save</button>

   Usage (programmatic):
     WBTooltip.show(el);     // force show
     WBTooltip.hide(el);     // force hide
     WBTooltip.hideAll();    // hide all forced tooltips

   Hover, focus, and programmatic calls all feed the same
   runtime-managed tooltip layer.
   ============================================================ */

(function () {
  'use strict';

  var activeTarget = null, pendingTarget = null, showTimer = null, hideTimer = null;
  var hoveredTarget = null, focusedTarget = null, tooltipHovered = false, suppressedTarget = null;
  var tooltip = document.createElement('div');
  var body = document.createElement('div');
  var arrow = document.createElement('div');
  tooltip.className = 'wb-tooltip';
  tooltip.setAttribute('role', 'tooltip');
  tooltip.hidden = true;
  body.className = 'wb-tooltip-body';
  arrow.className = 'wb-tooltip-arrow';
  tooltip.appendChild(body); tooltip.appendChild(arrow);
  WBDom.overlay.ensureId(tooltip, 'tooltip');

  function cancelShow() { clearTimeout(showTimer); showTimer = null; pendingTarget = null; }
  function cancelHide() { clearTimeout(hideTimer); hideTimer = null; }
  function describe(target, add) {
    var ids = (target.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean).filter(function (id) { return id !== tooltip.id; });
    if (add) ids.push(tooltip.id);
    if (ids.length) target.setAttribute('aria-describedby', ids.join(' '));
    else target.removeAttribute('aria-describedby');
  }
  var instance = WBDom.overlay.create({
    kind: 'tooltip', group: 'tooltip', layer: 'anchored', element: tooltip, panel: tooltip,
    portal: true, position: 'anchored', placement: 'top-center', offset: 8, viewportPadding: 8,
    autoFocus: false, returnFocus: false, manageExpanded: false, manageControls: false,
    outsideClose: false, escapeClose: true, interactive: true,
    onToggle: function (open) { tooltip.hidden = !open; },
    onAfterClose: function (_, reason) {
      var target = activeTarget;
      cancelHide();
      if (target) {
        describe(target, false);
        if (reason === 'escape') suppressedTarget = target;
        activeTarget = null;
        WBDom.emit(target, 'wb:tooltip:hide');
      }
      tooltipHovered = false;
    }
  });
  WBDom.overlay.ensureLayer('anchored').appendChild(tooltip);

  function show(target) {
    if (!target || !target.getAttribute('data-wb-tooltip')) return;
    cancelShow(); cancelHide();
    if (activeTarget && activeTarget !== target) hide(activeTarget);
    activeTarget = target;
    body.textContent = target.getAttribute('data-wb-tooltip');
    tooltip.classList.toggle('wb-tooltip-wrap', target.hasAttribute('data-wb-tooltip-wrap'));
    var placement = target.getAttribute('data-wb-tooltip-placement') || 'top';
    instance.placement = /^(top|bottom|left|right)$/.test(placement) ? placement + '-center' : placement;
    instance.trigger = target;
    describe(target, true);
    WBDom.overlay.open(instance);
    WBDom.emit(target, 'wb:tooltip:show');
  }
  function hide(target) {
    if (!target || pendingTarget === target) cancelShow();
    if (target && activeTarget && target !== activeTarget) return;
    cancelHide();
    if (activeTarget) WBDom.overlay.close(instance, 'tooltip-hide');
  }
  function releaseSuppression() {
    if (suppressedTarget && hoveredTarget !== suppressedTarget && focusedTarget !== suppressedTarget) suppressedTarget = null;
  }
  function scheduleShow(target) {
    cancelHide();
    if (!target || target === suppressedTarget) return;
    cancelShow();
    var delay = parseInt(target.getAttribute('data-wb-tooltip-delay'), 10) || 0;
    if (delay <= 0) { show(target); return; }
    pendingTarget = target;
    showTimer = setTimeout(function () {
      if (target.isConnected && target !== suppressedTarget) show(target);
    }, delay);
  }
  function scheduleHide() {
    releaseSuppression();
    if (pendingTarget && hoveredTarget !== pendingTarget && focusedTarget !== pendingTarget) cancelShow();
    if (!activeTarget || hoveredTarget === activeTarget || focusedTarget === activeTarget || tooltipHovered) return;
    cancelHide();
    // Allow crossing the small anchor gap without requiring a precise pointer path.
    hideTimer = setTimeout(function () { hide(activeTarget); }, 180);
  }
  document.addEventListener('mouseover', function (event) {
    var target = event.target.closest('[data-wb-tooltip]');
    if (!target || (event.relatedTarget && target.contains(event.relatedTarget))) return;
    hoveredTarget = target; scheduleShow(target);
  });
  document.addEventListener('mouseout', function (event) {
    var target = event.target.closest('[data-wb-tooltip]');
    if (!target || (event.relatedTarget && target.contains(event.relatedTarget))) return;
    if (hoveredTarget === target) hoveredTarget = null;
    if (event.relatedTarget && tooltip.contains(event.relatedTarget)) tooltipHovered = true;
    scheduleHide();
  });
  tooltip.addEventListener('mouseover', function () { tooltipHovered = true; cancelHide(); });
  tooltip.addEventListener('mouseout', function (event) {
    if (event.relatedTarget && tooltip.contains(event.relatedTarget)) return;
    tooltipHovered = false; scheduleHide();
  });
  document.addEventListener('focusin', function (event) {
    var target = event.target.closest('[data-wb-tooltip]');
    if (!target) return;
    focusedTarget = target; scheduleShow(target);
  });
  document.addEventListener('focusout', function (event) {
    var target = event.target.closest('[data-wb-tooltip]');
    if (!target || (event.relatedTarget && target.contains(event.relatedTarget))) return;
    if (focusedTarget === target) focusedTarget = null;
    scheduleHide();
  });

  window.WBTooltip = { show: show, hide: hide, hideAll: function () { cancelShow(); hide(); } };
})();
