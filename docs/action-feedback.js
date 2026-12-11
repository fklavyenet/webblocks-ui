/* Local demonstrations only. Production hosts finish at a verified response. */
(function () {
  'use strict';
  var messages = {
    connection: ['Connected', 'No response. Check the URL and try again.'],
    refresh: ['Updated', 'Could not refresh. Try again.'],
    save: ['Saved', 'Not saved. Please try again.'],
    favorite: ['Preference saved', 'Could not save your preference.'],
    validate: ['Valid', 'The email field needs a label.']
  };
  document.getElementById('demo-mode').addEventListener('change', function (event) {
    document.documentElement.setAttribute('data-mode', event.target.value);
  });
  document.getElementById('demo-direction').addEventListener('change', function (event) {
    document.documentElement.dir = event.target.value;
  });
  document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-feedback-demo]');
    if (!button) return;
    var finish = WBActionFeedback.begin(button, button);
    if (!finish) return;
    var kind = button.getAttribute('data-feedback-demo');
    var failed = document.getElementById('demo-result').value === 'error';
    // This timer stands in for a response in this local demonstration only.
    window.setTimeout(function () {
      if (kind === 'favorite' && !failed) {
        finish();
        var pressed = button.getAttribute('aria-pressed') !== 'true';
        button.setAttribute('aria-pressed', String(pressed));
        button.querySelector('span').textContent = pressed ? 'Favorited' : 'Favorite';
        button.classList.toggle('wb-btn-success', pressed);
        button.classList.toggle('wb-btn-secondary', !pressed);
      } else finish({ status: failed ? 'error' : 'success', message: messages[kind][failed ? 1 : 0] });
    }, 1000);
  });
}());
