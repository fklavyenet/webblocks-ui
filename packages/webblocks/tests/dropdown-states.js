/* Dependency-free CSS state/contrast regression. Never launches a browser. */
(async function () {
  'use strict';
  const checks = [];
  const check = (name, passed) => checks.push({ name, passed: Boolean(passed) });
  async function read(path) {
    const response = await fetch(path);
    if (!response.ok) throw new Error('Missing fixture asset: ' + path);
    return response.text();
  }
  function markup() {
    const button = (cls, extra = '') => `<button class="${cls}" data-wb-toggle="dropdown" ${extra}>Menu</button>`;
    return `<main class="wb-p-3">
      ${['wb-btn wb-btn-ghost', 'wb-btn wb-btn-secondary', 'wb-topbar-action', 'wb-topbar-user', 'wb-action-more-btn', 'wb-action-btn', 'wb-action-icon'].map(cls => `<div class="invokers">${button(cls)}${button(cls + ' test-hover')}${button(cls, 'aria-expanded="true"')}${button(cls + ' test-hover test-focus', 'aria-expanded="true"')}${button(cls + ' test-hover', 'disabled aria-expanded="true"')}${button(cls + ' test-hover', 'aria-disabled="true" aria-expanded="true"')}</div>`).join('')}
      <button class="wb-btn wb-btn-primary" data-wb-toggle="dropdown" aria-expanded="true" id="primary">Primary</button>
      <button class="wb-btn wb-btn-ghost" id="plain">Ordinary action</button>
      <div class="wb-dropdown-menu wb-dropdown-menu--cascade is-open" id="rows">
        <button class="wb-dropdown-item">Normal</button>
        <button class="wb-dropdown-item test-hover">Hover</button>
        <button class="wb-dropdown-item is-active">Selected</button>
        <button class="wb-dropdown-item is-active test-hover">Selected hover</button>
        <button class="wb-dropdown-item test-focus">Focus</button>
        <button class="wb-dropdown-item is-active test-focus">Selected focus</button>
        <button class="wb-dropdown-item is-active test-hover test-focus" disabled>Disabled</button>
        <a class="wb-dropdown-item is-active test-hover test-focus" aria-disabled="true">ARIA disabled</a>
        <button class="wb-dropdown-item is-active"><i class="wb-icon wb-icon-check" aria-hidden="true"></i>Authored check</button>
        <button class="wb-dropdown-item" data-wb-toggle="submenu" aria-expanded="true">Submenu</button>
        <button class="wb-dropdown-item wb-dropdown-item-danger test-hover">Delete</button>
      </div></main>`;
  }
  const pixel = document.createElement('canvas'); pixel.width = pixel.height = 1;
  const context = pixel.getContext('2d', { willReadFrequently: true });
  function rgba(color) {
    context.clearRect(0, 0, 1, 1); context.fillStyle = color; context.fillRect(0, 0, 1, 1);
    return [...context.getImageData(0, 0, 1, 1).data];
  }
  function luminance(channels) {
    const linear = channels.slice(0, 3).map(value => { value /= 255; return value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4; });
    return linear[0] * .2126 + linear[1] * .7152 + linear[2] * .0722;
  }
  function contrast(style) {
    const a = luminance(rgba(style.color)), b = luminance(rgba(style.backgroundColor));
    return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
  }
  async function prepare(bundle, css) {
    const frame = document.createElement('iframe'); frame.title = bundle;
    frame.style.cssText = 'position:absolute;left:-10000px;width:800px;height:900px;border:0';
    const loaded = new Promise(resolve => { frame.onload = resolve; });
    frame.srcdoc = '<!doctype html><html lang="en" data-mode="light"><head></head><body></body></html>';
    document.getElementById('fixtures').append(frame); await loaded;
    const doc = frame.contentDocument, win = frame.contentWindow;
    const sheet = doc.createElement('style');
    // Keep the original selectors and their specificity, adding testable
    // equivalents for states that synthetic pointer events cannot activate.
    sheet.textContent = css.replace(/:hover/g, ':is(:hover, .test-hover)').replace(/:focus-visible/g, ':is(:focus-visible, .test-focus)') + '\n* { transition: none !important; }';
    doc.head.append(sheet); doc.body.innerHTML = markup();
    const media = [];
    function visit(rules) {
      for (const rule of rules) {
        if (rule.type === CSSRule.MEDIA_RULE && rule.conditionText.includes('prefers-color-scheme: dark')) media.push({ rule, original: rule.conditionText });
        if (rule.cssRules) visit(rule.cssRules);
      }
    }
    visit(sheet.sheet.cssRules);
    return { bundle, frame, doc, win, media };
  }
  try {
    const build = await read('../build.sh');
    const block = build.match(/cat \\\n([\s\S]*?)> "\$CSS_STAGE"/);
    if (!block) throw new Error('Missing CSS build order');
    const paths = [...block[1].matchAll(/"\$ROOT\/(src\/css\/[^"\n]+\.css)"/g)].map(match => '../' + match[1]);
    const source = (await Promise.all(paths.map(read))).join('\n');
    const surfaces = await Promise.all([prepare('source', source), read('../dist/webblocks-ui.css').then(css => prepare('dist', css))]);
    for (const surface of surfaces) {
      const { doc, win } = surface;
      const style = node => win.getComputedStyle(node);
      for (const mode of ['light', 'dark', 'auto']) for (const system of ['light', 'dark']) for (const accent of ['', 'ocean', 'forest', 'sunset', 'royal', 'mint', 'amber', 'rose', 'slate-fire']) {
        doc.documentElement.dataset.mode = mode;
        if (accent) doc.documentElement.dataset.accent = accent; else delete doc.documentElement.dataset.accent;
        for (const entry of surface.media) entry.rule.media.mediaText = entry.original.replace('(prefers-color-scheme: dark)', system === 'dark' ? 'all' : 'not all');
        const name = `${surface.bundle}/${mode}/system-${system}/${accent || 'default'}`;
        for (const group of doc.querySelectorAll('.invokers')) {
          const [normal, hover, open, focus, disabled, ariaDisabled] = group.children;
          const kind = normal.className;
          check(`${name}/${kind}: hover differs from idle`, style(hover).backgroundColor !== style(normal).backgroundColor);
          check(`${name}/${kind}: open persists over hover/focus`, style(open).backgroundColor === style(focus).backgroundColor && style(open).backgroundColor !== style(hover).backgroundColor);
          check(`${name}/${kind}: open text is readable`, contrast(style(open)) >= 4.5);
          check(`${name}/${kind}: keyboard outline survives`, style(focus).outlineStyle !== 'none' && parseFloat(style(focus).outlineWidth) >= 2);
          check(`${name}/${kind}: disabled does not gain open fill`, style(disabled).backgroundColor === style(normal).backgroundColor && style(ariaDisabled).backgroundColor === style(normal).backgroundColor);
        }
        const rows = [...doc.querySelector('#rows').children];
        check(`${name}: normal and hover rows differ`, style(rows[0]).backgroundColor !== style(rows[1]).backgroundColor);
        check(`${name}: selected remains distinct from hover`, style(rows[2]).backgroundColor !== style(rows[1]).backgroundColor && style(rows[2]).backgroundColor !== style(rows[3]).backgroundColor);
        check(`${name}: focus does not erase selection`, style(rows[5]).backgroundColor === style(rows[2]).backgroundColor && style(rows[5]).outlineStyle !== 'none');
        check(`${name}: selected gets one marker`, win.getComputedStyle(rows[2], '::after').content === '""' && win.getComputedStyle(rows[8], '::after').content === 'none');
        check(`${name}: submenu keeps its arrow and open fill`, win.getComputedStyle(rows[9], '::after').content === '""' && style(rows[9]).backgroundColor === style(rows[2]).backgroundColor);
        check(`${name}: disabled rows have no interactive fill (${[rows[6], rows[7]].map(row => [style(row).backgroundColor, style(row).outlineStyle, style(row).opacity].join('/')).join('; ')})`, [rows[6], rows[7]].every(row => rgba(style(row).backgroundColor)[3] === 0 && style(row).outlineStyle === 'none' && Number(style(row).opacity) === .5));
        check(`${name}: danger hover keeps semantic color`, style(rows[10]).color !== style(rows[1]).color && style(rows[10]).backgroundColor !== style(rows[1]).backgroundColor);
        check(`${name}: all highlighted rows have readable text`, [rows[1], rows[2], rows[3], rows[4], rows[5], rows[9]].every(row => contrast(style(row)) >= 4.5));
        const primary = doc.getElementById('primary');
        const original = style(primary).backgroundColor; primary.setAttribute('aria-expanded', 'false');
        check(`${name}: filled buttons retain their variant`, style(primary).backgroundColor === original); primary.setAttribute('aria-expanded', 'true');
        check(`${name}: ordinary ghost action stays transparent`, rgba(style(doc.getElementById('plain')).backgroundColor)[3] === 0);
      }
      doc.documentElement.dataset.mode = 'light'; doc.documentElement.dataset.accent = 'ocean';
      for (const width of [320, 1024]) for (const dir of ['ltr', 'rtl']) {
        surface.frame.width = width; surface.frame.style.width = width + 'px'; doc.documentElement.dir = dir;
        const row = doc.querySelector('#rows').children[2];
        const before = row.getBoundingClientRect().width;
        row.classList.add('test-hover', 'test-focus');
        check(`${surface.bundle}/${width}/${dir}: states do not resize rows`, row.getBoundingClientRect().width === before);
        const mark = win.getComputedStyle(row, '::after');
        check(`${surface.bundle}/${width}/${dir}: marker aligns to logical end`, dir === 'ltr' ? parseFloat(mark.marginLeft) > parseFloat(mark.marginRight) : parseFloat(mark.marginRight) > parseFloat(mark.marginLeft));
        check(`${surface.bundle}/${width}/${dir}: menu fits viewport`, doc.querySelector('#rows').getBoundingClientRect().right <= width);
        row.classList.remove('test-hover', 'test-focus');
      }
      surface.frame.remove();
    }
    const failed = checks.filter(item => !item.passed);
    document.getElementById('summary').textContent = `${failed.length ? 'FAIL' : 'PASS'}: ${checks.length} checks; ${failed.length} failures.`;
    document.getElementById('failures').replaceChildren(...failed.map(item => { const li = document.createElement('li'); li.textContent = item.name; return li; }));
    window.dropdownStateResults = { checks: checks.length, failures: failed };
  } catch (error) { document.getElementById('summary').textContent = 'ERROR: ' + error.message; }
})();
