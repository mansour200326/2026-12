/* Perfection Plumbing concept: small page helpers (no motion; motion is ../shared/motion.js).
   1) "Office open now" line, using Saskatchewan time (America/Regina, no DST). Office hours: Mon–Fri 8:00–17:00 (their /contact-us/ page).
   2) Marks the seasonal special that is running this month (their /about-us/specials/ page). */
(function () {
  'use strict';
  var parts;
  try {
    parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Regina', weekday: 'short', hour: 'numeric', hourCycle: 'h23', month: 'numeric' })
      .formatToParts(new Date()).reduce(function (o, p) { o[p.type] = p.value; return o; }, {});
  } catch (e) { return; }
  var day = parts.weekday, hour = parseInt(parts.hour, 10), month = parseInt(parts.month, 10);

  var open = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(day) > -1 && hour >= 8 && hour < 17;
  document.querySelectorAll('[data-status]').forEach(function (el) {
    el.classList.toggle('is-open', open);
    var t = el.querySelector('span');
    if (t) t.textContent = open
      ? 'Office open now, till 5 pm. The emergency line never closes.'
      : 'Office closed right now. The emergency line is still answered by a person.';
  });

  document.querySelectorAll('[data-months]').forEach(function (el) {
    var m = el.getAttribute('data-months').split(',').map(Number);
    if (m.indexOf(month) > -1) el.classList.add('is-now');
  });
})();
