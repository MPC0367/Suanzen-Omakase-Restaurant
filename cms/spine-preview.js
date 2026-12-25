/* What SPINE's preview needs to know about Suan Zen's website (cms/kit/preview-words.js). */
window.SPINE_SITE = {
  hide: '.curtain, .o2-cookie',
  fills: { course: '(?:Zen|เซน) .+?' },
  /* the questions behind "Help me choose" and the message to copy are on the page only after an answer: give it */
  find: function (key) {
    var one = function (s) { return document.querySelector(s); }, press = function (b) { if (b) b.click(); };
    var reserve = function (course) { window.dispatchEvent(new CustomEvent('suanzen:reserve', { detail: { course: course } })); };
    if (key === 'dict.reserve.panelHeading') { reserve(); return true; }
    if (/^adviser\.course\.(desktopNote|copy|copied)$/.test(key)) {
      reserve('zen-ni');
      if (/copied$/.test(key)) {
        /* a frame may not use the clipboard; here the button only has to say that it did */
        try { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: function () { return Promise.resolve(); } } }); } catch (e) { return false; }
        setTimeout(function () { press(one('.res__copy')); }, 150);
      }
      return true;
    }
    /* which answers lead there, by their place: an adult; fish and seafood, or not sure; the second length */
    var way = /^finder\.who\./.test(key) ? [] : /^finder\.enjoy\.|^adviser\.finder\.back$/.test(key) ? [2] : /^finder\.length\./.test(key) ? [2, 1]
      : /^adviser\.finder\.compare/.test(key) ? [2, 2] : /^adviser\.finder\.(result|also|view|again)$/.test(key) ? [2, 1, 1] : null, left = 4;
    if (!way) return false;
    if (one('.res.is-open')) press(one('.res__x'));
    if (one('#finder-panel[hidden]')) press(one('.finder__open'));
    (function step() {
      var back = left-- > 0 && one('.finder__text');   /* first back to the first question */
      if (back) press(back); else { left = 0; if (!way.length) return; press(document.querySelectorAll('.finder__a')[way.shift()]); }
      setTimeout(step, 40);
    })();
    return true;
  },
  show: function (el) {
    var open = function (is, button) { var b = is && document.querySelector(button); if (b) b.click(); };
    var res = document.querySelector('.res'), sheet = document.querySelector('.sheet');
    open(res && res.classList.contains('is-open') !== !!el.closest('.res'), el.closest('.res') ? '.hdr__cta' : '.res__x');
    if (sheet && sheet.classList.contains('is-open') !== !!el.closest('.sheet')) open(true, '.burger');
    open(el.closest('#finder-panel[hidden]'), '.finder__open');
    var panel = el.closest('.course__panel[hidden]'), row = panel && panel.closest('.course'), b = row && row.querySelector('.course__btn');
    if (b) b.click();
  },
};
