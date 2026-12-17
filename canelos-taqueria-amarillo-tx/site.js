/* Canelo's Taqueria concept: small non-motion helpers only.
   (All motion comes from shared/motion.js.)
   1. "Open now" line, worked out in Amarillo time from their published hours.
   2. Marks today's row in the hours table.
   3. Drops the holiday notice once the published closure (Dec 17 to Jan 5) is over.
   Without JS the page shows the plain hours instead. */
(function () {
  'use strict';
  var es = document.documentElement.lang === 'es';
  var parts = {};
  try {
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago', weekday: 'short', year: 'numeric', month: '2-digit',
      day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
  } catch (e) { return; }
  var dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
  if (dow < 0) return;
  var ymd = parts.year + '-' + parts.month + '-' + parts.day;
  var mins = (+parts.hour) * 60 + (+parts.minute);

  // Published on Facebook: Tue to Sat 11:00am to 11:00pm, Sundays 4:00pm to 10:00pm.
  var hours = { 0: [960, 1320], 2: [660, 1380], 3: [660, 1380], 4: [660, 1380], 5: [660, 1380], 6: [660, 1380] };
  var holiday = ymd >= '2026-12-17' && ymd <= '2027-01-05';
  var days = es ? ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
                : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var fmt = function (m) {
    var h = Math.floor(m / 60), ap = h >= 12 ? 'pm' : 'am';
    return (h % 12 || 12) + ap;
  };

  var text, state = 'closed';
  if (holiday) {
    text = es ? 'Cerrados por fiestas, del 17 de diciembre al 5 de enero'
              : 'Closed for the holidays, December 17 to January 5';
  } else {
    var t = hours[dow];
    if (t && mins >= t[0] && mins < t[1]) {
      state = 'open';
      text = (es ? 'Abierto ahora, hasta las ' : 'Open now until ') + fmt(t[1]);
    } else {
      var d = dow, next = null, i;
      if (t && mins < t[0]) next = { d: dow, m: t[0], today: true };
      for (i = 1; !next && i <= 7; i++) { d = (dow + i) % 7; if (hours[d]) next = { d: d, m: hours[d][0] }; }
      text = es
        ? 'Cerrado ahora. Abre ' + (next.today ? 'hoy' : 'el ' + days[next.d]) + ' a las ' + fmt(next.m)
        : 'Closed right now. Opens ' + (next.today ? 'today' : days[next.d]) + ' at ' + fmt(next.m);
    }
  }
  document.querySelectorAll('[data-open]').forEach(function (el) {
    el.textContent = text; el.setAttribute('data-state', state);
  });
  document.querySelectorAll('[data-day]').forEach(function (tr) {
    var list = tr.getAttribute('data-day').split(',');
    if (list.indexOf(String(dow)) > -1) tr.classList.add('hoy');
  });
  if (!holiday) document.querySelectorAll('[data-holiday]').forEach(function (el) { el.remove(); });
})();
