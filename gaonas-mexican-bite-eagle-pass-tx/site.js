/* Gaona's Mexican Bite concept: "open now" line only. No motion here (motion is shared/motion.js).
   Hours from their own flyer: open Monday to Sunday 6:30-4:00, breakfast 6:30-11:00, lunch 11:00-4:00.
   Eagle Pass is on US Central time. Without JS the static line in the HTML stays. */
(function () {
  var els = document.querySelectorAll('[data-open]');
  if (!els.length || !window.Intl) return;
  var es = (document.documentElement.lang || 'en').slice(0, 2) === 'es';
  var parts;
  try {
    parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
  } catch (e) { return; }
  var h = 0, m = 0;
  parts.forEach(function (p) { if (p.type === 'hour') h = +p.value % 24; if (p.type === 'minute') m = +p.value; });
  var t = h * 60 + m, state, text;
  if (t < 390) { state = 'closed'; text = es ? 'Cerrado ahorita. Abrimos a las 6:30' : 'Closed right now. Opens at 6:30'; }
  else if (t < 660) { state = 'open'; text = es ? 'Abierto ahorita. Desayuno hasta las 11:00' : 'Open now. Breakfast until 11:00'; }
  else if (t < 960) { state = 'open'; text = es ? 'Abierto ahorita. Lunch hasta las 4:00' : 'Open now. Lunch until 4:00'; }
  else { state = 'closed'; text = es ? 'Cerrado ahorita. Abrimos mañana a las 6:30' : 'Closed right now. Opens 6:30 tomorrow'; }
  els.forEach(function (el) {
    el.setAttribute('data-state', state);
    var s = el.querySelector('span'); if (s) s.textContent = text;
  });
})();
