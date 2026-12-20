/* Gomez Tires 3: "Open now" badge only (no motion here; motion is shared/motion.js).
   Hours from their Facebook page: Mon-Fri 9:00-17:00, Sat 9:30-15:30. Sunday closed (Birdeye). Shop time: America/Chicago. */
(function () {
  var els = document.querySelectorAll('[data-open]');
  if (!els.length || !window.Intl) return;
  var parts = {};
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
  } catch (e) { return; }
  var m = (+parts.hour % 24) * 60 + (+parts.minute), d = parts.weekday;
  var hours = { Mon: [540, 1020], Tue: [540, 1020], Wed: [540, 1020], Thu: [540, 1020], Fri: [540, 1020], Sat: [570, 930] };
  var h = hours[d], open = h && m >= h[0] && m < h[1];
  var text;
  if (open) text = 'Open now, until ' + (d === 'Sat' ? '3:30 pm' : '5:00 pm');
  else if (h && m < h[0]) text = 'Closed now, opens ' + (d === 'Sat' ? '9:30 am' : '9:00 am');
  else text = 'Closed now, opens ' + (d === 'Fri' ? 'Saturday 9:30 am' : (d === 'Sat' || d === 'Sun') ? 'Monday 9:00 am' : 'tomorrow 9:00 am');
  els.forEach(function (el) { el.textContent = text; el.classList.toggle('is-open', !!open); el.hidden = false; });
})();
