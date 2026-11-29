/* Browser-only regression fixture. No production runtime or browser launcher. */
(() => {
  'use strict';
  const fixtures = document.getElementById('fixtures');
  const mode = new URLSearchParams(location.search).get('mode');
  if (mode === 'light' || mode === 'dark') document.documentElement.dataset.mode = mode;
  const checks = document.getElementById('checks');
  const failures = [];
  let count = 0;
  const rect = element => element.getBoundingClientRect();
  const near = (actual, expected) => Math.abs(actual - expected) < 0.1;
  const check = (name, condition) => {
    count += 1;
    const li = document.createElement('li');
    li.textContent = `${condition ? 'PASS' : 'FAIL'}: ${name}`;
    checks.append(li);
    if (!condition) failures.push(name);
  };
  const make = (classes, html = '<div>First</div><div>Second</div><div>Third</div>') => {
    const node = document.createElement('div');
    node.className = classes;
    node.innerHTML = html;
    fixtures.append(node);
    return node;
  };
  const space = size => {
    const probe = make('');
    probe.style.height = `var(--wb-s${size})`;
    const value = rect(probe).height;
    probe.remove();
    return value;
  };
  const gap = node => rect(node.children[1]).top - rect(node.children[0]).bottom;
  const finish = node => node.remove();

  for (const density of ['default', 'compact', 'comfortable']) {
    // Density is inherited by each fixture; tokens must remain responsive.
    document.documentElement.dataset.density = density;
    for (const size of [1, 2, 3, 4, 6, 8]) {
      const normal = make(`wb-stack wb-stack-${size}`);
      check(`${density}: stack-${size} has one token gap`, near(gap(normal), space(size)));
      check(`${density}: stack-${size} does not assign child margins`, getComputedStyle(normal.children[1]).marginTop === '0px');
      finish(normal);
      const legacy = make(`wb-stack-${size}`);
      check(`${density}: size-only ${size} keeps block flow and spacing`, getComputedStyle(legacy).display === 'block' && near(gap(legacy), space(size)));
      finish(legacy);
      const explicit = make(`wb-stack wb-stack-8 wb-gap-${size}`);
      check(`${density}: explicit gap-${size} wins over stack size`, near(gap(explicit), space(size)));
      finish(explicit);
    }
    const zero = make('wb-stack wb-stack-8 wb-gap-0');
    check(`${density}: gap-0 is actually zero`, near(gap(zero), 0));
    finish(zero);
    const base = make('wb-stack');
    check(`${density}: default stack uses s4`, near(gap(base), space(4)));
    finish(base);
    const nested = make('wb-stack wb-stack-1', '<div>Outer</div><div class="wb-stack"><div>Inner first</div><div>Inner second</div></div>');
    check(`${density}: nested default does not inherit outer size`, near(gap(nested.children[1]), space(4)));
    finish(nested);
  }
  delete document.documentElement.dataset.density;

  for (const [name, hidden] of [
    ['hidden input', '<input type="hidden" value="synthetic">'],
    ['hidden attribute', '<div hidden>Hidden</div>'],
    ['display none', '<div class="wb-hidden">Hidden</div>'],
    ['absolute item', '<span class="wb-sr-only">Accessible text</span>'],
  ]) {
    for (const position of ['first', 'middle', 'last']) {
      const pieces = ['<div>First</div>', '<div>Second</div>'];
      pieces.splice({first: 0, middle: 1, last: 2}[position], 0, hidden);
      const node = make('wb-stack wb-stack-2', pieces.join(''));
      const visible = [...node.children].filter(child => child.tagName === 'DIV' && !child.hidden && getComputedStyle(child).display !== 'none');
      check(`${name} at ${position}: no phantom spacing`, near(rect(visible[0]).top, rect(node).top) && near(rect(visible[1]).top - rect(visible[0]).bottom, space(2)) && near(rect(node).bottom, rect(visible[1]).bottom));
      finish(node);
    }
  }
  const toggled = make('wb-stack wb-stack-2', '<div hidden>Optional panel</div><div>Content</div>');
  check('hidden panel: no leading space', near(rect(toggled.children[1]).top, rect(toggled).top));
  toggled.children[0].hidden = false;
  check('revealed panel: exactly one gap', near(gap(toggled), space(2)));
  toggled.children[0].hidden = true;
  check('hidden again: no reserved gap', near(rect(toggled.children[1]).top, rect(toggled).top));
  finish(toggled);
  const margins = make('wb-stack wb-stack-2', '<div>First</div><div class="wb-mt-6">Second</div>');
  check('authored margins stay intact and additive', near(gap(margins), space(2) + space(6)));
  finish(margins);
  const card = make('wb-card-header wb-stack wb-stack-8');
  check('component gap retains precedence', near(gap(card), space(3)));
  finish(card);
  const field = make('wb-field wb-stack wb-stack-8');
  check('component grid gap retains precedence', near(gap(field), space(2)));
  finish(field);
  const shorthand = make('wb-stack-2', '<div>First</div><div class="wb-mt-6">Second</div>');
  check('size-only authored margin keeps old precedence', near(gap(shorthand), space(6)));
  finish(shorthand);
  const invisible = make('wb-stack wb-stack-2', '<div style="visibility:hidden">Reserved space</div><div>Content</div>');
  check('visibility hidden still participates in layout', near(gap(invisible), space(2)));
  finish(invisible);
  const result = document.getElementById('result');
  result.dataset.checks = String(count);
  result.dataset.failures = String(failures.length);
  result.textContent = failures.length ? `FAIL: ${failures.length}/${count}: ${failures.join('; ')}` : `PASS: ${count} layout checks`;
})();
