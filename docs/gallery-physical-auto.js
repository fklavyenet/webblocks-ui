/* Synthetic documentation fixtures. The shipped WBGallery runtime alone
   owns packing and automatic reflow after these host-owned DOM mutations. */
(function () {
  'use strict';
  function initialize() {
    document.querySelectorAll('[data-gallery-physical-demo]').forEach(function (demo) {
      var grid = demo.querySelector('.wb-gallery-grid');
      var select = demo.querySelector('select');
      var add = demo.querySelector('[data-gallery-demo-add]');
      var remove = demo.querySelector('[data-gallery-demo-remove]');
      var count = demo.querySelector('[data-gallery-demo-count]');
      var sizes = [[70, 80], [7, 8], [65, 40], [32, 32], [58, 44], [46, 42], [14, 14], [90, 30], [30, 42], [12, 12], [45, 60], [24, 35]];
      var sequence = 0;
      function append() {
        var size = sizes[sequence % sizes.length];
        var number = ++sequence;
        var label = demo.dataset.artworkLabel + ' ' + number + ' · ' + size[0] + ' × ' + size[1] + ' cm';
        var figure = document.createElement('figure'); figure.className = 'wb-gallery-item';
        figure.dataset.wbGalleryPhysicalWidth = size[0]; figure.dataset.wbGalleryPhysicalHeight = size[1]; figure.dataset.demoArtwork = number;
        var trigger = document.createElement('button'); trigger.className = 'wb-gallery-trigger'; trigger.type = 'button'; trigger.setAttribute('aria-label', label);
        trigger.dataset.wbGalleryTarget = '#galleryPatternViewer'; trigger.dataset.wbGalleryCaption = label;
        var image = document.createElement('img'); image.className = 'wb-gallery-media'; image.width = size[0] * 10; image.height = size[1] * 10; image.alt = label;
        image.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + image.width + '" height="' + image.height + '"><rect width="100%" height="100%" fill="' + ['#526b61', '#bd7358', '#263e3e'][number % 3] + '"/><circle cx="55%" cy="35%" r="20%" fill="#e9dbc6"/></svg>');
        trigger.append(image); figure.append(trigger); grid.append(figure);
        sync(); select.value = String(number);
      }
      function sync() {
        var previous = select.value; select.replaceChildren();
        Array.from(grid.children).forEach(function (figure) {
          var option = document.createElement('option'); option.value = figure.dataset.demoArtwork; option.textContent = figure.querySelector('img').alt; select.append(option);
        });
        if (Array.from(select.options).some(function (option) { return option.value === previous; })) select.value = previous;
        remove.disabled = !grid.children.length; select.disabled = !grid.children.length;
        count.textContent = grid.children.length + ' ' + demo.dataset.artworkCountLabel;
      }
      add.addEventListener('click', append);
      remove.addEventListener('click', function () {
        var item = Array.from(grid.children).find(function (figure) { return figure.dataset.demoArtwork === select.value; });
        if (item) item.remove(); sync(); select.focus();
      });
      for (var index = 0; index < 10; index++) append();
      select.selectedIndex = 0;
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, { once: true });
  else initialize();
})();
