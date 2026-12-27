/* ============================================================
   WebBlocks UI — Sidebar (sidebar.js)

   Existing sidebars retain their mobile-only controller.
   Opt in to desktop full-hide with data-wb-sidebar-desktop="collapsible".
   Optional data-wb-sidebar-storage="host.scope" remembers only desktop state.
   Use data-wb-sidebar-desktop-toggle on wb-navbar-toggle for a persistent invoker.
   ============================================================ */

(function () {
  'use strict';

  var mobile = window.matchMedia('(max-width: 768px)');
  var initialized = new WeakSet();
  var viewportStates = new WeakMap();
  var scrollOwners = new Set();
  var previousOverflow = '';

  function collapsible(sidebar) {
    return sidebar.getAttribute('data-wb-sidebar-desktop') === 'collapsible';
  }

  function storageKey(sidebar) {
    var key = sidebar.getAttribute('data-wb-sidebar-storage');
    return key ? 'wb-sidebar:' + key : null;
  }

  function init(sidebar) {
    if (!sidebar) {
      document.querySelectorAll('.wb-sidebar[data-wb-sidebar-desktop="collapsible"]').forEach(init);
      return;
    }
    if (!collapsible(sidebar)) return;
    if (!initialized.has(sidebar)) {
      initialized.add(sidebar);
      viewportStates.set(sidebar, mobile.matches);
      var key = storageKey(sidebar);
      if (key) {
        try {
          var saved = window.localStorage.getItem(key);
          if (saved === 'collapsed' || saved === 'expanded') {
            sidebar.classList.toggle('is-collapsed', saved === 'collapsed');
          }
        } catch (error) { /* Storage restrictions must not disable navigation. */ }
      }
    }
    syncVisibility(sidebar);
  }

  function getSidebar(trigger) {
    var target = trigger.getAttribute('data-wb-target');
    try {
      return target ? document.querySelector(target) : document.querySelector('.wb-sidebar');
    } catch (error) {
      return null;
    }
  }

  function getBackdrop(sidebar) {
    var parent = sidebar.parentElement;
    return parent ? parent.querySelector('[data-wb-sidebar-backdrop]') : null;
  }

  function isOpen(sidebar) {
    if (collapsible(sidebar)) {
      init(sidebar);
      if (!mobile.matches) return !sidebar.classList.contains('is-collapsed');
    }
    return sidebar.classList.contains('is-open');
  }

  function triggers(sidebar) {
    return Array.from(document.querySelectorAll('[data-wb-toggle="sidebar"]')).filter(function (button) {
      return getSidebar(button) === sidebar;
    });
  }

  function syncTriggers(sidebar, expanded) {
    triggers(sidebar).forEach(function (button) {
      button.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      button.classList.toggle('is-open', expanded);
      var label = button.getAttribute(expanded ? 'data-wb-sidebar-label-expanded' : 'data-wb-sidebar-label-collapsed');
      if (label) {
        // A visible tooltip describes the previous action until its next hover.
        // Dismiss only this trigger's tooltip when the action name changes.
        if (button.getAttribute('aria-label') !== label && window.WBTooltip) window.WBTooltip.hide(button);
        button.setAttribute('aria-label', label);
        if (button.hasAttribute('data-wb-tooltip')) button.setAttribute('data-wb-tooltip', label);
      }
    });
  }

  function returnFocus(sidebar) {
    if (!sidebar.contains(document.activeElement)) return;
    var button = triggers(sidebar).find(function (candidate) {
      return !sidebar.contains(candidate) && !candidate.disabled &&
        !candidate.closest('[hidden], [inert]') && candidate.getClientRects().length > 0;
    });
    if (button) button.focus({ preventScroll: true });
  }

  function syncVisibility(sidebar) {
    var visible = mobile.matches ? sidebar.classList.contains('is-open') : !sidebar.classList.contains('is-collapsed');
    if (!visible) returnFocus(sidebar);
    sidebar.inert = !visible;
    sidebar.setAttribute('aria-hidden', visible ? 'false' : 'true');
    syncTriggers(sidebar, visible);
  }

  function lockScroll(sidebar, lock) {
    if (lock) {
      if (!scrollOwners.size) previousOverflow = document.body.style.overflow;
      scrollOwners.add(sidebar);
      document.body.style.overflow = 'hidden';
    } else if (scrollOwners.delete(sidebar) && !scrollOwners.size) {
      document.body.style.overflow = previousOverflow;
    }
  }

  function setOpen(sidebar, expanded) {
    var desktop = collapsible(sidebar) && !mobile.matches;
    if (collapsible(sidebar)) init(sidebar);
    if (desktop) {
      sidebar.classList.toggle('is-collapsed', !expanded);
      var key = storageKey(sidebar);
      if (key) {
        try {
          window.localStorage.setItem(key, expanded ? 'expanded' : 'collapsed');
        } catch (error) { /* In-memory interaction still works. */ }
      }
    } else {
      // A user action at the new mobile width wins over a pending resize debounce.
      if (mobile.matches) viewportStates.set(sidebar, true);
      sidebar.classList.toggle('is-open', expanded);
      var backdrop = getBackdrop(sidebar);
      if (backdrop) backdrop.classList.toggle('is-open', expanded);
      lockScroll(sidebar, expanded);
    }
    if (collapsible(sidebar)) syncVisibility(sidebar);
    else syncTriggers(sidebar, expanded);
    WBDom.emit(sidebar, expanded ? 'wb:sidebar:open' : 'wb:sidebar:close');
  }

  function open(sidebar) { setOpen(sidebar, true); }
  function close(sidebar) { setOpen(sidebar, false); }
  function toggle(sidebar) { setOpen(sidebar, !isOpen(sidebar)); }

  // Viewport changes never overwrite the desktop preference or carry an open
  // mobile drawer to desktop. The next mobile visit starts with a closed menu.
  window.addEventListener('resize', WBDom.debounce(function () {
    document.querySelectorAll('.wb-sidebar').forEach(function (sidebar) {
      if (!mobile.matches || collapsible(sidebar)) {
        if (mobile.matches && viewportStates.get(sidebar) === true) return;
        sidebar.classList.remove('is-open');
        var backdrop = getBackdrop(sidebar);
        if (backdrop) backdrop.classList.remove('is-open');
        lockScroll(sidebar, false);
        if (collapsible(sidebar)) init(sidebar);
        else syncTriggers(sidebar, false);
      }
      viewportStates.set(sidebar, mobile.matches);
    });
  }, 100));

  document.addEventListener('click', function (event) {
    var trigger = event.target.closest('[data-wb-toggle="sidebar"]');
    if (trigger) {
      var sidebar = getSidebar(trigger);
      if (sidebar) {
        event.preventDefault();
        toggle(sidebar);
      }
      return;
    }
    var backdrop = event.target.closest('[data-wb-sidebar-backdrop]');
    if (backdrop && mobile.matches) {
      var parent = backdrop.parentElement;
      var opened = parent && parent.querySelector('.wb-sidebar.is-open');
      if (opened) close(opened);
      return;
    }
    if (mobile.matches) {
      var link = event.target.closest('.wb-sidebar a[href]');
      var owner = link && link.closest('.wb-sidebar');
      if (owner && owner.classList.contains('is-open') &&
          (collapsible(owner) || link.classList.contains('wb-sidebar-link'))) close(owner);
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && mobile.matches) {
      var sidebar = document.querySelector('.wb-sidebar.is-open');
      if (sidebar) close(sidebar);
    }
  });

  function ready() {
    document.querySelectorAll('.wb-sidebar').forEach(function (sidebar) {
      viewportStates.set(sidebar, mobile.matches);
    });
    init();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();

  window.WBSidebar = { open: open, close: close, toggle: toggle, isOpen: isOpen, init: init };
})();
