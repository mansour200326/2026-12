/* Preston's: "Open now" badge only (no motion here; motion lives in shared/motion.js).
   Published hours: Monday-Friday 7am-5pm (shop window). Weekend hours are not published,
   so outside the weekday hours the badge simply stays hidden. */
(function () {
  var el = document.querySelector('[data-open]');
  if (!el || !window.Intl) return;
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var get = function (t) { for (var i = 0; i < parts.length; i++) if (parts[i].type === t) return parts[i].value; return ''; };
    var day = get('weekday'), mins = (+get('hour')) * 60 + (+get('minute'));
    if (['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(day) > -1 && mins >= 420 && mins < 1020) {
      el.textContent = 'Open now';
      el.hidden = false;
    }
  } catch (e) {}
})();
