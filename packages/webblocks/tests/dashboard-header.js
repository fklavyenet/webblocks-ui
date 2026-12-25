/* Dependency-free source/dist layout regression in an existing browser. */
(async () => {
  const failures = []; let count = 0;
  const check = (ok, name) => { count++; if (!ok) failures.push(name); };
  const near = (a, b) => Math.abs(a - b) < 1;
  const settle = async () => {
    const sidebar = frame.contentDocument?.querySelector('.wb-sidebar');
    sidebar?.getBoundingClientRect();
    await Promise.all((sidebar?.getAnimations() || []).map(animation => animation.finished.catch(() => {})));
    await new Promise(resolve => setTimeout(resolve, 50));
  };
  const frame = document.createElement('iframe'); frame.title = 'Persistent header layout'; frame.height = '540'; frame.style.border = '0'; frame.style.maxWidth = 'none'; document.getElementById('frames').append(frame);
  const resize = async width => {
    frame.style.width = width + 'px';
    // Let the browser deliver resize/matchMedia changes before activating a toggle.
    await new Promise(resolve => frame.contentWindow.requestAnimationFrame(() => frame.contentWindow.requestAnimationFrame(resolve)));
    // The existing controller debounces breakpoint reconciliation by 100ms.
    await new Promise(resolve => frame.contentWindow.setTimeout(resolve, 150));
    await settle();
  };
  const load = async (width, query) => {
    frame.style.width = width + 'px';
    const ready = new Promise(resolve => frame.onload = resolve);
    frame.src = 'dashboard-header-child.html?' + query; await ready;
    for (let i = 0; i < 50 && !frame.contentWindow.fixtureReady && !frame.contentWindow.fixtureError; i++) await settle();
    if (!frame.contentWindow.fixtureReady) throw new Error(frame.contentWindow.fixtureError || 'Fixture initialization timed out');
    await settle(); return frame.contentWindow;
  };
  try {
    for (const split of [false, true]) for (const source of [false, true]) for (const mode of ['light', 'dark']) for (const dir of ['ltr', 'rtl']) {
      const label = `${split ? 'brand-first' : 'existing-header'} ${source ? 'source' : 'dist'} ${mode} ${dir}`;
      const query = new URLSearchParams({mode, dir}); if (source) query.set('source', '1'); if (split) query.set('split', '1');
      let win = await load(1024, query + '&reset=1'); let doc = win.document;
      let sidebar = doc.getElementById('sidebar'); let toggle = doc.getElementById('toggle');
      const rect = el => el.getBoundingClientRect();
      const header = () => doc.querySelector('header');
      const brand = () => doc.getElementById('brand');
      const main = () => doc.querySelector('main');
      const mask = () => win.getComputedStyle(toggle.querySelector('i')).maskImage;
      check(doc.documentElement.dataset.mode === mode, label + ': requested color mode applied');
      const stableBrand = rect(brand()); const stableNavbar = split ? rect(doc.getElementById('navbar')) : null; const outline = mask(); const expandedWidth = rect(main()).width;
      check(near(rect(header()).width, win.innerWidth) && near(rect(header()).top, 0), label + ': header spans viewport');
      check(near(rect(sidebar).top, rect(header()).bottom) && near(rect(sidebar).bottom, win.innerHeight), label + ': desktop sidebar fits below dynamic header');
      check(near(rect(main()).top, rect(header()).bottom) && near(rect(main()).bottom, win.innerHeight), label + ': main fits remaining viewport');
      check(win.getComputedStyle(toggle).cursor === 'pointer' && win.getComputedStyle(toggle.querySelector('i')).cursor === 'pointer', label + ': actionable tooltip uses pointer');
      if (split) {
        const brandBox = rect(brand()); const navBox = rect(doc.getElementById('navbar'));
        check(near(brandBox.width, rect(sidebar).width), label + ': brand column matches sidebar width');
        check(dir === 'rtl' ? near(brandBox.right, win.innerWidth) && near(navBox.right, brandBox.left) : near(brandBox.left, 0) && near(navBox.left, brandBox.right), label + ': brand owns the logical first column, toggle stays in navbar');
        check(parseFloat(win.getComputedStyle(header()).borderBottomWidth) > 0, label + ': full-width header divider remains outside navigation');
        const shell = doc.querySelector('.wb-dashboard-shell');
        shell.style.setProperty('--wb-sidebar-w', '300px'); await settle();
        check(near(rect(brand()).width, 300) && near(rect(sidebar).width, 300), label + ': one shell width token aligns brand and sidebar');
        shell.style.removeProperty('--wb-sidebar-w'); await settle();
        const subrow = doc.getElementById('subrow');
        subrow.hidden = true; await settle();
        check(near(rect(brand()).y + rect(brand()).height / 2, rect(toggle).y + rect(toggle).height / 2), label + ': single-row navbar control is vertically centered with the brand');
        subrow.hidden = false; await settle();
      }
      toggle.click(); await settle();
      if (split) {
        const navBox = rect(doc.getElementById('navbar'));
        check(near(navBox.x, stableNavbar.x) && near(navBox.y, stableNavbar.y) && near(navBox.width, stableNavbar.width) && near(rect(brand()).width, stableBrand.width), label + ': entire top bar geometry survives collapse');
        check(parseFloat(win.getComputedStyle(header()).borderBottomWidth) > 0 && doc.querySelector('.wb-sidebar-footer').getClientRects().length === 0, label + ': divider remains while menu footer hides');
      }
      check(near(rect(brand()).x, stableBrand.x) && near(rect(brand()).y, stableBrand.y) && rect(brand()).width > 0, label + ': brand stays visible in the same position');
      check(mask() === outline && !toggle.querySelector('[data-wb-sidebar-icon]') && toggle.querySelectorAll('i').length === 1, label + ': one static outline icon');
      check(near(rect(main()).width, win.innerWidth) && rect(main()).width > expandedWidth && sidebar.inert, label + ': hidden sidebar releases all space');
      check(toggle.getAttribute('aria-label') === 'Show sidebar' && toggle.dataset.wbTooltip === 'Show sidebar', label + ': action labels still track state');
      check(main().scrollHeight > main().clientHeight && doc.documentElement.scrollHeight <= win.innerHeight, label + ': content scrolls inside shell');
      win = await load(1024, query); doc = win.document; sidebar = doc.getElementById('sidebar'); toggle = doc.getElementById('toggle');
      check(!win.WBSidebar.isOpen(sidebar) && rect(brand()).width > 0, label + ': reload retains collapsed preference and identity');
      for (const width of [768, 640, 390, 320]) {
        await resize(width); toggle.click(); await settle();
        const backdrop = doc.querySelector('[data-wb-sidebar-backdrop]');
        check(win.WBSidebar.isOpen(sidebar) && near(rect(sidebar).top, rect(header()).bottom) && near(rect(backdrop).top, rect(header()).bottom), label + `: ${width}px overlay below header`);
        check(near(rect(sidebar).bottom, win.innerHeight) && near(rect(backdrop).bottom, win.innerHeight), label + `: ${width}px overlay fits remaining height`);
        check((dir === 'rtl' ? near(rect(sidebar).right, win.innerWidth) : near(rect(sidebar).left, 0)) && win.getComputedStyle(toggle).pointerEvents !== 'none', label + `: ${width}px logical drawer edge`);
        check(doc.documentElement.scrollWidth <= win.innerWidth && rect(brand()).width > 60 && rect(brand()).top >= 0, label + `: ${width}px visible identity and no overflow`);
        check(doc.elementFromPoint(rect(toggle).x + 10, rect(toggle).y + 10)?.closest('#toggle') === toggle, label + `: ${width}px toggle above backdrop`);
        const originalHeight = rect(header()).height;
        doc.getElementById('subrow').textContent = 'A second header row with a long workspace label that wraps naturally '.repeat(3); await settle();
        check(rect(header()).height > originalHeight && near(rect(sidebar).top, rect(header()).bottom) && near(rect(backdrop).top, rect(header()).bottom), label + `: ${width}px header growth needs no measurement`);
        doc.getElementById('subrow').textContent = 'Workspace overview';
        sidebar.querySelector('a').focus();
        toggle.dispatchEvent(new win.KeyboardEvent('keydown', {key: 'Escape', bubbles: true})); await settle();
        check(!win.WBSidebar.isOpen(sidebar) && doc.activeElement === toggle && mask() === outline, label + `: ${width}px Escape/focus/static icon`);
        check(dir === 'rtl' ? rect(sidebar).left >= win.innerWidth - 1 : rect(sidebar).right <= 1, label + `: ${width}px closed drawer is offscreen`);
      }
      brand().querySelector('span').textContent = 'Northstar Studio with a very long product identity'; await settle();
      check(doc.documentElement.scrollWidth <= win.innerWidth && rect(brand()).width > 60, label + ': long product name retains a visible identity without overflow');
      brand().querySelector('span').textContent = 'Northstar Studio';
      await resize(769);
      check(!win.WBSidebar.isOpen(sidebar) && win.getComputedStyle(sidebar).display === 'none' && rect(brand()).width > 0, label + ': desktop preference restored at 769px');
      toggle.click(); sidebar.querySelector('a').focus(); win.WBSidebar.close(sidebar);
      check(doc.activeElement === toggle, label + ': desktop collapse returns focus');
      win.localStorage.removeItem('wb-sidebar:tests.dashboard-header');
      if (!split) {
      win = await load(1024, query + '&legacy=1'); doc = win.document; sidebar = doc.getElementById('sidebar');
      check(near(rect(doc.querySelector('header')).width, win.innerWidth - rect(sidebar).width) && near(rect(sidebar).top, 0), label + ': legacy shell geometry unchanged');
      await resize(390); doc.getElementById('toggle').click(); await settle();
      check(near(rect(sidebar).top, 0) && near(rect(doc.querySelector('[data-wb-sidebar-backdrop]')).top, 0), label + ': legacy mobile overlay still covers viewport');
      win.WBSidebar.close(sidebar); win.localStorage.removeItem('wb-sidebar:tests.dashboard-header');
      }
      document.getElementById('result').textContent = `Checking: ${count} checks completed`;
    }
  } catch (error) { check(false, String(error)); }
  const result = document.getElementById('result'); result.dataset.checks = String(count); result.dataset.failures = String(failures.length);
  result.textContent = failures.length ? `FAIL: ${failures.length}/${count}` : `PASS: ${count} persistent header checks`;
  for (const failure of failures) { const li = document.createElement('li'); li.textContent = failure; document.getElementById('failures').append(li); }
})();
