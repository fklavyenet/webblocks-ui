/* Browser-only regression fixture. No browser launcher or new dependency. */
(() => {
  'use strict';
  const failures = [];
  let count = 0;
  const fixtures = document.getElementById('fixtures');
  const checks = document.getElementById('checks');
  const check = (name, condition) => {
    count += 1;
    const item = document.createElement('li');
    item.textContent = `${condition ? 'PASS' : 'FAIL'}: ${name}`;
    checks.append(item);
    if (!condition) failures.push(name);
  };
  for (const legacy of [false, true]) {
    for (const direction of ['ltr', 'rtl']) {
      const wrapper = document.createElement('section');
      wrapper.dir = direction === 'ltr' ? 'rtl' : 'ltr';
      const root = document.createElement('div');
      root.className = 'wb-tabs';
      root.dataset.wbTabsField = '[data-active]';
      root.dir = wrapper.dir;
      const row = legacy ? 'wb-tab-list' : 'wb-tabs-nav';
      const button = legacy ? 'wb-tab-item' : 'wb-tabs-btn';
      const panel = legacy ? 'wb-tab-panel' : 'wb-tabs-panel';
      const prefix = `${legacy ? 'legacy' : 'canonical'}-${direction}`;
      root.innerHTML = `<div class="${row}" dir="${direction}">${[0, 1, 2].map(i =>
        `<button type="button" class="${button}${i === 0 ? ' is-active' : ''}" data-wb-tab="${prefix}-${i}" dir="ltr">Tab ${i + 1}</button>`).join('')}</div>` +
        [0, 1, 2].map(i => `<div class="${panel}${i === 0 ? ' is-active' : ''}" id="${prefix}-${i}"${i ? ' hidden' : ''}>Panel ${i + 1}</div>`).join('') +
        `<input type="hidden" data-active value="${prefix}-0">`;
      wrapper.append(root);
      fixtures.append(wrapper);
      const buttons = Array.from(root.querySelectorAll('[data-wb-tab]'));
      const panels = Array.from(root.querySelectorAll(`.${panel}`));
      const nav = root.querySelector(`.${row}`);
      let events = 0;
      root.addEventListener('wb:tabs:change', () => events++);
      const step = (key, expected, description) => {
        const before = events;
        const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
        document.activeElement.dispatchEvent(event);
        check(`${prefix}: ${description}`, event.defaultPrevented && document.activeElement === buttons[expected]);
        check(`${prefix}: ${description} state`, panels.every((p, i) => p.hidden === (i !== expected) && p.getAttribute('aria-hidden') === String(i !== expected)) &&
          buttons.every((b, i) => b.getAttribute('aria-selected') === String(i === expected)) &&
          root.querySelector('[data-active]').value === `${prefix}-${expected}` && events === before + 1);
      };
      buttons[0].focus();
      const forward = direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
      const backward = direction === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
      step(forward, 1, 'forward follows row direction');
      step(backward, 0, 'backward follows row direction');
      step(backward, 2, 'wrap before first');
      step(forward, 0, 'wrap after last');
      step('End', 2, 'End');
      step('Home', 0, 'Home');
      step('ArrowDown', 1, 'Down unchanged');
      step('ArrowUp', 0, 'Up unchanged');
      nav.dir = direction === 'rtl' ? 'ltr' : 'rtl';
      step(backward, 1, 'direction change without reinitialization');
      nav.replaceWith(...buttons);
      root.dir = direction;
      buttons[0].focus();
      step(forward, 1, 'container direction fallback');
      wrapper.remove();
    }
  }
  const result = document.getElementById('result');
  result.textContent = failures.length ? `${failures.length} of ${count} checks failed` : `PASS: ${count} checks`;
  result.dataset.passed = String(failures.length === 0);
})();
