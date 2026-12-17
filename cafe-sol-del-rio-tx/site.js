/* Cafe Sol concept: no motion here (all motion is shared/motion.js).
   One small job: mark today's row in the hours table, using Del Rio time. */
(function () {
  var rows = document.querySelectorAll('.hours tr[data-day]');
  if (!rows.length) return;
  var day;
  try {
    day = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'America/Chicago' }).format(new Date());
  } catch (e) { return; }
  rows.forEach(function (r) {
    if (r.getAttribute('data-day').split(' ').indexOf(day) > -1) r.classList.add('today');
  });
})();
