/* The two drifting particle layers. Each lantern and petal needs its own size,
   drift and timing, so they are built here rather than written out in the HTML.

   The numbers come from a small deterministic sequence rather than
   Math.random(), so the scene is laid out the same way on every visit. */
window.Effects = (function () {
  'use strict';

  var LANTERN = 'assets/media/images/template-2/lantern.webp';

  /* A cheap linear congruential step — repeatable, and evenly spread. */
  function seeded(i) {
    return ((i * 9301 + 49297) % 233280) / 233280;
  }

  function lanterns(box) {
    var count = Number(box.dataset.lanterns) || 9;
    var travel = Number(box.dataset.travel) || 1.15;
    var html = '';

    for (var i = 0; i < count; i++) {
      var r = seeded(i);
      var size = 18 + r * 44;
      var start = (i * 23 + r * 30) % 72;

      html += '<span class="lantern" style="' +
        'left:' + (4 + ((i * 11.3 + r * 17) % 90)) + '%;' +
        'bottom:' + start + '%;' +
        'width:' + size + 'px;' +
        'opacity:' + (0.55 + r * 0.45) + ';' +
        /* Climbs until it has cleared the top of the section. */
        '--climb:' + ((100 - start + 18) * travel) + ';' +
        '--drift:' + (r > 0.5 ? 22 : -18) + ';' +
        '--dur:' + (22 + r * 18) + 's' +
        '"><img src="' + LANTERN + '" alt="" decoding="async" width="' +
        size + '" height="' + (size * 1.3) + '"></span>';
    }

    box.innerHTML = html;
  }

  function petals(box) {
    var count = Number(box.dataset.petals) || 14;
    var TINTS = ['var(--peach)', 'var(--blush)', 'var(--rose)'];
    var html = '';

    for (var i = 0; i < count; i++) {
      var r = ((i * 7919) % 997) / 997;
      var size = 6 + r * 9;

      html += '<span class="petal" style="' +
        'left:' + ((i * 13.7 + r * 9) % 100) + '%;' +
        'width:' + size + 'px;' +
        'height:' + (size * 0.62) + 'px;' +
        '--hue:' + TINTS[r > 0.6 ? 2 : r > 0.3 ? 1 : 0] + ';' +
        '--sway:' + (30 + r * 50) + ';' +
        '--dur:' + (13 + r * 12) + 's;' +
        /* A negative delay starts each petal partway through its fall, so the
           sky is already full when the page opens. */
        '--delay:' + (-r * 20) + 's' +
        '"><span></span></span>';
    }

    box.innerHTML = html;
  }

  function start() {
    document.querySelectorAll('[data-lanterns]').forEach(lanterns);
    document.querySelectorAll('[data-petals]').forEach(petals);
  }

  return { start: start };
})();
