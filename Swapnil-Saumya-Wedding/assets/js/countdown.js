/* Live countdown to the wedding, ticking once a second. The moment it counts
   down to is the data-countdown attribute on #countdown in index.html. The
   four garland plaques are already in the markup; this only fills in their
   numbers and flips each one as it changes. */
window.Countdown = (function () {
  'use strict';

  function start(el) {
    var target = new Date(el.getAttribute('data-countdown')).getTime();
    var cells = el.querySelectorAll('.cd-num');
    var first = true;

    function tick() {
      var left = Math.max(0, target - Date.now());
      var parts = [
        Math.floor(left / 86400000),
        Math.floor(left % 86400000 / 3600000),
        Math.floor(left % 3600000 / 60000),
        Math.floor(left % 60000 / 1000)
      ];

      parts.forEach(function (value, i) {
        var text = String(value).padStart(2, '0');
        var cell = cells[i];
        if (cell.textContent === text) return;

        cell.textContent = text;
        if (first || window.Reveal.still) return;

        /* Restarting the animation needs the class gone for a frame. */
        cell.classList.remove('is-tick');
        void cell.offsetWidth;
        cell.classList.add('is-tick');
      });

      first = false;
    }

    tick();
    setInterval(tick, 1000);
  }

  return { start: start };
})();
