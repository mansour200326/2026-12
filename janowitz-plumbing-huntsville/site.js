/* Janowitz Plumbing concept: open/closed line from the hours on their Facebook page (Mon–Fri 9am–5pm, Sat–Sun closed).
   Huntsville, AL is on US Central time. No motion here: motion is the shared engine only. */
(function () {
  'use strict';
  var parts;
  try {
    parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(new Date());
  } catch (e) { return; }
  var get = function (t) { var p = parts.filter(function (x) { return x.type === t; })[0]; return p ? p.value : ''; };
  var day = get('weekday'), h = +get('hour'), m = +get('minute');
  var weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(day) > -1;
  var mins = h * 60 + m, open = weekday && mins >= 540 && mins < 1020;
  document.querySelectorAll('[data-status]').forEach(function (el) {
    var txt = el.querySelector('span');
    el.classList.toggle('open', open);
    if (txt) txt.textContent = open ? 'Open now · until 5pm Central' : (weekday && mins < 540 ? 'Closed · opens 9am Central' : 'Closed now · open Mon–Fri, 9am–5pm');
  });
  document.querySelectorAll('.hours tr[data-day="' + day + '"]').forEach(function (tr) { tr.classList.add('today'); });
})();
