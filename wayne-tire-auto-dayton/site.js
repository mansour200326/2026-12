/* Wayne Tire & Auto concept: "open now" line only (not motion).
   Hours from the shop's Facebook intro: Open 8-6 Monday - Saturday. Shop time = America/New_York. */
(function () {
  var els = document.querySelectorAll('[data-open]');
  if (!els.length || !window.Intl) return;
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var get = function (t) { for (var i = 0; i < parts.length; i++) if (parts[i].type === t) return parts[i].value; return ''; };
    var day = get('weekday'), h = parseInt(get('hour'), 10) % 24, m = parseInt(get('minute'), 10);
    var mins = h * 60 + m, isSun = day === 'Sun';
    var open = !isSun && mins >= 480 && mins < 1080;
    var msg;
    if (open) msg = 'Open now in Dayton · until 6pm';
    else if (!isSun && mins < 480) msg = 'Closed right now · opens 8am today';
    else if (day === 'Sat' || isSun) msg = 'Closed right now · open Mon–Sat, 8am–6pm';
    else msg = 'Closed right now · opens 8am tomorrow';
    els.forEach(function (el) { el.textContent = msg; el.classList.toggle('is-open', open); el.hidden = false; });
  } catch (e) {}
})();
