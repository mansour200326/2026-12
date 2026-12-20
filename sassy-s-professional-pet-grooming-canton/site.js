/* Sassy's concept: "open now" line and today's row in the hours timetable. No motion here (motion is shared/motion.js). */
(function () {
  var H = { 1: [8, 16], 2: [8, 16], 3: [9, 16], 4: [9, 16], 5: [9, 16], 6: [9, 16], 0: null };
  var NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var fmt = function (h) { return (h > 12 ? h - 12 : h) + (h >= 12 ? ' pm' : ' am'); };
  var now;
  try {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    now = { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday), h: +o.hour + (+o.minute) / 60 };
  } catch (e) { return; }
  if (now.d < 0) return;
  document.querySelectorAll('.tt li[data-day="' + now.d + '"]').forEach(function (li) { li.classList.add('is-today'); });
  var el = document.querySelector('[data-today]');
  if (!el) return;
  var t = H[now.d], msg, open = false;
  if (t && now.h >= t[0] && now.h < t[1]) { open = true; msg = '<b>Open now</b>, until ' + fmt(t[1]) + ' today (Canton time)'; }
  else {
    var d = now.d, i = 0;
    if (t && now.h < t[0]) msg = '<b>Closed now</b>. Opens today at ' + fmt(t[0]);
    else {
      do { d = (d + 1) % 7; i++; } while (!H[d] && i < 7);
      msg = '<b>Closed now</b>. Opens ' + (i === 1 ? 'tomorrow' : NAMES[d]) + ' at ' + fmt(H[d][0]);
    }
    msg += '. Text us any time.';
  }
  el.querySelector('span').innerHTML = msg;
  if (open) el.classList.add('open');
})();
