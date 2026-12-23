/* The wedding-song loop. envelope.js calls `play()` from the seal's click
   handler, since that tap is the user gesture browsers require before audio
   is allowed to autoplay. The toggle button just mirrors whatever state the
   <audio> element is actually in, so it stays correct no matter who paused
   or resumed it. */
window.Music = (function () {
  'use strict';

  var audio, toggle;

  function setState(playing) {
    toggle.classList.toggle('is-muted', !playing);
    toggle.setAttribute('aria-pressed', String(playing));
    toggle.setAttribute('aria-label', playing ? 'Turn music off' : 'Turn music on');
  }

  function play() {
    if (!audio) return;
    var playing = audio.play();
    if (playing && playing.catch) playing.catch(function () {});
  }

  function init() {
    audio = document.getElementById('bg-music');
    toggle = document.getElementById('music-toggle');
    if (!audio || !toggle) return;

    toggle.addEventListener('click', function () {
      if (audio.paused) play(); else audio.pause();
    });

    audio.addEventListener('play', function () { setState(true); });
    audio.addEventListener('pause', function () { setState(false); });
  }

  return { init: init, play: play };
})();
