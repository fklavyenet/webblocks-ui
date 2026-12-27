/* Dependency-free source/dist browser acceptance. Never launches a browser. */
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
  const image = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="40"><circle cx="40" cy="20" r="16" fill="#1672a5"/></svg>');
  const choice = (type, id, label, attrs = '') => `<div class="wb-radio-card wb-radio-card--control"><input id="${id}" type="${type}" name="choice" value="${id}" aria-labelledby="text-${id}" ${attrs}><div class="wb-radio-card-body"><label class="wb-radio-card-label" for="${id}"><span class="wb-sr-only">Choose this answer</span></label><div id="text-${id}">${label}</div><button type="button" class="wb-btn wb-radio-card-interactive">Enlarge image</button></div></div>`;
  try {
    for (const bundle of ['source', 'dist']) for (const mode of ['light', 'dark']) for (const dir of ['ltr', 'rtl']) for (const width of [320, 800]) for (const type of ['radio', 'checkbox']) {
      const name = `${bundle}/${mode}/${dir}/${width}/${type}`;
      const frame = document.createElement('iframe');
      frame.title = name;
      frame.style.cssText = `position:absolute;left:-10000px;width:${width}px;height:900px;border:0`;
      const base = new URL('../', location.href).href;
      const loaded = new Promise(resolve => { frame.onload = resolve; });
      const source = bundle === 'source' ? `<link rel="stylesheet" href="${base}src/css/primitives/radio-card.css">` : '';
      frame.srcdoc = `<!doctype html><html data-mode="${mode}" dir="${dir}"><head><link rel="stylesheet" href="${base}dist/webblocks-ui.css">${source}</head><body><form><fieldset class="wb-fieldset"><legend>Answers</legend><div class="wb-fieldset-body"><div class="wb-radio-group wb-radio-group--stack">${choice(type, 'first', '<p>First answer</p>', 'checked')}${choice(type, 'second', '<p>A longer answer stays readable when it wraps onto another line.</p>')}${choice(type, 'image', `<img src="${image}" alt="A blue circle">`)}${choice(type, 'disabled', '<p>Read-only image preview</p>', 'disabled')}</div></div></fieldset></form><fieldset disabled><legend>Disabled group</legend>${choice(type, 'group-disabled', 'Disabled by fieldset')}</fieldset><label class="wb-radio-card"><input type="radio" name="legacy" checked><span class="wb-radio-card-body">Legacy filled card</span></label><label class="wb-radio-card wb-radio-card--outline"><input type="radio" name="outline" checked><span class="wb-radio-card-body">Legacy outline card</span></label><label class="wb-radio-card wb-radio-card--control" id="simple"><input type="radio" name="simple"><span class="wb-radio-card-body">Short answer</span></label></body></html>`;
      fixtures.append(frame);
      await loaded;
      const doc = frame.contentDocument;
      const win = frame.contentWindow;
      const inputs = [...doc.querySelectorAll('form input[name="choice"]')];
      const bodies = inputs.map(input => input.nextElementSibling);
      const style = node => win.getComputedStyle(node);
      check(`${name} real controls visible and sized`, inputs.every(input => Number(style(input).opacity) > 0 && input.getBoundingClientRect().width >= 16 && input.getBoundingClientRect().height >= 16 && style(input).pointerEvents === 'auto'));
      check(`${name} control stays inside card`, inputs.every((input, i) => { const a = input.getBoundingClientRect(), b = bodies[i].getBoundingClientRect(); return a.left >= b.left && a.right <= b.right && a.top >= b.top && a.bottom <= b.bottom; }));
      const a = inputs[0].getBoundingClientRect(), b = bodies[0].getBoundingClientRect();
      check(`${name} control follows logical direction`, dir === 'ltr' ? a.left < b.left + b.width / 2 : a.right > b.left + b.width / 2);
      check(`${name} checked border and fill are distinct`, style(bodies[0]).borderColor !== style(bodies[1]).borderColor && style(bodies[0]).backgroundColor !== style(bodies[1]).backgroundColor);
      check(`${name} text stays inside card`, bodies.every(body => body.scrollWidth <= body.clientWidth + 1));
      check(`${name} label contains no rich blocks or buttons`, [...doc.querySelectorAll('.wb-radio-card-label')].every(label => !label.querySelector('div,p,figure,button,img')));
      inputs[1].parentElement.querySelector('label').click();
      check(`${name} card label selects native input`, inputs[1].checked && (type === 'checkbox' ? inputs[0].checked : !inputs[0].checked));
      style(bodies[1]).borderColor;
      await Promise.all(bodies.slice(0, 2).flatMap(body => body.getAnimations().map(animation => animation.finished)));
      check(`${name} checked styling follows input without a save`, type === 'checkbox' ? style(bodies[1]).borderColor === style(bodies[0]).borderColor : style(bodies[1]).borderColor !== style(bodies[0]).borderColor);
      const old = inputs.map(input => input.checked).join(',');
      let zooms = 0;
      const zoom = bodies[2].querySelector('button');
      zoom.addEventListener('click', () => { zooms += 1; });
      zoom.click();
      check(`${name} media action does not select`, zooms === 1 && inputs.map(input => input.checked).join(',') === old);
      inputs[3].parentElement.querySelector('label').click();
      check(`${name} disabled label cannot select`, !inputs[3].checked);
      let previewZooms = 0;
      const previewZoom = bodies[3].querySelector('button');
      previewZoom.addEventListener('click', () => { previewZooms += 1; });
      previewZoom.click();
      check(`${name} preview media remains usable`, previewZooms === 1 && style(bodies[3]).pointerEvents === 'auto');
      doc.querySelector('#group-disabled').click();
      check(`${name} fieldset disabled is native`, doc.querySelector('#group-disabled').matches(':disabled') && !doc.querySelector('#group-disabled').checked);
      const payload = new win.FormData(doc.querySelector('form')).getAll('choice');
      check(`${name} successful controls preserve values`, payload.includes('second') && !payload.includes('disabled') && payload.length === (type === 'radio' ? 1 : 2));
      check(`${name} legacy inputs stay hidden`, ['legacy', 'outline'].every(group => Number(style(doc.querySelector(`input[name="${group}"]`)).opacity) === 0));
      check(`${name} short text stays compact`, doc.querySelector('#simple').getBoundingClientRect().height <= 64);
      doc.querySelector('#simple').click();
      check(`${name} simple outer label remains supported`, doc.querySelector('input[name="simple"]').checked);
      check(`${name} image alt and aspect are retained`, doc.querySelector('#text-image img').getAttribute('alt') === 'A blue circle' && doc.querySelector('#text-image img').getAttribute('src') === image);
      frame.remove();
    }
    result.textContent = `${count} checks, ${failures.length} failures`;
    result.dataset.failures = String(failures.length);
  } catch (error) {
    result.textContent = `Fixture failed: ${error.message}`;
    result.dataset.failures = '1';
  }
})();
