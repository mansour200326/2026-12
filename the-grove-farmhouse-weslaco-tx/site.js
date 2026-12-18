/* The Grove Farmhouse concept: small helpers only (no motion; motion lives in shared/motion.js).
   Marks today's row in the hours list and shows "Open now" / "Closed now" in Weslaco time (America/Chicago).
   Hours from the restaurant's own Uber Eats flyer on Facebook, 10 Oct 2026. */
(function () {
  'use strict';
  var HOURS = { 0: [8, 16], 1: [8, 15], 2: [8, 15], 3: [8, 15], 4: [8, 15], 5: [8, 21], 6: [8, 21] };
  var now;
  try {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false })
      .formatToParts(new Date()).reduce(function (o, x) { o[x.type] = x.value; return o; }, {});
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    now = { d: days[p.weekday], h: (+p.hour % 24) + (+p.minute) / 60 };
  } catch (e) { return; }
  document.querySelectorAll('[data-day="' + now.d + '"]').forEach(function (el) { el.classList.add('today'); });
  var h = HOURS[now.d], open = now.h >= h[0] && now.h < h[1];
  var fmt = function (x) { return x === 12 ? '12 pm' : x > 12 ? (x - 12) + ' pm' : x + ' am'; };
  var msg;
  if (open) msg = 'Open now, until ' + fmt(h[1]) + ' today.';
  else if (now.h < h[0]) msg = 'Opens today at ' + fmt(h[0]) + '.';
  else msg = 'Closed now. Opens tomorrow at ' + fmt(HOURS[(now.d + 1) % 7][0]) + '.';
  document.querySelectorAll('[data-open]').forEach(function (el) { el.textContent = msg; });
})();
