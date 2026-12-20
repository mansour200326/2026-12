/* Open-now badge (not motion). Hours from their contact page: Monday to Friday 9:30 to 5:30, by appointment.
   Uses Irish time. Without JS the plain hours text still shows. */
(function () {
  var els = document.querySelectorAll('[data-open]');
  if (!els.length || !window.Intl) return;
  try {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Dublin', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    var get = function (t) { for (var i = 0; i < parts.length; i++) if (parts[i].type === t) return parts[i].value; return ''; };
    var day = get('weekday'), mins = (+get('hour')) * 60 + (+get('minute'));
    var open = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(day) > -1 && mins >= 570 && mins < 1050;
    els.forEach(function (el) {
      el.textContent = open ? 'Open now' : 'Closed now';
      if (!open) el.classList.add('shut');
      el.hidden = false;
    });
  } catch (e) {}
})();
