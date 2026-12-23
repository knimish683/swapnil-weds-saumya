/* Timings and tuning only. Everything a guest reads — names, dates, chapters,
   the venue and the map link — lives in index.html. */
window.WEDDING = {
  /* The opening film. It is cut short at `filmEndsAt` because the last
     second of the clip is a static frame, then the overlay fades. */
  envelope: {
    filmEndsAt: 7.15,  // seconds into the video
    fadeMs: 1300       // how long the overlay takes to leave
  },

  /* How far the hero drifts as the page scrolls, in pixels. */
  parallax: {
    background: 170,
    blooms: 70,
    content: -60,
    fadeOverPx: 520
  },

  /* How long a released wish lantern stays in the sky, in milliseconds. */
  wishMs: 7000
};
