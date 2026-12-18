/* Monterrey Café concept: open-now line and today's row in the hours table.
   Not motion (motion lives in shared/motion.js). Hours from their menu listing:
   Mon, Thu-Sun 7:30-22:00, Tue & Wed closed. Time zone: Weslaco, TX (America/Chicago). */
(function () {
  var open = { 0: 1, 1: 1, 2: 0, 3: 0, 4: 1, 5: 1, 6: 1 };
  var now;
  try {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var g = function (t) { for (var i = 0; i < p.length; i++) if (p[i].type === t) return p[i].value; };
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    now = { d: days[g('weekday')], m: (+g('hour') % 24) * 60 + +g('minute') };
  } catch (e) { return; }
  var row = document.querySelector('[data-hours] tr[data-day="' + now.d + '"]');
  if (row) row.classList.add('is-today');
  var el = document.querySelector('[data-open-status]');
  if (!el) return;
  var isOpen = open[now.d] && now.m >= 450 && now.m < 1320;
  if (isOpen) { el.textContent = 'Open now, until 10 pm'; el.classList.add('is-open'); }
  else {
    var d = now.d, label;
    if (open[d] && now.m < 450) label = 'today';
    else { do { d = (d + 1) % 7; } while (!open[d]); label = d === (now.d + 1) % 7 ? 'tomorrow' : ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d]; }
    el.textContent = 'Closed now · opens ' + label + ' at 7:30 am';
    el.classList.add('is-closed');
  }
})();
