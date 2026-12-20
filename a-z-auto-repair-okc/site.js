/* A-Z Auto Repair OKC concept: "open now" badge only (no motion here; motion lives in shared/motion.js).
   Published hours: Monday–Saturday 9 am–6 pm, Oklahoma City (America/Chicago). */
(function () {
  var el = document.querySelectorAll('[data-open-now]');
  if (!el.length) return;
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var day = '', hour = 0;
    parts.forEach(function (p) { if (p.type === 'weekday') day = p.value; if (p.type === 'hour') hour = +p.value; });
    var open = day !== 'Sun' && hour >= 9 && hour < 18;
    var es = document.documentElement.lang === 'es';
    el.forEach(function (b) {
      b.textContent = open ? (es ? 'Abierto ahora' : 'Open now') : (es ? 'Cerrado ahora' : 'Closed now');
      if (!open) b.classList.add('closed');
      b.hidden = false;
    });
  } catch (e) { /* badge stays hidden; hours text is always shown */ }
})();
