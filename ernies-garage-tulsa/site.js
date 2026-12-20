/* Ernie's Garage concept: no motion here (motion is shared/motion.js).
   Only the "Open now" badge and today's row in the hours list, in Tulsa time.
   Published hours: Mon–Fri 9am–5pm (hours may vary). */
(function () {
  var badge = document.querySelector('[data-open-badge]');
  var rows = document.querySelectorAll('[data-hours] [data-day]');
  if (!badge && !rows.length) return;
  var now;
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var get = function (t) { for (var i = 0; i < parts.length; i++) if (parts[i].type === t) return parts[i].value; return ''; };
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    now = { day: days[get('weekday')], mins: (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10) };
  } catch (e) { return; }
  rows.forEach(function (r) { if (+r.getAttribute('data-day') === now.day) r.classList.add('today'); });
  if (!badge) return;
  var weekday = now.day >= 1 && now.day <= 5;
  var open = weekday && now.mins >= 540 && now.mins < 1020;
  var text;
  if (open) text = 'Open now · until 5pm';
  else if (weekday && now.mins < 540) text = 'Closed now · opens 9am today';
  else if (now.day >= 1 && now.day <= 4) text = 'Closed now · opens 9am tomorrow';
  else text = 'Closed now · opens Monday 9am';
  badge.textContent = text;
  badge.classList.toggle('is-open', open);
})();
