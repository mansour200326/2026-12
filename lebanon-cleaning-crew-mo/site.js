/* Lebanon Cleaning Crew concept: small page helpers only (no motion; motion lives in shared/motion.js).
   Office hours as listed on their Google/Birdeye profile: Mon–Fri 9:00–3:00, Central time. */
(function () {
  'use strict';
  var now;
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var get = function (t) { var p = parts.find(function (x) { return x.type === t; }); return p ? p.value : ''; };
    now = { day: get('weekday'), mins: (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10) };
  } catch (e) { return; }
  var weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(now.day) > -1;
  var open = weekday && now.mins >= 9 * 60 && now.mins < 15 * 60;
  document.querySelectorAll('[data-open]').forEach(function (el) {
    el.classList.toggle('is-open', open);
    el.textContent = open ? 'Office open now' : (weekday && now.mins < 9 * 60 ? 'Office opens at 9am' : 'Office closed now');
  });
  document.querySelectorAll('.hours tr[data-day="' + now.day + '"]').forEach(function (tr) { tr.classList.add('today'); });
})();
