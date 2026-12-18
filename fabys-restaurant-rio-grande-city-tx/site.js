/* Faby's Restaurant: live "open now" line from their published hours
   (Horario poster on facebook.com/FabysCafe). Not motion: all motion is shared/motion.js.
   Rio Grande City runs on Central time. Without JS the full hours stay visible. */
(function () {
  var HOURS = { 0: [420, 840], 1: [420, 870], 2: [420, 870], 3: [420, 870], 4: [420, 870], 5: [420, 870], 6: [420, 720] };
  var es = document.documentElement.lang === 'es';
  var T = es
    ? { open: 'Abierto ahora', until: 'hasta las', closed: 'Cerrado ahora', opens: 'Abrimos a las 7:00 a. m.', today: 'Hoy' }
    : { open: 'Open now', until: 'until', closed: 'Closed now', opens: 'We open at 7:00 am', today: 'Today' };
  var now;
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var get = function (t) { for (var i = 0; i < parts.length; i++) if (parts[i].type === t) return parts[i].value; };
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    now = { d: days[get('weekday')], m: (+get('hour') % 24) * 60 + (+get('minute')) };
  } catch (e) { return; }
  var h = HOURS[now.d];
  var fmt = function (m) {
    var hr = Math.floor(m / 60), mi = m % 60, ap = hr >= 12 ? (es ? 'p. m.' : 'pm') : (es ? 'a. m.' : 'am');
    hr = hr % 12 || 12; return hr + ':' + (mi < 10 ? '0' : '') + mi + ' ' + ap;
  };
  var open = now.m >= h[0] && now.m < h[1];
  var msg = open ? T.open + ', ' + T.until + ' ' + fmt(h[1]) : T.closed + '. ' + (now.m < h[0] ? T.opens + '.' : '');
  var line = document.querySelector('[data-open]');
  if (line) {
    line.innerHTML = '<b>' + msg + '</b> ' + T.today + ' ' + fmt(h[0]) + ' – ' + fmt(h[1]);
  }
  var badge = document.querySelector('[data-open-badge]');
  if (badge) { badge.textContent = msg; badge.hidden = false; if (open) badge.classList.add('open'); }
  document.querySelectorAll('.hr[data-days]').forEach(function (row) {
    if (row.dataset.days.split(',').indexOf(String(now.d)) > -1) row.classList.add('is-today');
  });
})();
