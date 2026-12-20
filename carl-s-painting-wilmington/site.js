/* Carl's Painting: "Open now" badge only (not motion). Hours Mon–Sat 8am–5pm, Wilmington NC time.
   The badge stays hidden without JS; the hours are always printed next to it. */
(function () {
  var el = document.querySelector('[data-open]');
  if (!el || !window.Intl) return;
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hour12: false })
      .formatToParts(new Date());
    var day = '', hr = 0;
    parts.forEach(function (p) { if (p.type === 'weekday') day = p.value; if (p.type === 'hour') hr = parseInt(p.value, 10) % 24; });
    var workday = day !== 'Sun';
    var open = workday && hr >= 8 && hr < 17;
    var label = open ? 'Open now' : (workday && hr < 8 ? 'Opens 8am today' : (day === 'Sat' || day === 'Sun' ? 'Closed now, opens 8am Mon' : 'Closed now, opens 8am'));
    if (day === 'Sat' && hr < 8) label = 'Opens 8am today';
    el.querySelector('span').textContent = label;
    el.classList.add('on');
    if (!open) el.classList.add('closed');
  } catch (e) {}
})();
