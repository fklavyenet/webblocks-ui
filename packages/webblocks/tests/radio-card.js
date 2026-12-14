/* Local source/dist browser fixture. No production runtime or browser launcher. */
(async () => {
  'use strict';
  const result = document.getElementById('result');
  const checks = document.getElementById('checks');
  const fixtures = document.getElementById('fixtures');
  let count = 0;
  const failures = [];
  function check(name, valid) {
    count += 1;
    const item = document.createElement('li');
    item.textContent = `${valid ? 'PASS' : 'FAIL'}: ${name}`;
    checks.append(item);
    if (!valid) failures.push(name);
  }
  const longHost = `mail.${'very-long-domain-label.'.repeat(6)}example.com`;
  const choice = (value, title, checked = '', disabled = '') => `<label class="wb-radio-card wb-radio-card--outline"><input type="radio" name="mode" value="${value}" ${checked} ${disabled}><span class="wb-radio-card-body"><span class="wb-radio-card-title">${title}</span><i class="wb-icon wb-icon-check wb-radio-card-indicator" aria-hidden="true"></i><span class="wb-radio-card-value wb-mono">${longHost}</span><span class="wb-text-sm wb-text-muted">${value === 'custom' ? 'A longer explanation must wrap without changing the peer card height.' : 'Shared server address.'}</span></span></label>`;
  try {
    for (const bundle of ['source', 'dist']) for (const mode of ['light', 'dark']) for (const dir of ['ltr', 'rtl']) for (const width of [320, 800]) {
      const name = `${bundle}/${mode}/${dir}/${width}`;
      const frame = document.createElement('iframe');
      frame.title = name;
      frame.style.cssText = `position:absolute;left:-10000px;width:${width}px;height:800px;border:0`;
      const base = new URL('../', location.href).href;
      const source = bundle === 'source' ? `<link rel="stylesheet" href="${base}src/css/primitives/radio-card.css">` : '';
      const loaded = new Promise(resolve => { frame.onload = resolve; });
      frame.srcdoc = `<!doctype html><html data-mode="${mode}" dir="${dir}"><head><link rel="stylesheet" href="${base}dist/webblocks-ui.css"><link rel="stylesheet" href="${base}dist/webblocks-icons.css">${source}</head><body><form><fieldset class="wb-fieldset"><legend>Connection</legend><div class="wb-fieldset-body"><div class="wb-radio-group wb-radio-group--grid">${choice('shared', 'Shared mail address', 'checked')}${choice('custom', 'Site-specific mail address')}${choice('disabled', 'Unavailable option', '', 'disabled')}</div></div></fieldset></form><label class="wb-radio-card"><input type="radio" name="legacy" checked><span class="wb-radio-card-body">Legacy filled choice</span></label></body></html>`;
      fixtures.append(frame);
      await loaded;
      const doc = frame.contentDocument;
      const win = frame.contentWindow;
      const inputs = [...doc.querySelectorAll('input[name="mode"]')];
      const bodies = [...doc.querySelectorAll('.wb-radio-card--outline .wb-radio-card-body')];
      const style = node => win.getComputedStyle(node);
      const indicator = index => bodies[index].querySelector('.wb-radio-card-indicator');
      check(`${name} checked border is distinct`, style(bodies[0]).borderColor !== style(bodies[1]).borderColor);
      check(`${name} checked surface is neutral`, style(bodies[0]).backgroundColor === style(bodies[1]).backgroundColor);
      check(`${name} checked text is neutral`, style(bodies[0]).color === style(bodies[1]).color);
      check(`${name} check uses accent color`, style(indicator(0)).color === style(bodies[0]).borderTopColor);
      const sameRow = Math.abs(bodies[0].getBoundingClientRect().top - bodies[1].getBoundingClientRect().top) < 1;
      check(`${name} peer heights align in each row`, !sameRow || Math.abs(bodies[0].getBoundingClientRect().height - bodies[1].getBoundingClientRect().height) < 1);
      check(`${name} only checked indicator is visible`, style(indicator(0)).visibility === 'visible' && style(indicator(1)).visibility === 'hidden');
      check(`${name} equal peer widths`, Math.abs(bodies[0].getBoundingClientRect().width - bodies[1].getBoundingClientRect().width) < 1);
      check(`${name} long values stay inside the card`, bodies.every(body => body.scrollWidth <= body.clientWidth + 1));
      const rect = bodies[0].getBoundingClientRect();
      const tick = indicator(0).getBoundingClientRect();
      check(`${name} check follows logical direction`, dir === 'ltr' ? tick.left > rect.left + rect.width / 2 : tick.right < rect.left + rect.width / 2);
      check(`${name} disabled state is retained`, inputs[2].disabled && Number(style(bodies[2]).opacity) <= 0.5);
      inputs[1].click();
      check(`${name} native selection switches marker`, !inputs[0].checked && inputs[1].checked && style(indicator(1)).visibility === 'visible' && style(indicator(0)).visibility === 'hidden');
      inputs[2].click();
      check(`${name} disabled option cannot replace selection`, inputs[1].checked && !inputs[2].checked);
      check(`${name} native payload is unchanged`, new win.FormData(doc.querySelector('form')).get('mode') === 'custom');
      const legacy = doc.querySelector('input[name="legacy"]').nextElementSibling;
      check(`${name} legacy fill is preserved`, style(legacy).backgroundColor !== style(bodies[0]).backgroundColor);
      frame.remove();
    }
    result.textContent = `${count} checks, ${failures.length} failures`;
    result.dataset.failures = String(failures.length);
  } catch (error) {
    result.textContent = `Fixture failed: ${error.message}`;
    result.dataset.failures = '1';
  }
})();
