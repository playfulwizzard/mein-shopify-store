(function () {
  if (window.__lcNoAnim) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var delay = parseFloat(el.dataset.revealDelay || 0);
      if (delay) {
        setTimeout(function () { el.classList.add('is-revealed'); }, delay * 1000);
      } else {
        el.classList.add('is-revealed');
      }
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('[data-reveal]').forEach(function (el) {
    io.observe(el);
  });
})();
