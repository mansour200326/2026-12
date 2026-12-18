/* Smash Wagon: small non-motion helper. Live "open now" badge from the posted holiday hours
   (Tue–Sat 11:00–19:30; Thu–Sat late orders 19:30–24:00), in Beaumont time (America/Chicago).
   Without JS the badge simply shows the hours. Motion lives only in shared/motion.js. */
(function () {
  var b = document.querySelector('[data-open-badge]'); if (!b) return;
  var t = b.querySelector('[data-open-text]');
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    var g = function (k) { return (parts.find(function (p) { return p.type === k; }) || {}).value; };
    var day = g('weekday'), m = (+g('hour')) * 60 + (+g('minute'));
    var openDay = ['Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(day) > -1;
    var lateDay = ['Thu', 'Fri', 'Sat'].indexOf(day) > -1;
    if (openDay && m >= 660 && m < 1170) { b.dataset.state = 'open'; t.textContent = 'Open now · till 7:30 PM'; }
    else if (lateDay && m >= 1170) { b.dataset.state = 'late'; t.textContent = 'Late orders till midnight'; }
    else { b.dataset.state = 'closed'; t.textContent = 'Closed now · Tue–Sat from 11 AM'; }
  } catch (e) {}
  var nav = document.querySelector('.nav');
  if (nav) document.documentElement.style.setProperty('--navh', nav.offsetHeight + 'px');
})();
