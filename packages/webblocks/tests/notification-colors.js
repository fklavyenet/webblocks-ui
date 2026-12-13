(function () {
  'use strict';
  var checks = [];
  var variants = ['info', 'success', 'warning', 'danger'];
  function check(name, passed) { checks.push({ name: name, passed: Boolean(passed) }); }
  async function read(path) {
    var response = await fetch(path, { cache: 'no-store' });
    if (!response.ok) throw new Error('Missing fixture asset: ' + path);
    return response.text();
  }
  function markup() {
    return '<main class="wb-stack wb-gap-3 wb-p-4">' + variants.map(function (variant) {
      return ['alert', 'callout', 'toast'].map(function (kind) {
        return '<div class="wb-' + kind + ' wb-' + kind + '-' + variant + '"><div>' +
          '<strong class="wb-' + kind + '-title">' + kind + ': ' + variant + '</strong>' +
          '<p>Thank you. Your message has been received.</p></div></div>';
      }).join('');
    }).join('') + ['success', 'error'].map(function (state) {
      return '<span class="wb-action-result" data-wb-action-state="' + state + '"><span>Result: ' + state + '</span></span>';
    }).join('') + '</main>';
  }
  async function prepare(frame, css) {
    var loaded = new Promise(function (resolve) { frame.onload = resolve; });
    frame.srcdoc = '<!doctype html><html lang="en" data-mode="light"><head><meta charset="utf-8"></head><body></body></html>';
    await loaded;
    var doc = frame.contentDocument;
    var style = doc.createElement('style'); style.textContent = css; doc.head.appendChild(style);
    doc.body.innerHTML = markup();
    // Record original media conditions once so repeated state changes remain reversible.
    var media = [];
    function visit(rules) {
      Array.from(rules).forEach(function (rule) {
        if (rule.type === CSSRule.MEDIA_RULE && rule.conditionText.includes('prefers-color-scheme: dark')) {
          media.push({ rule: rule, original: rule.conditionText });
        }
        if (rule.cssRules) visit(rule.cssRules);
      });
    }
    visit(style.sheet.cssRules);
    return { doc: doc, win: frame.contentWindow, media: media };
  }
  function state(surface, mode, system) {
    surface.doc.documentElement.setAttribute('data-mode', mode);
    surface.media.forEach(function (entry) {
      entry.rule.media.mediaText = entry.original.replace('(prefers-color-scheme: dark)', system === 'dark' ? 'all' : 'not all');
    });
  }
  function rgb(value) { return value.match(/[\d.]+/g).map(Number); }
  function background(surface, element) {
    if (!element) return [255, 255, 255];
    var color = rgb(surface.win.getComputedStyle(element).backgroundColor);
    var alpha = color.length === 4 ? color[3] : 1;
    var behind = alpha < 1 ? background(surface, element.parentElement) : color;
    return color.slice(0, 3).map(function (channel, i) { return channel * alpha + behind[i] * (1 - alpha); });
  }
  function luminance(color) {
    var channels = color.slice(0, 3).map(function (value) {
      value /= 255; return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  }
  function contrast(surface, element) {
    var a = luminance(rgb(surface.win.getComputedStyle(element).color));
    var b = luminance(background(surface, element));
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }
  async function run() {
    var build = await read('../build.sh');
    var block = build.match(/cat \\\n([\s\S]*?)> "\$CSS_STAGE"/);
    if (!block) throw new Error('Missing main CSS concatenation block');
    var paths = Array.from(block[1].matchAll(/"\$ROOT\/(src\/css\/[^"\n]+\.css)"/g)).map(function (match) { return '../' + match[1]; });
    var source = (await Promise.all(paths.map(read))).join('\n');
    var dist = await read('../dist/webblocks-ui.css');
    var frames = [document.getElementById('source'), document.getElementById('dist')];
    var surfaces = await Promise.all([prepare(frames[0], source), prepare(frames[1], dist)]);
    for (var width of [360, 800]) {
      frames.forEach(function (frame) { frame.width = width; });
      for (var direction of ['ltr', 'rtl']) {
        for (var mode of ['light', 'dark', 'auto']) {
          for (var system of ['light', 'dark']) {
            surfaces.forEach(function (surface, index) {
              surface.doc.documentElement.dir = direction;
              state(surface, mode, system);
              var prefix = (index ? 'dist' : 'source') + '/' + width + '/' + direction + '/' + mode + '/system-' + system;
              check(prefix + ' has system preference rules', surface.media.length > 0);
              surface.doc.querySelectorAll('strong, p, .wb-action-result').forEach(function (element) {
                var ratio = contrast(surface, element);
                check(prefix + '/' + element.textContent + ' contrast ' + ratio.toFixed(2) + ':1', ratio >= 4.5);
              });
            });
            var a = surfaces[0].doc.querySelectorAll('strong, p, .wb-action-result');
            var b = surfaces[1].doc.querySelectorAll('strong, p, .wb-action-result');
            a.forEach(function (element, n) {
              check(width + '/' + direction + '/' + mode + '/' + system + '/source-dist color ' + n,
                surfaces[0].win.getComputedStyle(element).color === surfaces[1].win.getComputedStyle(b[n]).color);
            });
          }
        }
      }
    }
    surfaces.forEach(function (surface) { state(surface, 'auto', 'dark'); surface.doc.documentElement.dir = 'ltr'; });
    frames.forEach(function (frame) { frame.width = 360; });
    var failures = checks.filter(function (result) { return !result.passed; });
    document.getElementById('summary').textContent = (failures.length ? 'FAIL' : 'PASS') + ': ' + checks.length + ' checks; ' + failures.length + ' failures.';
    document.getElementById('failures').textContent = '';
    failures.forEach(function (result) { var li = document.createElement('li'); li.textContent = result.name; document.getElementById('failures').appendChild(li); });
    window.notificationColorTestResults = { passed: !failures.length, checks: checks.length, failures: failures };
  }
  run().catch(function (error) { document.getElementById('summary').textContent = 'ERROR: ' + error.message; });
})();
