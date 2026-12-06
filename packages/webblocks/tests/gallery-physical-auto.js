(function () {
  'use strict';
  var fixtureSizes = [[70, 80], [7, 8], [65, 40], [32, 32], [58, 44], [46, 42], [14, 14], [90, 30], [30, 42], [12, 12]];
  var sequence = 0;
  var passed = 0;
  var failed = 0;
  var fixtures = document.getElementById('fixtures');

  function makeItem(size, captions) {
    var figure = document.createElement('figure');
    var button = document.createElement('button');
    var image = document.createElement('img');
    figure.className = 'wb-gallery-item';
    figure.dataset.wbGalleryPhysicalWidth = size[0];
    figure.dataset.wbGalleryPhysicalHeight = size[1];
    figure.dataset.fixtureId = ++sequence;
    button.className = 'wb-gallery-trigger'; button.type = 'button';
    button.dataset.wbGalleryTarget = '#artwork-viewer';
    image.className = 'wb-gallery-media';
    image.width = Math.round(size[0] * 10); image.height = Math.round(size[1] * 10);
    image.alt = 'Artwork ' + sequence + ' — ' + size[0] + ' × ' + size[1] + ' cm';
    button.setAttribute('aria-label', image.alt);
    image.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + image.width + '" height="' + image.height + '"><rect width="100%" height="100%" fill="' + ['#526b61', '#bd7358', '#263e3e'][sequence % 3] + '"/><circle cx="55%" cy="35%" r="20%" fill="#e9dbc6"/></svg>');
    button.append(image); figure.append(button);
    if (captions) {
      var caption = document.createElement('figcaption'); caption.className = 'wb-gallery-caption';
      caption.textContent = 'A caption with several words and a verylongunbrokentoken'; figure.append(caption);
    }
    return figure;
  }
  function makeGallery(captions) {
    var root = document.createElement('section'); root.className = 'wb-gallery wb-gallery--physical-auto'; root.style.width = '736px';
    var grid = document.createElement('div'); grid.className = 'wb-gallery-grid';
    fixtureSizes.forEach(function (size) { grid.append(makeItem(size, captions)); });
    root.append(grid); fixtures.append(root);
    return { root: root, grid: grid };
  }
  function flush() { return new Promise(function (resolve) { requestAnimationFrame(function () { requestAnimationFrame(function () { requestAnimationFrame(resolve); }); }); }); }
  function assert(value, message) { if (!value) throw new Error(message || 'Assertion failed'); }
  function near(a, b, message) { assert(Math.abs(a - b) < 0.3, (message || 'Geometry') + ': ' + a + ' vs ' + b); }
  function invariant(fixture) {
    var items = Array.from(fixture.grid.children).filter(function (item) { return !item.hidden && getComputedStyle(item).display !== 'none'; });
    var grid = fixture.grid.getBoundingClientRect();
    var scale = null;
    items.forEach(function (item, index) {
      var image = item.querySelector('img'); var media = image.getBoundingClientRect(); var rect = item.getBoundingClientRect();
      var w = Number(item.dataset.wbGalleryPhysicalWidth), h = Number(item.dataset.wbGalleryPhysicalHeight);
      if (scale === null) scale = media.width / w;
      near(media.width, w * scale, 'Common width scale'); near(media.height, h * scale, 'Common height scale');
      assert(getComputedStyle(image).objectFit === 'contain', 'Uncropped fit');
      assert(rect.left >= grid.left - 0.3 && rect.right <= grid.right + 0.3 && rect.top >= grid.top - 0.3 && rect.bottom <= grid.bottom + 0.3, 'Grid bounds');
      items.slice(index + 1).forEach(function (other) {
        var b = other.getBoundingClientRect();
        assert(!(Math.min(rect.right, b.right) > Math.max(rect.left, b.left) + 0.3 && Math.min(rect.bottom, b.bottom) > Math.max(rect.top, b.top) + 0.3), 'No overlapping items/captions');
      });
    });
  }
  async function test(name, run) {
    var result = document.createElement('li');
    try { await run(); passed++; result.textContent = 'PASS — ' + name; }
    catch (error) { failed++; result.textContent = 'FAIL — ' + name + ': ' + error.message; }
    document.getElementById('results').append(result);
  }
  window.addEventListener('load', async function () {
    var f = makeGallery(false);
    await test('Dynamically inserted gallery initializes without an update call', async function () {
      await flush(); assert(f.grid.dataset.wbGalleryLayoutReady === 'physical-auto'); invariant(f);
    });
    await test('70 × 80 and 7 × 8 share 10:1 lengths and 100:1 area', function () {
      var a = f.grid.children[0].querySelector('img').getBoundingClientRect(), b = f.grid.children[1].querySelector('img').getBoundingClientRect();
      near(a.width, b.width * 10); near(a.height, b.height * 10); near(a.width * a.height / (b.width * b.height), 100);
    });
    await test('DOM order remains unchanged by packing', function () {
      var before = Array.from(f.grid.children); WBGallery.update(f.root);
      assert(before.every(function (item, index) { return f.grid.children[index] === item; }));
    });
    await test('Adding a direct item automatically repacks', async function () { f.grid.append(makeItem([45, 70])); await flush(); invariant(f); assert(f.grid.children.length === 11); });
    await test('Removing an item restores its owned styles and repacks', async function () {
      var item = f.grid.lastElementChild; item.remove(); await flush();
      assert(!item.style.getPropertyValue('--wb-gallery-auto-width')); invariant(f);
    });
    await test('Changing physical metadata automatically repacks at one scale', async function () {
      f.grid.children[0].dataset.wbGalleryPhysicalWidth = 35; f.grid.children[0].dataset.wbGalleryPhysicalHeight = 40;
      await flush(); invariant(f);
    });
    await test('Missing measurements fall back without stale geometry', async function () {
      f.grid.children[0].removeAttribute('data-wb-gallery-physical-width'); await flush();
      assert(!f.grid.hasAttribute('data-wb-gallery-layout-ready')); assert(getComputedStyle(f.grid).display === 'grid');
      assert(!f.grid.style.getPropertyValue('--wb-gallery-auto-height'));
    });
    await test('Repairing measurements automatically resumes packing', async function () { f.grid.children[0].dataset.wbGalleryPhysicalWidth = 35; await flush(); invariant(f); assert(f.grid.dataset.wbGalleryLayoutReady === 'physical-auto'); });
    await test('Non-positive and non-finite measurements safely fall back', async function () {
      for (var value of ['0', '-1', 'Infinity', 'not-a-number', '1e308']) {
        f.grid.children[0].dataset.wbGalleryPhysicalWidth = value; await flush(); assert(!f.grid.hasAttribute('data-wb-gallery-layout-ready'), 'Invalid value: ' + value);
      }
      f.grid.children[0].dataset.wbGalleryPhysicalWidth = 35; await flush(); invariant(f);
    });
    await test('Hidden items neither pack nor invalidate the collection', async function () {
      var item = f.grid.children[1]; item.hidden = true; item.removeAttribute('data-wb-gallery-physical-width'); await flush(); invariant(f);
      assert(f.grid.dataset.wbGalleryLayoutReady === 'physical-auto'); item.dataset.wbGalleryPhysicalWidth = 7; item.hidden = false; await flush(); invariant(f);
    });
    for (var width of [320, 390, 900]) await test('ResizeObserver preserves physical scale at ' + width + ' px', async function () { f.root.style.width = width + 'px'; await flush(); invariant(f); });
    await test('RTL mirrors packing without changing dimensions or order', async function () { f.root.dir = 'rtl'; await flush(); invariant(f); f.root.dir = 'ltr'; });
    await test('Gap modifiers update geometry without an explicit update call', async function () { f.root.classList.add('wb-gallery--gap-none'); await flush(); invariant(f); f.root.classList.remove('wb-gallery--gap-none'); await flush(); invariant(f); });
    await test('Captions fit without overlapping other figures', async function () {
      var captions = makeGallery(true); await flush(); invariant(captions);
      captions.grid.children[0].querySelector('figcaption').textContent += ' More wrapping content changes the native figure height.';
      await flush(); invariant(captions); captions.root.remove(); await flush();
    });
    await test('Removing the modifier restores the original grid', async function () { f.root.classList.remove('wb-gallery--physical-auto'); await flush(); assert(getComputedStyle(f.grid).display === 'grid' && !f.grid.hasAttribute('data-wb-gallery-layout-ready')); });
    await test('Adding the modifier upgrades an existing gallery', async function () { f.root.classList.add('wb-gallery--physical-auto'); await flush(); invariant(f); });
    await test('Destroy restores authored variables and prevents automatic restart', async function () {
      WBGallery.destroy(f.root); f.grid.children[0].style.setProperty('--wb-gallery-auto-width', '123px'); WBGallery.update(f.root);
      WBGallery.destroy(f.root); await flush(); assert(f.grid.children[0].style.getPropertyValue('--wb-gallery-auto-width') === '123px');
      f.grid.append(makeItem([20, 30])); await flush(); assert(!f.grid.hasAttribute('data-wb-gallery-layout-ready'));
      f.grid.children[0].style.removeProperty('--wb-gallery-auto-width');
    });
    await test('Explicit update restarts a destroyed gallery', async function () { WBGallery.update(f.root); await flush(); invariant(f); });
    await test('Replacing the grid releases old geometry and observes the replacement', async function () {
      var old = f.grid; var grid = document.createElement('div'); grid.className = 'wb-gallery-grid'; grid.append(makeItem([30, 40]), makeItem([15, 20]));
      f.root.replaceChildren(grid); f.grid = grid; await flush(); invariant(f); assert(!old.style.getPropertyValue('--wb-gallery-auto-height'));
    });
    await test('Empty galleries collapse and accept new items automatically', async function () { f.grid.replaceChildren(); await flush(); near(f.grid.getBoundingClientRect().height, 0); f.grid.append(makeItem([40, 50])); await flush(); invariant(f); });
    await test('A hidden gallery initializes after becoming visible', async function () {
      var hidden = makeGallery(false); hidden.root.hidden = true; await flush(); hidden.root.hidden = false; await flush(); invariant(hidden); hidden.root.remove(); await flush();
    });
    await test('Measurement edits while hidden are applied at the original width on reveal', async function () {
      f.root.hidden = true; await flush();
      f.grid.children[0].dataset.wbGalleryPhysicalWidth = 20; f.grid.children[0].dataset.wbGalleryPhysicalHeight = 25; await flush();
      f.root.hidden = false; await flush(); invariant(f);
    });
    await test('Moving a figure between galleries transfers runtime style ownership safely', async function () {
      var other = makeGallery(false); await flush();
      var moved = other.grid.children[0]; f.grid.append(moved); await flush(); invariant(f); invariant(other);
      other.root.remove(); await flush(); invariant(f); assert(moved.style.getPropertyValue('--wb-gallery-auto-width'));
    });
    await test('Dark mode retains common-scale frame geometry', async function () {
      document.documentElement.dataset.mode = 'dark'; await flush(); invariant(f);
      document.documentElement.dataset.mode = 'light';
    });
    await test('Detached roots release observers/styles and reinitialize on reinsertion', async function () {
      f.root.remove(); await flush(); assert(!f.grid.style.getPropertyValue('--wb-gallery-auto-height')); fixtures.append(f.root); await flush(); invariant(f);
    });
    await test('Shared modal viewer still opens and closes', async function () {
      WBGallery.open(f.grid.querySelector('.wb-gallery-trigger')); await flush(); assert(document.getElementById('artwork-viewer').open);
      WBModal.close(); await flush(); assert(!document.getElementById('artwork-viewer').open);
    });
    WBGallery.destroy(f.root); f.root.remove();
    var live = document.getElementById('live-gallery'), liveGrid = live.querySelector('.wb-gallery-grid'), select = document.getElementById('selected-artwork');
    fixtureSizes.forEach(function (size) { liveGrid.append(makeItem(size)); });
    function syncLive() {
      var previous = select.value; select.replaceChildren();
      Array.from(liveGrid.children).forEach(function (item) { var option = document.createElement('option'); option.value = item.dataset.fixtureId; option.textContent = item.querySelector('img').alt; select.append(option); });
      if (Array.from(select.options).some(function (option) { return option.value === previous; })) select.value = previous;
      document.getElementById('remove-artwork').disabled = !liveGrid.children.length;
      document.getElementById('live-count').textContent = liveGrid.children.length + ' artworks';
    }
    document.getElementById('add-artwork').addEventListener('click', function () { var item = makeItem([45, 60]); liveGrid.append(item); syncLive(); select.value = item.dataset.fixtureId; });
    document.getElementById('remove-artwork').addEventListener('click', function () { var item = Array.from(liveGrid.children).find(function (node) { return node.dataset.fixtureId === select.value; }); if (item) item.remove(); syncLive(); });
    syncLive();
    var summary = document.getElementById('summary'); summary.textContent = passed + ' / ' + (passed + failed) + ' checks passed.';
    summary.dataset.complete = 'true'; summary.dataset.failed = failed;
  });
})();
