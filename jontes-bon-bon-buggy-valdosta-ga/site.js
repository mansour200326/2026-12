/* Jontes Bon Bon Buggy concept: one small helper, no motion in here (motion is shared/motion.js).
   The truck's Facebook post of Dec 17, 2026 says its last day at 1301 Baytree Road is Wed, Dec 23, 2026.
   After that day (Eastern time) the dated lines switch to their "after" wording, so the page never
   claims the truck is still parked there. Without JS the default wording is dated and stays true. */
(function () {
  var end = Date.parse('2026-12-24T05:00:00Z'); /* midnight after Dec 23, US Eastern (UTC-5) */
  if (isNaN(end) || Date.now() < end) return;
  var els = document.querySelectorAll('[data-after]');
  for (var i = 0; i < els.length; i++) els[i].textContent = els[i].getAttribute('data-after');
})();
