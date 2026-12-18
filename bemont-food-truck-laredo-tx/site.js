/* BeMont Food Truck: live "open now" line (not motion; motion lives only in shared/motion.js).
   Hours from the truck's own flyer (Facebook, 4 Dec 2026): Thu & Fri 8 PM-12 AM, Sat 8 PM-1 AM.
   Without JS the static hours text stays. */
(function () {
  var box = document.querySelector('[data-status]');
  if (!box) return;
  var txt = box.querySelector('[data-status-text]');
  var es = document.documentElement.lang === 'es';
  var now;
  try {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false })
      .formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    now = { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday), m: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
  } catch (e) { return; }
  if (now.d < 0) return;
  // [day, open minute, close minute (past midnight = +1440)]
  var slots = [[4, 1200, 1440], [5, 1200, 1440], [6, 1200, 1500]];
  var week = now.d * 1440 + now.m, open = null, next = null;
  slots.forEach(function (s) {
    var a = s[0] * 1440 + s[1], b = s[0] * 1440 + s[2];
    if ((week >= a && week < b) || (week + 10080 >= a && week + 10080 < b)) open = s;
  });
  if (open) {
    var until = open[2] === 1440 ? (es ? 'medianoche' : 'midnight') : (es ? 'la 1 AM' : '1 AM');
    txt.textContent = es ? 'Abierto ahora, hasta ' + until : 'Open now until ' + until;
    box.classList.add('is-open');
    return;
  }
  for (var i = 0; i < slots.length && !next; i++) if (slots[i][0] * 1440 + slots[i][1] > week) next = slots[i];
  if (!next) next = slots[0];
  var names = es ? ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'] : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var day = next[0] === now.d ? (es ? 'hoy' : 'today') : names[next[0]];
  txt.textContent = es ? 'Cerrado ahora · abrimos ' + day + ' a las 8 PM' : 'Closed now · opens ' + day + ' at 8 PM';
  box.classList.add('is-closed');
})();
