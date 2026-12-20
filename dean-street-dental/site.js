/* Dean Street Dental concept: "Open now" badge only (not motion). Kilkenny time, Mon-Fri 9.00-17.00 as published. */
(function () {
  var el = document.querySelector('[data-open]');
  if (!el || !window.Intl) return;
  try {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Dublin', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    var get = function (t) { var p = parts.filter(function (x) { return x.type === t; })[0]; return p ? p.value : ''; };
    var day = get('weekday'), mins = (+get('hour')) * 60 + (+get('minute'));
    if (['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(day) > -1 && mins >= 540 && mins < 1020) el.hidden = false;
  } catch (e) {}
})();
