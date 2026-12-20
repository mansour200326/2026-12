/* E.L.S Electrics concept: UI only (no motion; motion lives in shared/motion.js).
   Services page: open the tab named in the URL hash (e.g. services.html#s-eicr). */
(function () {
  function openFromHash() {
    var id = (location.hash || '').slice(1);
    if (!id) return;
    var r = document.querySelector('.tabs > input[data-panel="' + id + '"]');
    if (r) { r.checked = true; var t = document.querySelector('.tabs'); if (t) t.scrollIntoView({ block: 'start' }); }
  }
  openFromHash();
  window.addEventListener('hashchange', openFromHash);
})();
