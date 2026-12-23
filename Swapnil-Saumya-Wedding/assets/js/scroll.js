/* One scroll-linked effect: the hero drifting apart as you leave it.

   It sets the `translate` property rather than `transform`, so it composes
   with the scale and flip the stylesheet already applies. */
window.ScrollFx = (function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clamp(n) { return n < 0 ? 0 : n > 1 ? 1 : n; }

  function start() {
    if (reduced) return;

    var cfg = window.WEDDING.parallax;
    var layers = {
      bg: document.querySelector('[data-parallax="bg"]'),
      content: document.querySelector('[data-parallax="content"]'),
      blooms: document.querySelectorAll('[data-parallax="bloom"]')
    };
    var queued = false;

    function paint() {
      queued = false;
      var y = window.scrollY;
      var vh = window.innerHeight;

      /* Only worth doing while the hero is still on screen. */
      if (y < vh + 200) {
        if (layers.bg) layers.bg.style.translate = '0 ' + clamp(y / 900) * cfg.background + 'px';
        layers.blooms.forEach(function (el) {
          el.style.translate = '0 ' + clamp(y / 900) * cfg.blooms + 'px';
        });
        if (layers.content) {
          layers.content.style.translate = '0 ' + clamp(y / 600) * cfg.content + 'px';
          layers.content.style.opacity = 1 - clamp(y / cfg.fadeOverPx);
        }
      }
    }

    function onScroll() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(paint);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    paint();
  }

  return { start: start };
})();
