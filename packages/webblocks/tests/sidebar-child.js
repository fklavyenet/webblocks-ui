/* Local browser fixture. No browser process or remote requests. */
(() => {
  const query = new URLSearchParams(location.search);
  document.documentElement.dataset.mode = query.get('mode') || 'light';
  document.documentElement.dir = query.get('dir') || 'ltr';
  function load(path) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = path;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }
  document.addEventListener('DOMContentLoaded', async () => {
    const sidebar = document.querySelector('.wb-sidebar');
    if (query.has('legacy')) sidebar.removeAttribute('data-wb-sidebar-desktop');
    const key = query.get('key');
    if (key) {
      sidebar.dataset.wbSidebarStorage = key;
      if (query.has('reset')) localStorage.removeItem('wb-sidebar:' + key);
    }
    if (query.has('blocked')) Object.defineProperty(window, 'localStorage', {get() { throw new Error('Storage unavailable'); }});
    if (query.has('source')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = '../src/css/layout/sidebar.css';
      document.head.append(link);
      await load('../src/js/utils/dom.js');
      await load('../src/js/utils/overlay.js');
      await load('../src/js/sidebar.js');
      await load('../src/js/tooltip.js');
    } else await load('../dist/webblocks-ui.js');
    window.fixtureReady = true;
  });
})();
