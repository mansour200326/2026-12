/* Double Dip concept: no motion here (the shared engine does all of it).
   Only marks which menu section is on screen in the chip row on the menu page. */
(function () {
  var chips = document.querySelectorAll('.chips a[href^="#"]');
  if (!chips.length || !('IntersectionObserver' in window)) return;
  var byId = {};
  chips.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      chips.forEach(function (a) { a.removeAttribute('aria-current'); });
      var a = byId[e.target.id];
      if (a) a.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  Object.keys(byId).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) io.observe(el);
  });
})();
