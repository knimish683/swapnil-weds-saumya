/* The envelope. The seal fades in, a tap plays the opening film, and when the
   film reaches its last useful frame the whole overlay fades away.

   Every exit — the film ending, the video failing, the Skip button — goes
   through the same `leave()`, so the page can only be handed over once. */
window.Envelope = (function () {
  'use strict';

  function start(onDone) {
    var overlay = document.getElementById('envelope');
    var film = document.getElementById('envelope-film');
    var seal = document.getElementById('envelope-seal');
    var skip = document.getElementById('envelope-skip');
    if (!overlay) return;

    var cfg = window.WEDDING.envelope;
    var leaving = false;

    document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { seal.classList.add('is-ready'); });

    function open() {
      if (overlay.classList.contains('is-playing')) return;
      overlay.classList.add('is-playing');
      film.currentTime = 0;
      if (window.Music) window.Music.play();
      /* If the browser refuses to play it, go straight through. */
      var playing = film.play();
      if (playing && playing.catch) playing.catch(leave);
    }

    function leave() {
      if (leaving) return;
      leaving = true;
      overlay.classList.add('is-leaving');

      setTimeout(function () {
        /* Taken out of the page rather than hidden: the film is 3.4MB, and
           leaving it behind keeps it downloading over the invitation. */
        overlay.remove();
        document.body.style.overflow = '';
        if (onDone) onDone();
      }, cfg.fadeMs);
    }

    seal.addEventListener('click', open);
    skip.addEventListener('click', leave);

    film.addEventListener('timeupdate', function () {
      if (film.currentTime >= cfg.filmEndsAt) leave();
    });
    film.addEventListener('ended', leave);
    film.addEventListener('error', leave);
  }

  return { start: start };
})();
