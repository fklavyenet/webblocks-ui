/* Dependency-free source/dist, legacy compatibility and accessibility regressions.
   CSSOM equivalents exercise pseudo states without changing the operator's OS. */
(async function () {
  'use strict';
  const results = { checks: 0, failures: [], minimumTextContrast: Infinity, minimumIconContrast: Infinity };
  const check = (name, pass) => { results.checks++; if (!pass) results.failures.push(name); };
  const tones = ['primary', 'neutral', 'success', 'warning', 'danger', 'info'];
  const appearances = ['solid', 'outline', 'soft', 'ghost'];
  const alerts = { info: 'info', success: 'check', warning: 'triangle-alert', danger: 'octagon-alert' };
  const states = ['', 'test-hover', 'test-hover test-active', 'test-focus'];
  async function read(path) { const response = await fetch(path, { cache: 'no-store' }); if (!response.ok) throw Error(path); return response.text(); }
  function markup() {
    let html = '<main class="wb-p-3"><section class="wb-card wb-card-body" id="new">';
    for (const tone of tones) for (const appearance of appearances) {
      for (const state of states) html += `<button type="button" class="wb-btn wb-btn--${appearance} wb-btn--${tone} ${state}" data-new data-tone="${tone}" data-appearance="${appearance}"><i class="wb-icon wb-icon-check" aria-hidden="true"></i><span>Action</span></button>`;
      for (const attribute of ['disabled', 'aria-disabled="true"', 'aria-busy="true"']) html += `<button type="button" class="wb-btn wb-btn--${appearance} wb-btn--${tone} ${attribute.includes('busy') ? 'is-busy' : ''}" ${attribute} data-disabled>Action</button>`;
    }
    for (const tone of ['warning', 'info']) html += `<button class="wb-btn wb-btn-${tone}" data-alias="${tone}">Action</button>`;
    for (const [tone, icon] of Object.entries(alerts)) for (const hasIcon of [false, true]) for (const title of [false, true]) for (const close of [false, true]) {
      html += `<div class="wb-alert wb-alert-${tone} wb-alert--soft wb-alert--structured" data-alert>${hasIcon ? `<i class="wb-icon wb-icon-${icon} wb-alert-icon" aria-hidden="true"></i>` : ''}<div class="wb-alert-content">${title ? `<${close ? 'h3' : 'strong'} class="wb-alert-title">Review this operation</${close ? 'h3' : 'strong'}>` : ''}<p>A long contextual message wraps onto several lines on narrow screens. Files and settings remain available. <a href="#new">Read the details</a>.</p></div>${close ? '<button type="button" class="wb-alert-close" data-wb-dismiss="alert" aria-label="Dismiss"><i class="wb-icon wb-icon-x" aria-hidden="true"></i></button>' : ''}</div>`;
    }
    html += '<div class="wb-alert wb-alert-info wb-alert--structured" data-layout-only><i class="wb-icon wb-icon-info wb-alert-icon" aria-hidden="true"></i><div class="wb-alert-content"><p>Layout without the new palette.</p></div></div><div class="wb-alert wb-alert-info wb-alert--soft" data-soft-only><p>Soft palette without the new layout.</p></div></section><section id="legacy">';
    for (const variant of ['primary', 'secondary', 'outline', 'ghost', 'success', 'danger']) {
      for (const state of [...states, 'wb-btn-sm', 'wb-btn-lg', 'wb-btn-icon', 'is-busy']) html += `<button class="wb-btn wb-btn-${variant} ${state}"><i class="wb-icon wb-icon-check" aria-hidden="true"></i><span>Legacy</span></button>`;
      html += `<button class="wb-btn wb-btn-${variant}" disabled>Disabled</button><a class="wb-btn wb-btn-${variant}" aria-disabled="true">Disabled link</a>`;
    }
    html += '<div class="wb-btn-group-join"><button class="wb-btn wb-btn-primary">First</button><button class="wb-btn wb-btn-primary">Last</button></div>';
    for (const tone of Object.keys(alerts)) html += `<div class="wb-alert wb-alert-${tone}">Plain message</div><div class="wb-alert wb-alert-${tone}"><strong class="wb-alert-title">Legacy title</strong><p>Legacy message</p></div><div class="wb-alert wb-alert-${tone} wb-alert-dismiss"><div><i class="wb-icon wb-icon-info wb-alert-icon" aria-hidden="true"></i><strong class="wb-alert-title">Legacy icon</strong><p>Legacy message</p></div><button class="wb-alert-close" aria-label="Dismiss">×</button></div>`;
    return html + '</section></main>';
  }
  async function prepare(bundle, css, js) {
    const frame = document.createElement('iframe'); frame.width = 800; frame.height = 600; frame.title = bundle;
    document.getElementById('fixtures').append(frame);
    const loaded = new Promise(resolve => { frame.onload = resolve; });
    frame.srcdoc = '<!doctype html><html lang="en" data-mode="light"><head></head><body></body></html>'; await loaded;
    const doc = frame.contentDocument, win = frame.contentWindow;
    const sheet = doc.createElement('style');
    sheet.textContent = css.replace(/:hover/g, ':is(:hover, .test-hover)').replace(/:active/g, ':is(:active, .test-active)').replace(/:focus-visible/g, ':is(:focus-visible, .test-focus)') + '\n* { transition: none !important; animation: none !important; }';
    doc.head.append(sheet); doc.body.innerHTML = markup();
    const media = [];
    function visit(rules) { for (const rule of rules) { if (rule.type === CSSRule.MEDIA_RULE && rule.conditionText.includes('prefers-color-scheme: dark')) media.push({ rule, original: rule.conditionText }); if (rule.cssRules) visit(rule.cssRules); } }
    visit(sheet.sheet.cssRules);
    if (js) { const script = doc.createElement('script'); script.textContent = js; doc.body.append(script); }
    return { bundle, frame, doc, win, media, style: node => win.getComputedStyle(node) };
  }
  function configure(surface, mode, system, accent = '', preset = 'modern', direction = 'ltr') {
    const root = surface.doc.documentElement; root.dataset.mode = mode; root.dataset.preset = preset; root.dir = direction;
    if (accent) root.dataset.accent = accent; else delete root.dataset.accent;
    surface.media.forEach(entry => { entry.rule.media.mediaText = entry.original.replace('(prefers-color-scheme: dark)', system === 'dark' ? 'all' : 'not all'); });
  }
  const pixel = document.createElement('canvas'); pixel.width = pixel.height = 1;
  const context = pixel.getContext('2d', { willReadFrequently: true });
  function rgba(color) { context.clearRect(0, 0, 1, 1); context.fillStyle = color; context.fillRect(0, 0, 1, 1); return [...context.getImageData(0, 0, 1, 1).data]; }
  function background(surface, el) { if (!el) return [255, 255, 255]; const color = rgba(surface.style(el).backgroundColor), alpha = color[3] / 255, behind = alpha < 1 ? background(surface, el.parentElement) : color; return color.slice(0, 3).map((value, i) => value * alpha + behind[i] * (1 - alpha)); }
  function luminance(channels) { const linear = channels.slice(0, 3).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return linear[0] * .2126 + linear[1] * .7152 + linear[2] * .0722; }
  function ratio(a, b) { a = luminance(a); b = luminance(b); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); }
  function colors(surface) {
    const { doc, style } = surface;
    const signature = [];
    doc.querySelectorAll('[data-new], [data-disabled][aria-busy], [data-alert] p, [data-alert] .wb-alert-title, [data-alert] a, [data-alert] > .wb-alert-icon').forEach(el => {
      const cs = style(el), value = ratio(rgba(cs.color), background(surface, el.matches('.wb-alert-icon') ? el.parentElement : el)), icon = el.matches('.wb-alert-icon');
      if (el.matches('[data-alert] p, [data-alert] .wb-alert-title, [data-alert] a')) check('soft alert body/title/link use neutral component ink', JSON.stringify(rgba(cs.color)) === JSON.stringify(rgba(cs.getPropertyValue('--wb-alert-ink'))));
      if (icon) results.minimumIconContrast = Math.min(results.minimumIconContrast, value); else results.minimumTextContrast = Math.min(results.minimumTextContrast, value);
      check(`${surface.bundle}/${doc.documentElement.dataset.mode}/${doc.documentElement.dataset.accent || 'default'}/${el.className} contrast ${value.toFixed(2)}`, value >= (icon ? 3 : 4.5));
      if (el.classList.contains('test-focus')) check('focus ring contrasts with adjacent surface', ratio(rgba(cs.outlineColor), background(surface, el.parentElement)) >= 3 && cs.outlineStyle === 'solid' && cs.outlineWidth === '2px');
      signature.push([cs.color, cs.backgroundColor, cs.borderColor, cs.outlineColor]);
    });
    for (const tone of ['warning', 'info']) {
      const a = style(doc.querySelector(`[data-alias="${tone}"]`)), b = style(doc.querySelector(`.wb-btn--solid.wb-btn--${tone}`));
      check(`${tone} shorthand matches solid family`, a.backgroundColor === b.backgroundColor && a.color === b.color);
    }
    doc.querySelectorAll('[data-disabled]').forEach(el => {
      const cs = style(el); check('disabled and busy pointer protection retained', cs.pointerEvents === 'none');
      if (el.hasAttribute('aria-busy')) {
        check('busy spinner retained', surface.win.getComputedStyle(el, '::before').content === '""');
        check('busy palette keeps full contrast', cs.opacity === '1');
      }
    });
    return JSON.stringify(signature);
  }
  const legacyProperties = ['display', 'color', 'backgroundColor', 'borderColor', 'borderWidth', 'borderRadius', 'fontSize', 'fontWeight', 'lineHeight', 'padding', 'margin', 'gap', 'width', 'height', 'alignItems', 'justifyContent', 'verticalAlign', 'opacity', 'pointerEvents', 'outline', 'outlineOffset', 'transform', 'textDecorationLine'];
  function signature(surface, selector) { return [...surface.doc.querySelectorAll(selector)].map(el => legacyProperties.map(key => surface.style(el)[key]).join('|')).join('\n'); }
  function geometry(surface) {
    const { doc, style } = surface;
    for (const el of doc.querySelectorAll('[data-alert]')) {
      const content = el.querySelector('.wb-alert-content'), first = content.firstElementChild, icon = el.querySelector(':scope > .wb-alert-icon'), close = el.querySelector(':scope > .wb-alert-close');
      const box = content.getBoundingClientRect(), parent = el.getBoundingClientRect();
      check('alert content stays inside border', box.left >= parent.left && box.right <= parent.right + .05);
      check('content starts at first line without inherited sibling margin', style(content).marginTop === '0px');
      if (icon) {
        const ib = icon.getBoundingClientRect(), fb = first.getBoundingClientRect(), expected = fb.top + parseFloat(style(first).lineHeight) / 2;
        check(`icon centered on first ${first.tagName} line (${doc.dir})`, Math.abs(ib.top + ib.height / 2 - expected) < .1);
        check('real UI mask and 18px icon', style(icon).maskImage !== 'none' && ib.width === 18 && ib.height === 18);
        check('12px logical icon gap', Math.abs((doc.dir === 'rtl' ? ib.left - box.right : box.left - ib.right) - 12) < .1);
      } else {
        const inset = parseFloat(style(el)[doc.dir === 'rtl' ? 'paddingRight' : 'paddingLeft']) + 1;
        check('no empty icon column', Math.abs((doc.dir === 'rtl' ? parent.right - box.right : box.left - parent.left) - inset) < .1);
      }
      if (close) { const cb = close.getBoundingClientRect(); check('close control occupies inline end', doc.dir === 'rtl' ? cb.right < box.left : cb.left > box.right); }
    }
    check('no narrow-screen horizontal overflow', doc.documentElement.scrollWidth <= surface.frame.width);
  }
  try {
    const build = await read('../build.sh'), block = build.match(/cat \\\n([\s\S]*?)> "\$CSS_STAGE"/);
    if (!block) throw Error('Missing build order');
    const paths = [...block[1].matchAll(/"\$ROOT\/(src\/css\/[^"\n]+\.css)"/g)].map(match => '../' + match[1]);
    const sheets = await Promise.all(paths.map(read)), source = sheets.join('\n');
    const oldButtons = await read('fixtures/feedback-legacy-button.css'), oldAlerts = await read('fixtures/feedback-legacy-alert.css');
    const legacy = sheets.map((css, i) => paths[i].endsWith('/button.css') ? oldButtons : paths[i].endsWith('/alert.css') ? oldAlerts : css).join('\n');
    const dist = await read('../dist/webblocks-ui.css');
    const jsPaths = ['utils/storage', 'utils/dom', 'utils/overlay', 'modal', 'drawer', 'clipboard', 'password-generator', 'action-feedback', 'busy-submit', 'dismiss'];
    const js = (await Promise.all(jsPaths.map(path => read('../src/js/' + path + '.js')))).join('\n');
    const surfaces = await Promise.all([prepare('source', source, js), prepare('dist', dist, await read('../dist/webblocks-ui.js')), prepare('legacy baseline 2.48.2', legacy)]);
    const accents = ['', 'ocean', 'forest', 'sunset', 'royal', 'mint', 'amber', 'rose', 'slate-fire'];
    for (const mode of ['light', 'dark', 'auto']) for (const system of ['light', 'dark']) for (const accent of accents) for (const preset of ['modern', 'minimal', 'editorial', 'playful', 'corporate']) {
      surfaces.forEach(s => configure(s, mode, system, accent, preset));
      check(`source/dist colors ${mode}/${system}/${accent}/${preset}`, colors(surfaces[0]) === colors(surfaces[1]));
      const old = signature(surfaces[2], '#legacy, #legacy *');
      for (const s of surfaces.slice(0, 2)) check(`${s.bundle} legacy computed styles ${mode}/${system}/${accent}/${preset}`, signature(s, '#legacy, #legacy *') === old);
      if (preset === 'corporate' && accent === 'slate-fire') {
        document.getElementById('summary').textContent = `Running: ${mode}/system-${system}, ${results.checks} checks.`;
        await new Promise(resolve => setTimeout(resolve, 0));
      }
    }
    for (const width of [320, 800]) for (const direction of ['ltr', 'rtl']) for (const mode of ['light', 'dark', 'auto']) {
      surfaces.forEach(s => { s.frame.width = width; configure(s, mode, 'dark', 'ocean', 'modern', direction); });
      for (const s of surfaces.slice(0, 2)) {
        geometry(s);
        check('source/dist legacy geometry in narrow RTL/LTR', signature(s, '#legacy, #legacy *') === signature(surfaces[2], '#legacy, #legacy *'));
        const samples = s.doc.querySelectorAll('[data-alert]:has(> .wb-alert-icon)'); samples.forEach(el => { el.style.fontSize = '20px'; }); geometry(s); samples.forEach(el => { el.style.fontSize = ''; });
      }
    }
    for (const s of surfaces.slice(0, 2)) {
      const { doc, win } = s;
      for (const tone of tones) for (const appearance of appearances) {
        const form = doc.createElement('form'); form.innerHTML = `<input name="title" value="Synthetic"><button type="submit" name="intent" value="save" class="wb-btn wb-btn--${appearance} wb-btn--${tone}"><i class="wb-icon wb-icon-check" aria-hidden="true"></i><span>Save</span></button>`; doc.body.append(form);
        const button = form.querySelector('button'), node = button.firstChild, classes = button.className, api = win.WBActionFeedback;
        const finish = api.begin(form, button, { label: 'Saving…', progress: false });
        check('family supports shared busy state', finish && button.classList.contains('is-busy') && api.isPending(form));
        check('repeat begin rejected', api.begin(form, button) === null);
        check('submit payload retained', new win.FormData(form, button).get('intent') === 'save');
        const event = new win.SubmitEvent('submit', { bubbles: true, cancelable: true, submitter: button }); form.dispatchEvent(event); check('repeat Enter/submit rejected', event.defaultPrevented);
        finish(); finish(); check('cleanup restores original nodes and family classes', button.firstChild === node && button.className === classes && !api.isPending(form)); form.remove();
      }
      const dismissible = doc.querySelector('[data-alert]:has(> .wb-alert-close)'); dismissible.querySelector('.wb-alert-close').click();
      check('structured alert uses existing dismissal runtime', dismissible.classList.contains('is-leaving'));
      await new Promise(resolve => setTimeout(resolve, 450)); check('dismissed alert removed', !dismissible.isConnected);
    }
  } catch (error) { check(error.stack || error.message, false); }
  results.passed = results.failures.length === 0;
  window.feedbackControlTestResults = results;
  document.getElementById('summary').textContent = `${results.passed ? 'PASS' : 'FAIL'}: ${results.checks} checks, ${results.failures.length} failures. Minimum text ${results.minimumTextContrast.toFixed(2)}:1; icon ${results.minimumIconContrast.toFixed(2)}:1.`;
  for (const message of [...new Set(results.failures)].slice(0, 150)) { const li = document.createElement('li'); li.textContent = message; document.getElementById('failures').append(li); }
})();
