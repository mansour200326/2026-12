/* Park Chambers concept: small UI helpers only (no motion; motion lives in shared/motion.js). */
(function () {
  var menu = document.querySelector('.mbar-menu');
  if (!menu) return;
  menu.addEventListener('click', function (e) { if (e.target.closest('nav a')) menu.removeAttribute('open'); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.hasAttribute('open')) { menu.removeAttribute('open'); menu.querySelector('summary').focus(); }
  });
  document.addEventListener('click', function (e) { if (menu.hasAttribute('open') && !menu.contains(e.target)) menu.removeAttribute('open'); });
})();
