/* Local fixture; no browser launch or external requests. */
(async () => {
  const query = new URLSearchParams(location.search);
  document.documentElement.dataset.mode = query.get('mode') || 'light';
  document.documentElement.dir = query.get('dir') || 'ltr';
  const sourceCss = ["src/css/icons/webblocks-icons.css", "src/css/foundation/tokens.css", "src/css/foundation/dark.css", "src/css/foundation/presets.css", "src/css/foundation/accents.css", "src/css/foundation/radius.css", "src/css/foundation/density.css", "src/css/foundation/shadow.css", "src/css/foundation/font.css", "src/css/foundation/border.css", "src/css/foundation/reset.css", "src/css/foundation/elements.css", "src/css/utilities/helpers.css", "src/css/layout/container.css", "src/css/layout/grid.css", "src/css/layout/navbar.css", "src/css/layout/sidebar.css", "src/css/primitives/button.css", "src/css/primitives/badge.css", "src/css/primitives/card.css", "src/css/primitives/background-media.css", "src/css/primitives/alert.css", "src/css/primitives/callout.css", "src/css/primitives/section-heading.css", "src/css/primitives/form.css", "src/css/primitives/table.css", "src/css/primitives/chart.css", "src/css/primitives/meter.css", "src/css/primitives/media.css", "src/css/primitives/overlay.css", "src/css/primitives/modal.css", "src/css/primitives/dropdown.css", "src/css/primitives/tabs.css", "src/css/primitives/accordion.css", "src/css/primitives/pagination.css", "src/css/primitives/avatar.css", "src/css/primitives/toast.css", "src/css/primitives/skeleton.css", "src/css/primitives/empty.css", "src/css/primitives/nav-group.css", "src/css/primitives/filter-bar.css", "src/css/primitives/action-menu.css", "src/css/primitives/loading.css", "src/css/primitives/action-feedback.css", "src/css/primitives/popover.css", "src/css/primitives/drawer.css", "src/css/primitives/command-palette.css", "src/css/primitives/divider.css", "src/css/primitives/list-group.css", "src/css/primitives/link-list.css", "src/css/primitives/rich-text.css", "src/css/primitives/marker-list.css", "src/css/primitives/inline-list.css", "src/css/primitives/promo.css", "src/css/primitives/tooltip.css", "src/css/primitives/toolbar.css", "src/css/primitives/radio-card.css", "src/css/primitives/rating.css", "src/css/primitives/collapse.css", "src/css/patterns/page-intro.css", "src/css/patterns/breadcrumb.css", "src/css/patterns/auth-shell.css", "src/css/patterns/dashboard-shell.css", "src/css/patterns/settings-shell.css", "src/css/patterns/section-nav.css", "src/css/patterns/topbar-menus.css", "src/css/patterns/gallery.css", "src/css/patterns/slider.css", "src/css/patterns/cookie-consent.css", "src/css/patterns/content-shell.css", "src/css/patterns/marketing.css", "src/css/icons/icons.css"];
  const paths = query.has('source') ? sourceCss.map(path => '../' + path) : ['../dist/webblocks-ui.css'];
  paths.push(query.has('source') ? '../src/css/icons/webblocks-icons.css' : '../dist/webblocks-icons.css');
  const styles = Promise.all(paths.map(href => new Promise((resolve, reject) => {
    const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href;
    link.onload = resolve; link.onerror = reject; document.head.append(link);
  })));
  const load = src => new Promise((resolve, reject) => {
    const script = document.createElement('script'); script.src = src;
    script.onload = resolve; script.onerror = reject; document.head.append(script);
  });
  document.addEventListener('DOMContentLoaded', async () => {
    try {
      await styles;
      if (query.has('reset')) localStorage.removeItem('wb-sidebar:tests.dashboard-header');
      if (query.has('split')) {
        const header = document.querySelector('header');
        const brand = document.getElementById('brand');
        const navbar = document.createElement('div');
        navbar.className = 'wb-navbar wb-navbar-stacked wb-dashboard-header-navbar';
        navbar.id = 'navbar';
        brand.classList.add('wb-dashboard-header-brand');
        header.className = 'wb-dashboard-header wb-dashboard-header--split';
        header.prepend(brand);
        Array.from(header.childNodes).filter(node => node !== brand).forEach(node => navbar.append(node));
        header.append(navbar);
      }
      if (query.has('legacy')) {
        document.querySelector('.wb-dashboard-shell').classList.remove('wb-dashboard-shell--header');
        document.querySelector('.wb-dashboard-body').prepend(document.querySelector('header'));
      }
      document.getElementById('long-content').textContent = 'Content that scrolls independently. '.repeat(700);
      if (query.has('source')) {
        for (const path of ['utils/dom.js', 'utils/overlay.js', 'sidebar.js', 'tooltip.js']) await load('../src/js/' + path);
      } else await load('../dist/webblocks-ui.js');
      document.documentElement.dataset.mode = query.get('mode') || 'light';
      window.fixtureReady = true;
    } catch (error) { window.fixtureError = String(error); }
  });
})();
