/* Southwest Celebrity Smiles: "open now" line from the published hours (El Paso = Mountain Time).
   Not motion. Without JS the hours table still shows every day. */
(function () {
  var HOURS = { 1: [9, 17], 2: [9, 17], 3: [9, 17], 4: [9, 17], 5: [9, 17], 6: [7, 12] };
  var es = document.documentElement.lang === 'es';
  var parts;
  try {
    parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
  } catch (e) { return; }
  var get = function (t) { var p = parts.filter(function (x) { return x.type === t; })[0]; return p ? p.value : ''; };
  var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  var h = parseInt(get('hour'), 10) % 24 + parseInt(get('minute'), 10) / 60;
  var slot = HOURS[day];
  var fmt = function (x) { return x === 12 ? '12\u00a0PM' : x > 12 ? (x - 12) + '\u00a0PM' : x + '\u00a0AM'; };
  var text, state;
  if (slot && h >= slot[0] && h < slot[1]) {
    state = 'open';
    text = es ? 'Abierto ahora, hasta las ' + fmt(slot[1]) : 'Open now, until ' + fmt(slot[1]);
  } else {
    state = 'closed';
    var d = day, n = 0, next;
    if (slot && h < slot[0]) next = [day, slot[0]];
    while (!next && n < 7) { d = (d + 1) % 7; n++; if (HOURS[d]) next = [d, HOURS[d][0]]; }
    var names = es ? ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'] : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var when = next[0] === day ? (es ? 'hoy' : 'today') : names[next[0]];
    text = es ? 'Cerrado ahora. Abrimos ' + when + ' a las ' + fmt(next[1]) : 'Closed now. Opens ' + when + ' at ' + fmt(next[1]);
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-open]'), function (el) { el.textContent = text; el.setAttribute('data-state', state); });
  Array.prototype.forEach.call(document.querySelectorAll('.hours tr[data-day]'), function (tr) {
    if (tr.getAttribute('data-day').split(',').indexOf(String(day)) > -1) tr.className = 'today';
  });
})();
