/*!
 * segmented-switch · v1.0.0
 * An accessible two-option switch ("Me / My team") that never shifts sideways,
 * with an optional centred two-line message. Two variants: "slide" and "swap".
 * No dependencies. MIT License · Elena de Gregorio · https://github.com/elenadeG/segmented-switch
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.segmentedSwitch = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function segmentedSwitch(el, options) {
    if (typeof el === 'string') el = document.querySelector(el);
    if (!el) throw new Error('segmented-switch: element not found');
    var o = options || {};
    var buttons = Array.prototype.slice.call(el.querySelectorAll('button'));
    if (buttons.length !== 2) throw new Error('segmented-switch: needs exactly two buttons');
    var wrap = el.closest('[data-seg-wrap]') || el.parentElement;
    var out = wrap.querySelector('[data-seg-message]');
    var swap = el.getAttribute('data-variant') === 'swap';
    var index = Math.max(0, buttons.findIndex(function (b) { return b.getAttribute('aria-pressed') === 'true'; }));

    function message(b) {
      if (!out) return;
      var title = b.getAttribute('data-title'), text = b.getAttribute('data-text');
      var top = document.createElement('span');
      top.className = 'seg-switch__title';
      top.textContent = title || '';
      out.replaceChildren(top, document.createTextNode(text || ''));
    }

    function select(i, focus) {
      index = i;
      el.setAttribute('data-on', String(i));
      buttons.forEach(function (b, k) {
        b.setAttribute('aria-pressed', k === i ? 'true' : 'false');
        if (swap) { b.tabIndex = k === i ? 0 : -1; b.setAttribute('aria-hidden', k === i ? 'false' : 'true'); }
      });
      message(buttons[i]);
      if (focus) buttons[i].focus();
      if (o.onChange) o.onChange(buttons[i].getAttribute('data-value') || i, i);
    }

    buttons.forEach(function (b, k) {
      b.addEventListener('click', function () {
        // swap: the visible pill toggles to the other option; slide: each button selects itself
        if (swap) select(index === 0 ? 1 : 0, true);
        else if (k !== index) select(k);
      });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); select(e.key === 'ArrowRight' ? 1 : 0, true); }
      });
    });

    select(index);
    return { select: function (i) { select(i); }, get: function () { return index; } };
  }

  segmentedSwitch.all = function (selector) {
    return Array.prototype.slice.call(document.querySelectorAll(selector || '[data-seg-switch]')).map(function (el) { return segmentedSwitch(el); });
  };

  return segmentedSwitch;
});
