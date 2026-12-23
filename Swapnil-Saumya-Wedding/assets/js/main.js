/* Wires the page together. Each module above owns one piece of behaviour. */
(function () {
  'use strict';

  window.Effects.start();
  window.ScrollFx.start();
  window.Wishes.init();

  window.Countdown.start(document.getElementById('countdown'));

  /* Headings and cards fade up once; the event fans open as you scroll past
     them and close again behind you. */
  window.Reveal.watch();
  window.Reveal.toggle('.event', 'is-open', { threshold: .28, rootMargin: '0px 0px -8% 0px' });

  window.Music.init();

  /* Runs last: the envelope covers everything until a guest opens it. */
  window.Envelope.start();
})();
