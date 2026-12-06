/* ============================================================
   WebBlocks UI — Gallery Pattern (gallery.js)

   Inline gallery pattern that populates a shared wb-modal viewer.
   The viewer remains a content-first wb-modal usage mode.
   ============================================================ */

(function () {
  'use strict';

  var activeViewer = null;
  var customLayout = '.wb-gallery--weighted, .wb-gallery--equal-height, .wb-gallery--physical-scale, .wb-gallery--physical-auto';
  var defaultImageRatio = 4 / 3;
  var autoStates = new Map();
  var autoOwners = new WeakMap();
  var stoppedAuto = new WeakSet();

  function autoStyle(state, node, name, value) {
    var owner = autoOwners.get(node);
    if (owner && owner !== state) releaseAutoNode(owner, node);
    var saved = state.styles.get(node);
    if (!saved) {
      saved = {};
      state.styles.set(node, saved);
      autoOwners.set(node, state);
    }
    if (!Object.prototype.hasOwnProperty.call(saved, name)) {
      saved[name] = [node.style.getPropertyValue(name), node.style.getPropertyPriority(name)];
    }
    node.style.setProperty(name, value);
  }

  function releaseAutoNode(state, node) {
    var saved = state.styles.get(node);
    if (saved && autoOwners.get(node) === state) {
      Object.keys(saved).forEach(function (name) {
        if (saved[name][0]) node.style.setProperty(name, saved[name][0], saved[name][1]);
        else node.style.removeProperty(name);
      });
      autoOwners.delete(node);
    }
    state.styles.delete(node);
    state.sizes.delete(node);
    if (state.resize && node !== state.grid) state.resize.unobserve(node);
  }

  function clearAutoStyles(state) {
    state.styles.forEach(function (_, node) { releaseAutoNode(state, node); });
    if (state.grid.getAttribute('data-wb-gallery-layout-ready') === 'physical-auto') {
      state.grid.removeAttribute('data-wb-gallery-layout-ready');
    }
  }

  function destroyAuto(gallery) {
    var state = autoStates.get(gallery);
    if (!state) return;
    if (state.frame) window.cancelAnimationFrame(state.frame);
    if (state.resize) state.resize.disconnect();
    if (state.mutations) state.mutations.disconnect();
    clearAutoStyles(state);
    autoStates.delete(gallery);
  }

  function queueAuto(state) {
    if (state.frame) return;
    state.frame = window.requestAnimationFrame(function () {
      state.frame = 0;
      if (!state.gallery.isConnected) destroyAuto(state.gallery);
      else updateLayout(state.gallery);
    });
  }

  // MaxRects-style free-space splitting. Sizes include only one trailing gap;
  // neither rotation nor independent image scaling is permitted.
  function autoBin(order, width, height, gapX, gapY, byArea) {
    var free = [{ x: 0, y: 0, width: width + gapX, height: height + gapY }];
    var placed = [];
    var epsilon = 0.00001;
    for (var index = 0; index < order.length; index++) {
      var entry = order[index];
      var w = entry.width + gapX;
      var h = entry.height + gapY;
      var chosen = null;
      var first = Infinity;
      var second = Infinity;
      free.forEach(function (rect) {
        if (w > rect.width + epsilon || h > rect.height + epsilon) return;
        var short = Math.min(rect.width - w, rect.height - h);
        var score = byArea ? rect.width * rect.height - w * h : short;
        var tie = byArea ? short : Math.max(rect.width - w, rect.height - h);
        if (score < first - epsilon || (Math.abs(score - first) < epsilon && tie < second)) {
          chosen = { x: rect.x, y: rect.y, width: w, height: h };
          first = score;
          second = tie;
        }
      });
      if (!chosen) return null;
      var split = [];
      free.forEach(function (rect) {
        var u = chosen;
        if (u.x >= rect.x + rect.width - epsilon || u.x + u.width <= rect.x + epsilon ||
            u.y >= rect.y + rect.height - epsilon || u.y + u.height <= rect.y + epsilon) {
          split.push(rect);
          return;
        }
        if (u.x > rect.x + epsilon) split.push({ x: rect.x, y: rect.y, width: u.x - rect.x, height: rect.height });
        if (u.x + u.width < rect.x + rect.width - epsilon) split.push({ x: u.x + u.width, y: rect.y, width: rect.x + rect.width - u.x - u.width, height: rect.height });
        if (u.y > rect.y + epsilon) split.push({ x: rect.x, y: rect.y, width: rect.width, height: u.y - rect.y });
        if (u.y + u.height < rect.y + rect.height - epsilon) split.push({ x: rect.x, y: u.y + u.height, width: rect.width, height: rect.y + rect.height - u.y - u.height });
      });
      free = split.filter(function (rect, i) {
        return !split.some(function (other, j) {
          return i !== j && other.x <= rect.x + epsilon && other.y <= rect.y + epsilon &&
            other.x + other.width >= rect.x + rect.width - epsilon && other.y + other.height >= rect.y + rect.height - epsilon &&
            (j < i || other.width * other.height > rect.width * rect.height + epsilon);
        });
      });
      placed.push({ entry: entry, x: chosen.x, y: chosen.y });
    }
    return { items: placed, height: Math.max.apply(null, placed.map(function (p) { return p.y + p.entry.height; })) };
  }

  function packAuto(entries, width, gapX, gapY) {
    var sorts = [
      function (a, b) { return b.width * b.height - a.width * a.height; },
      function (a, b) { return b.height - a.height; },
      function (a, b) { return b.width - a.width; }
    ];
    if (entries.length > 40) sorts = sorts.slice(0, 1);
    var best = null;
    sorts.forEach(function (compare) {
      var order = entries.slice().sort(compare);
      [false, true].slice(0, entries.length > 40 ? 1 : 2).forEach(function (byArea) {
        var low = Math.max.apply(null, entries.map(function (e) { return e.height; }));
        var high = entries.reduce(function (sum, e) { return sum + e.height + gapY; }, 0);
        var result = autoBin(order, width, high, gapX, gapY, byArea);
        if (!result) return;
        for (var attempt = 0; attempt < (entries.length > 40 ? 5 : 8); attempt++) {
          var middle = (low + high) / 2;
          var candidate = autoBin(order, width, middle, gapX, gapY, byArea);
          if (candidate) { high = middle; result = candidate; }
          else low = middle;
        }
        if (!best || result.height < best.height) best = result;
      });
    });
    return best;
  }

  function updatePhysicalAuto(gallery, grid) {
    if (stoppedAuto.has(gallery)) return;
    var state = autoStates.get(gallery);
    if (state && state.grid !== grid) { destroyAuto(gallery); state = null; }
    if (!state) {
      state = { gallery: gallery, grid: grid, styles: new Map(), sizes: new Map(), width: 0, frame: 0 };
      autoStates.set(gallery, state);
      if (window.ResizeObserver) {
        state.resize = new ResizeObserver(function (records) {
          if (records.some(function (record) {
            if (record.target === grid) return Math.abs(grid.clientWidth - state.width) > 0.25;
            var previous = state.sizes.get(record.target);
            return previous && Math.abs(record.target.getBoundingClientRect().height - previous) > 0.25;
          })) queueAuto(state);
        });
        state.resize.observe(grid);
      }
      if (window.MutationObserver) {
        state.mutations = new MutationObserver(function () { queueAuto(state); });
        state.mutations.observe(gallery, { childList: true, subtree: true, characterData: true, attributes: true,
          attributeFilter: ['class', 'hidden', 'src', 'width', 'height', 'data-wb-gallery-physical-width', 'data-wb-gallery-physical-height'] });
      }
    }
    var width = grid.clientWidth;
    state.width = width;
    if (!width) return;
    var items = toArray(grid.children).filter(function (item) {
      return item.matches('.wb-gallery-item') && !item.hidden && window.getComputedStyle(item).display !== 'none';
    });
    state.styles.forEach(function (_, node) { if (node !== grid && items.indexOf(node) === -1) releaseAutoNode(state, node); });
    var entries = items.map(function (item) {
      return { item: item, physicalWidth: Number(item.getAttribute('data-wb-gallery-physical-width')),
        physicalHeight: Number(item.getAttribute('data-wb-gallery-physical-height')) };
    });
    if (entries.some(function (e) {
      return !Number.isFinite(e.physicalWidth) || !Number.isFinite(e.physicalHeight) || e.physicalWidth <= 0 || e.physicalHeight <= 0 || !e.item.querySelector('.wb-gallery-media');
    })) { clearAutoStyles(state); return; }
    grid.setAttribute('data-wb-gallery-layout-ready', 'physical-auto');
    if (!entries.length) { autoStyle(state, grid, '--wb-gallery-auto-height', '0px'); return; }
    var computed = window.getComputedStyle(grid);
    var gapX = parseFloat(computed.columnGap) || 0;
    var gapY = parseFloat(computed.rowGap) || 0;
    var maximum = Math.max.apply(null, entries.map(function (e) { return e.physicalWidth; }));
    var physicalArea = entries.reduce(function (sum, e) { return sum + e.physicalWidth * e.physicalHeight; }, 0);
    if (!Number.isFinite(physicalArea) || physicalArea <= 0) { clearAutoStyles(state); return; }
    var target = Math.sqrt(physicalArea * (width < 440 ? 0.85 : 1.35));
    var candidates = entries.length === 1 ? [maximum] : [Math.max(maximum, target * 0.85), Math.max(maximum, target * 1.1)];
    if (entries.length > 40) candidates = candidates.slice(0, 1);
    var best = null;
    var bestScore = Infinity;
    candidates.forEach(function (physicalWidth) {
      var scale = width / physicalWidth;
      var measured = entries.map(function (e) {
        var w = e.physicalWidth * scale;
        var mediaHeight = e.physicalHeight * scale;
        autoStyle(state, e.item, '--wb-gallery-auto-width', w + 'px');
        autoStyle(state, e.item, '--wb-gallery-auto-media-height', mediaHeight + 'px');
        return { item: e.item, width: w, mediaHeight: mediaHeight, height: Math.max(mediaHeight, e.item.getBoundingClientRect().height) };
      });
      if (measured.some(function (e) { return !Number.isFinite(e.width + e.height) || e.width <= 0 || e.height <= 0; })) return;
      var packed = packAuto(measured, width, gapX, gapY);
      if (!packed) return;
      var area = measured.reduce(function (sum, e) { return sum + e.width * e.height; }, 0);
      var shape = Math.log((width / packed.height) / (width < 440 ? 0.85 : 1.35));
      var score = width * packed.height / area + 0.2 * shape * shape;
      if (score < bestScore) { bestScore = score; best = packed; }
    });
    if (!best) { clearAutoStyles(state); return; }
    best.items.forEach(function (placed) {
      var e = placed.entry;
      autoStyle(state, e.item, '--wb-gallery-auto-width', e.width + 'px');
      autoStyle(state, e.item, '--wb-gallery-auto-media-height', e.mediaHeight + 'px');
      autoStyle(state, e.item, '--wb-gallery-auto-x', placed.x + 'px');
      autoStyle(state, e.item, '--wb-gallery-auto-y', placed.y + 'px');
      state.sizes.set(e.item, e.item.getBoundingClientRect().height);
      if (state.resize) state.resize.observe(e.item);
    });
    autoStyle(state, grid, '--wb-gallery-auto-height', best.height + 'px');
  }

  function toArray(list) {
    return Array.prototype.slice.call(list || []);
  }

  function trim(value) {
    return value == null ? '' : String(value).trim();
  }

  function updateWeights(gallery, grid) {
    var weights = trim(gallery.getAttribute('data-wb-gallery-weights')).split(/\s+/).map(Number);
    var total = weights.reduce(function (sum, weight) { return sum + weight; }, 0);
    if (weights.length < 2 || weights.length > 5 || !Number.isFinite(total) || weights.some(function (weight) { return weight <= 0; })) {
      grid.style.removeProperty('--wb-gallery-tracks');
      return;
    }

    var tracks = weights.map(function (weight) { return 'minmax(0, ' + weight / total + 'fr)'; });
    grid.style.setProperty('--wb-gallery-tracks', tracks.join(' '));
  }

  function declaredImageRatio(image) {
    var width = Number(image.getAttribute('width'));
    var height = Number(image.getAttribute('height'));
    return Number.isSafeInteger(width) && Number.isSafeInteger(height) && width > 0 && height > 0 ? width / height : 0;
  }

  function imageRatio(image) {
    if (!image) return defaultImageRatio;
    return declaredImageRatio(image) || image.naturalWidth / image.naturalHeight || defaultImageRatio;
  }

  function updateEqualHeight(gallery, grid, items) {
    var count = Number(gallery.getAttribute('data-wb-gallery-items-per-row'));
    if (!Number.isInteger(count) || count < 2 || count > 5) count = 3;
    var previousTotal = 0;
    var ratios = items.map(function (item) { return imageRatio(item.querySelector('img.wb-gallery-media')); });

    grid.style.setProperty('--wb-gallery-row-gaps', count - 1);
    for (var start = 0; start < items.length; start += count) {
      var row = ratios.slice(start, start + count);
      var total = row.reduce(function (sum, ratio) { return sum + ratio; }, 0);
      if (row.length < count) {
        total = Math.max(previousTotal, total + (count - row.length) * defaultImageRatio);
      }
      row.forEach(function (ratio, index) {
        var item = items[start + index];
        item.style.setProperty('--wb-gallery-item-ratio', ratio);
        item.style.setProperty('--wb-gallery-item-share', ratio / total);
      });
      previousTotal = total;
    }
    grid.setAttribute('data-wb-gallery-layout-ready', 'equal-height');
  }

  function updatePhysicalScale(gallery, grid) {
    var alignment = gallery.getAttribute('data-wb-gallery-vertical-alignment');
    var offsetFactor = alignment === 'top' ? 0 : alignment === 'center' ? 0.5 : 1;
    var rows = toArray(grid.children).filter(function (row) { return row.matches('.wb-gallery-row'); }).map(function (row) {
      return toArray(row.children).filter(function (item) { return item.matches('.wb-gallery-item'); }).map(function (item) {
        return {
          item: item,
          width: Number(item.getAttribute('data-wb-gallery-physical-width')),
          height: Number(item.getAttribute('data-wb-gallery-physical-height'))
        };
      });
    }).filter(function (row) { return row.length > 0; });
    var items = rows.flat();
    var valid = items.length > 0 && items.every(function (entry) {
      return Number.isFinite(entry.width) && Number.isFinite(entry.height) && entry.width > 0 && entry.height > 0;
    });
    if (!valid) {
      grid.removeAttribute('data-wb-gallery-layout-ready');
      return;
    }
    var widest = Math.max.apply(null, items.map(function (entry) { return entry.width; }));
    var maxTotal = Math.max.apply(null, rows.map(function (row) {
      return row.reduce(function (sum, entry) { return sum + entry.width; }, 0);
    }));
    var maxGaps = Math.max.apply(null, rows.map(function (row) { return row.length - 1; }));
    grid.style.setProperty('--wb-gallery-physical-gaps', maxGaps);
    rows.forEach(function (row) {
      var tallest = Math.max.apply(null, row.map(function (entry) { return entry.height; }));
      row.forEach(function (entry) {
        entry.item.style.setProperty('--wb-gallery-physical-narrow', entry.width / widest);
        entry.item.style.setProperty('--wb-gallery-physical-wide', entry.width / maxTotal);
        entry.item.style.setProperty('--wb-gallery-physical-offset', (tallest - entry.height) * offsetFactor / maxTotal);
        entry.item.style.setProperty('--wb-gallery-physical-ratio', entry.width / entry.height);
      });
    });
    grid.setAttribute('data-wb-gallery-layout-ready', 'physical-scale');
  }

  function updateLayout(gallery) {
    var grid = toArray(gallery.children).find(function (child) { return child.matches('.wb-gallery-grid'); });
    if (!gallery.matches('.wb-gallery--physical-auto') || !grid) destroyAuto(gallery);
    if (!grid) return;

    if (gallery.matches('.wb-gallery--physical-auto')) {
      updatePhysicalAuto(gallery, grid);
      return;
    }

    if (gallery.matches('.wb-gallery--physical-scale')) {
      updatePhysicalScale(gallery, grid);
      return;
    }

    var items = toArray(grid.children).filter(function (item) { return item.matches('.wb-gallery-item'); });
    if (gallery.matches('.wb-gallery--equal-height')) {
      updateEqualHeight(gallery, grid, items);
      return;
    }

    if (grid.hasAttribute('data-wb-gallery-layout-ready')) {
      grid.removeAttribute('data-wb-gallery-layout-ready');
      grid.style.removeProperty('--wb-gallery-row-gaps');
      items.forEach(function (item) {
        item.style.removeProperty('--wb-gallery-item-ratio');
        item.style.removeProperty('--wb-gallery-item-share');
      });
    }
    if (gallery.matches('.wb-gallery--weighted')) updateWeights(gallery, grid);
    else grid.style.removeProperty('--wb-gallery-tracks');
  }

  function updateLayouts(root) {
    if (root.matches && root.matches('.wb-gallery')) updateLayout(root);
    if (root.querySelectorAll) {
      toArray(root.querySelectorAll(customLayout)).forEach(updateLayout);
    }
  }

  function getModalSelector(trigger) {
    return trigger ? (trigger.getAttribute('data-wb-gallery-target') || trigger.getAttribute('data-wb-target')) : '';
  }

  function getViewerParts(modal) {
    return {
      image: modal.querySelector('.wb-gallery-viewer-image'),
      caption: modal.querySelector('.wb-gallery-viewer-caption'),
      meta: modal.querySelector('.wb-gallery-viewer-meta'),
      counter: modal.querySelector('.wb-gallery-viewer-counter'),
      prev: modal.querySelector('.wb-gallery-viewer-prev'),
      next: modal.querySelector('.wb-gallery-viewer-next')
    };
  }

  function getGallery(trigger) {
    return trigger ? trigger.closest('.wb-gallery') : null;
  }

  function getItems(gallery, modalSelector) {
    if (!gallery || !modalSelector) return [];

    return toArray(gallery.querySelectorAll('.wb-gallery-trigger')).filter(function (item) {
      return getModalSelector(item) === modalSelector;
    });
  }

  function readItem(trigger) {
    var item = trigger.closest('.wb-gallery-item') || trigger.parentElement;
    var image = trigger.querySelector('.wb-gallery-media') || trigger.querySelector('img');
    var caption = item ? item.querySelector('.wb-gallery-caption') : null;
    var meta = item ? item.querySelector('.wb-gallery-meta') : null;

    return {
      full: trim(trigger.getAttribute('data-wb-gallery-full')) || trim(trigger.getAttribute('href')) || (image ? trim(image.getAttribute('src')) : ''),
      alt: trim(trigger.getAttribute('data-wb-gallery-alt')) || (image ? trim(image.getAttribute('alt')) : ''),
      caption: trim(trigger.getAttribute('data-wb-gallery-caption')) || (caption ? trim(caption.textContent) : ''),
      meta: trim(trigger.getAttribute('data-wb-gallery-meta')) || (meta ? trim(meta.textContent) : ''),
      width: trim(trigger.getAttribute('data-wb-gallery-width')) || (image ? trim(image.getAttribute('width')) : ''),
      height: trim(trigger.getAttribute('data-wb-gallery-height')) || (image ? trim(image.getAttribute('height')) : '')
    };
  }

  function setText(element, value) {
    if (!element) return;
    var hasValue = !!trim(value);
    element.textContent = hasValue ? value : '';
    element.hidden = !hasValue;
  }

  function setDisabled(button, disabled) {
    if (!button) return;
    button.disabled = disabled;
    button.setAttribute('aria-disabled', disabled ? 'true' : 'false');
  }

  function syncModalLabel(state, item) {
    if (!state || !state.modal) return;

    var captionId = state.parts.caption && state.parts.caption.id ? state.parts.caption.id : '';
    var label = trim(item.caption) || trim(item.alt) || 'Gallery viewer';

    if (captionId && trim(item.caption)) {
      state.modal.setAttribute('aria-labelledby', captionId);
      state.modal.removeAttribute('aria-label');
      return;
    }

    state.modal.removeAttribute('aria-labelledby');
    state.modal.setAttribute('aria-label', label);
  }

  function emitChange(state, item) {
    if (!state || !state.modal) return;

    WBDom.emit(state.modal, 'wb:gallery:change', {
      index: state.index,
      count: state.items.length,
      item: item,
      trigger: state.items[state.index]
    });
  }

  function render(state) {
    if (!state || !state.items.length || state.index < 0 || state.index >= state.items.length) return;

    var item = readItem(state.items[state.index]);
    var parts = state.parts;

    if (parts.image) {
      parts.image.src = item.full;
      parts.image.alt = item.alt;

      if (item.width) parts.image.setAttribute('width', item.width);
      else parts.image.removeAttribute('width');

      if (item.height) parts.image.setAttribute('height', item.height);
      else parts.image.removeAttribute('height');
    }

    setText(parts.caption, item.caption);
    setText(parts.meta, item.meta);
    syncModalLabel(state, item);

    if (parts.counter) {
      parts.counter.textContent = (state.index + 1) + ' / ' + state.items.length;
    }

    setDisabled(parts.prev, state.index <= 0);
    setDisabled(parts.next, state.index >= state.items.length - 1);
    emitChange(state, item);
  }

  function buildState(trigger) {
    var modalSelector = getModalSelector(trigger);
    var modal = modalSelector ? document.querySelector(modalSelector) : null;
    var gallery = getGallery(trigger);
    var items = getItems(gallery, modalSelector);
    var index = items.indexOf(trigger);

    if (!modal || !gallery || index === -1) return null;

    return {
      modal: modal,
      gallery: gallery,
      items: items,
      index: index,
      parts: getViewerParts(modal)
    };
  }

  function openTrigger(trigger) {
    if (!trigger) return false;

    var state = buildState(trigger);
    if (!state) return false;

    activeViewer = state;
    render(state);
    WBModal.open(state.modal, trigger);
    return true;
  }

  function step(direction) {
    if (!activeViewer || WBModal.getActive() !== activeViewer.modal) return false;

    var nextIndex = activeViewer.index + direction;
    if (nextIndex < 0 || nextIndex >= activeViewer.items.length) return false;

    activeViewer.index = nextIndex;
    render(activeViewer);
    return true;
  }

  function onTriggerClick(e) {
    var trigger = e.target.closest('.wb-gallery .wb-gallery-trigger');
    if (!trigger || !getModalSelector(trigger)) return;

    e.preventDefault();
    openTrigger(trigger);
  }

  function onViewerControlClick(e) {
    var prev = e.target.closest('.wb-gallery-viewer-prev');
    var next = e.target.closest('.wb-gallery-viewer-next');

    if (prev && activeViewer && activeViewer.modal.contains(prev)) {
      e.preventDefault();
      step(-1);
      return;
    }

    if (next && activeViewer && activeViewer.modal.contains(next)) {
      e.preventDefault();
      step(1);
    }
  }

  function onKeydown(e) {
    if (!activeViewer || WBModal.getActive() !== activeViewer.modal) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;

    var active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) {
      return;
    }

    if (e.key === 'ArrowLeft') {
      if (step(-1)) e.preventDefault();
      return;
    }

    if (e.key === 'ArrowRight') {
      if (step(1)) e.preventDefault();
    }
  }

  document.addEventListener('click', onTriggerClick);
  document.addEventListener('click', onViewerControlClick);
  document.addEventListener('keydown', onKeydown);

  document.addEventListener('load', function (event) {
    var image = event.target;
    if (!image.matches || !image.matches('img.wb-gallery-media')) return;
    if (declaredImageRatio(image)) return;
    var gallery = image.closest('.wb-gallery');
    if (gallery && gallery.matches('.wb-gallery--equal-height')) updateLayout(gallery);
  }, true);

  function initializeLayouts() {
    updateLayouts(document);
    if (window.MutationObserver) new MutationObserver(function (records) {
      records.forEach(function (record) {
        if (record.type === 'attributes') {
          if (autoStates.has(record.target)) queueAuto(autoStates.get(record.target));
          else if (record.target.matches('.wb-gallery--physical-auto')) updateLayout(record.target);
          return;
        }
        toArray(record.addedNodes).forEach(function (node) {
          if (node.nodeType !== 1) return;
          if (node.matches('.wb-gallery--physical-auto')) updateLayout(node);
          toArray(node.querySelectorAll('.wb-gallery--physical-auto')).forEach(updateLayout);
        });
      });
      autoStates.forEach(function (state, gallery) { if (!gallery.isConnected) destroyAuto(gallery); });
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    if (!window.ResizeObserver) window.addEventListener('resize', function () { autoStates.forEach(queueAuto); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeLayouts, { once: true });
  } else initializeLayouts();

  document.addEventListener('wb:modal:close', function (e) {
    if (activeViewer && e.target === activeViewer.modal) {
      activeViewer = null;
    }
  });

  window.WBGallery = {
    update: function (root) {
      if (typeof root === 'string') root = document.querySelector(root);
      if (root) {
        stoppedAuto.delete(root);
        if (root.querySelectorAll) toArray(root.querySelectorAll('.wb-gallery--physical-auto')).forEach(function (gallery) { stoppedAuto.delete(gallery); });
        updateLayouts(root);
      }
    },
    destroy: function (root) {
      if (typeof root === 'string') root = document.querySelector(root);
      if (!root) return;
      stoppedAuto.add(root);
      destroyAuto(root);
      if (root.querySelectorAll) toArray(root.querySelectorAll('.wb-gallery--physical-auto')).forEach(function (gallery) {
        stoppedAuto.add(gallery);
        destroyAuto(gallery);
      });
    },
    open: function (trigger) {
      if (typeof trigger === 'string') trigger = document.querySelector(trigger);
      return openTrigger(trigger);
    },
    prev: function () {
      return step(-1);
    },
    next: function () {
      return step(1);
    },
    getActive: function () {
      return activeViewer;
    }
  };

})();
