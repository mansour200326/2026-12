/* Sebastian's Garage concept: no motion here (motion is shared/motion.js only).
   Live "Open now" badge and today's row in the hours table, in Limerick time.
   Hours as published on sebastiansgarage.ie: Mon-Fri 9am-6pm, Sat 9am-1pm, Sun closed. */
(function () {
  var H = { 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], 6: [9, 13], 0: null };
  var now;
  try {
    var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Dublin', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var get = function (t) { for (var i = 0; i < p.length; i++) if (p[i].type === t) return p[i].value; };
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    now = { d: days[get('weekday')], h: +get('hour') + (+get('minute')) / 60 };
  } catch (e) { return; }
  var t = H[now.d];
  var open = !!t && now.h >= t[0] && now.h < t[1];
  document.querySelectorAll('[data-open]').forEach(function (el) {
    el.classList.add('on');
    if (!open) el.classList.add('shut');
    el.lastChild.textContent = open ? 'Open now' : 'Closed now';
  });
  document.querySelectorAll('[data-day="' + now.d + '"]').forEach(function (el) { el.classList.add('today'); });
})();
