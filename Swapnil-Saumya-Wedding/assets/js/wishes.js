/* The wish lantern. Each press sends one up the footer sky carrying a blessing
   picked from the <template id="wish-lines"> in index.html, and removes it
   again once it has drifted out of sight. */
window.Wishes = (function () {
  'use strict';

  var sky = null;
  var lines = [];

  /* One lantern, carrying `text` — or a blessing from the template when the
     caller has nothing particular to say. */
  function release(text) {
    if (!sky) return;

    var wish = document.createElement('div');
    wish.className = 'wish';
    wish.style.left = (18 + Math.random() * 64) + '%';
    wish.innerHTML =
      '<img src="assets/media/images/template-2/lantern.webp" alt="" width="580" height="751">' +
      '<span></span>';
    wish.querySelector('span').textContent =
      text || lines[Math.floor(Math.random() * lines.length)] || '';

    sky.appendChild(wish);
    setTimeout(function () { wish.remove(); }, window.WEDDING.wishMs);
  }

  function init() {
    var button = document.getElementById('release-wish');
    var source = document.getElementById('wish-lines');
    sky = document.getElementById('wishes');
    if (!button || !sky || !source) { sky = null; return; }

    lines = Array.prototype.map.call(
      source.content.querySelectorAll('p'),
      function (p) { return p.textContent.trim(); }
    );

    button.addEventListener('click', function () { release(); });
  }

  return { init: init, release: release };
})();
