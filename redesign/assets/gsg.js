// The journey draws itself once, when it comes into view. Without this script it simply shows finished.
(function () {
  var j = document.querySelector('[data-journey]');
  if (!j || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  j.classList.add('is-waiting');
  new IntersectionObserver(function (e, o) {
    if (e[0].isIntersecting) { j.classList.remove('is-waiting'); o.disconnect(); }
  }, { threshold: 0.25 }).observe(j);
})();

// Buildings we clean: one is always open, so there is always a photo.
document.querySelectorAll('[data-sectors] summary').forEach(function (s) {
  s.addEventListener('click', function (e) { if (s.parentNode.open) e.preventDefault(); });
});
