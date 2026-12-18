/* Candy Drip concept: hours only. No motion here (motion is shared/motion.js).
   Marks today's row in the hours table and fills the listed-hours badge, using Victoria, TX time. */
(function () {
  'use strict';
  var H = { 0: ['17:00', '21:30'], 3: ['18:00', '21:30'], 4: ['18:00', '21:30'], 5: ['18:00', '22:00'], 6: ['17:00', '22:30'] };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var day, mins;
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var get = function (t) { return parts.filter(function (p) { return p.type === t; })[0].value; };
    day = DAYS.indexOf(get('weekday'));
    mins = parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10);
  } catch (e) { return; }
  if (day < 0 || isNaN(mins)) return;

  var toMin = function (s) { var a = s.split(':'); return +a[0] * 60 + +a[1]; };
  var nice = function (s) { var a = s.split(':'), h = +a[0]; return (h > 12 ? h - 12 : h) + ':' + a[1] + '\u00a0PM'; };

  var row = document.querySelector('[data-hours] tr[data-day="' + day + '"]');
  if (row) row.classList.add('today');

  var badge = document.querySelector('[data-open-badge]');
  if (!badge) return;
  var label = badge.querySelector('span');
  var t = H[day], text;
  /* Wording stays "listed": the hours come from their Facebook panel, not a live feed.
     The green dot only means "inside the listed hours right now". */
  if (t) {
    text = 'Listed hours today: ' + nice(t[0]) + '\u00a0\u2013\u2060\u00a0' + nice(t[1]);
    if (mins >= toMin(t[0]) && mins < toMin(t[1])) {
      badge.classList.add('open');
      badge.setAttribute('title', 'Listed as open right now');
    }
  } else {
    for (var i = 1; i <= 7; i++) {
      var d = (day + i) % 7;
      if (H[d]) { text = 'Closed today. Next: ' + DAYS[d] + ' ' + nice(H[d][0]); break; }
    }
  }
  if (label && text) label.textContent = text;
})();
