/* Scroll-triggered reveals. Two flavours, both built on one observer:

     watch()   — fades up anything marked data-reveal in the HTML (or
                 data-reveal="short" for a smaller travel), once each; an
                 inline transition-delay staggers a group
     toggle()  — adds the class while the element is on screen and takes it
                 away again on the way out, so the event fans re-open every
                 time you scroll back to them

   When the browser has no IntersectionObserver, or the guest has asked for
   reduced motion, the class is simply applied up front and nothing animates. */
window.Reveal = (function () {
  'use strict';

  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function observe(items, options, onEnter, onLeave) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) onEnter(entry.target, observer);
        else if (onLeave) onLeave(entry.target);
      });
    }, options);

    items.forEach(function (el) { observer.observe(el); });
  }

  /* Returns null when we cannot (or should not) animate, having already put
     every element in its revealed state. */
  function ready(selector, className) {
    var items = Array.prototype.slice.call(document.querySelectorAll(selector));

    if (still || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add(className); });
      return null;
    }
    return items;
  }

  function watch() {
    var items = ready('[data-reveal]', 'is-in');
    if (!items) return;

    observe(items, { rootMargin: '-12% 0px -8% 0px' }, function (el, observer) {
      el.classList.add('is-in');
      observer.unobserve(el);
    });
  }

  function toggle(selector, className, options) {
    var items = ready(selector, className);
    if (!items) return;

    observe(items, options,
      function (el) { el.classList.add(className); },
      function (el) { el.classList.remove(className); });
  }

  return { watch: watch, toggle: toggle, still: still };
})();
