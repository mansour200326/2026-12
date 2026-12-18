/* Marina's Burrito Express: "open now" line only (no motion here; motion is shared/motion.js).
   Hours from their Facebook intro: Monday-Saturday 5am-12pm, Hobbs NM (America/Denver). */
(function () {
  var el = document.querySelector('[data-open-status]');
  if (!el || !window.Intl) return;
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var get = function (t) { return (parts.find(function (p) { return p.type === t; }) || {}).value; };
    var day = get('weekday'), h = parseInt(get('hour'), 10) % 24, m = parseInt(get('minute'), 10);
    var mins = h * 60 + m, openDay = day !== 'Sun';
    var open = openDay && mins >= 300 && mins < 720;
    var txt;
    if (open) txt = 'Open now · until 12pm';
    else if (openDay && mins < 300) txt = 'Closed now · opens 5am';
    else txt = 'Closed now · opens ' + (day === 'Sat' ? 'Monday' : 'tomorrow') + ' 5am';
    el.setAttribute('data-open', open ? 'yes' : 'no');
    el.querySelector('span').textContent = txt;
  } catch (e) {}
})();
