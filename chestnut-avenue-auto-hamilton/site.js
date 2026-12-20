/* Chestnut Avenue Auto concept: "Open now" badge + today's hours row (no motion here; motion is shared/motion.js).
   Hours from chestnutavenueauto.com: Mon-Fri 8 a.m.-5 p.m., Sat and Sun closed. Time zone: Hamilton, ON. */
(function () {
  try {
    var parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var get = function (t) { var p = parts.find(function (x) { return x.type === t; }); return p ? p.value : ''; };
    var day = get('weekday').slice(0, 3);
    var mins = parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10);
    var weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(day) > -1;
    var open = weekday && mins >= 480 && mins < 1020;
    document.querySelectorAll('[data-open]').forEach(function (el) {
      el.classList.toggle('is-open', open);
      var label = el.querySelector('span');
      if (label) label.textContent = open ? 'Open now, until 5 p.m.' : (weekday && mins < 480 ? 'Opens at 8 a.m. today' : 'Closed now. Mon–Fri 8 a.m.–5 p.m.');
    });
    document.querySelectorAll('[data-day="' + day + '"]').forEach(function (r) { r.classList.add('today'); });
  } catch (e) { /* the static hours stay visible */ }
})();
