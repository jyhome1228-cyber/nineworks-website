/* Keep existing public case URLs compatible with the unified portfolio. */
(() => {
  'use strict';
  const cases = {
  "portfolio-fineb.html": "fineb",
  "portfolio-tne-epc.html": "tne-epc",
  "portfolio-relim.html": "relim",
  "portfolio-aesost.html": "aesost",
  "portfolio-kekomi.html": "kekomi",
  "portfolio-thomastone.html": "thomastone",
  "portfolio-recelleclore.html": "recelleclore",
  "portfolio-relim-branding.html": "relim-branding",
  "portfolio-aesost-branding.html": "aesost-branding",
  "portfolio-tythonic-industries.html": "tythonic-industries",
  "portfolio-west-bromwich-albion.html": "west-bromwich-albion",
  "portfolio-coventry-city.html": "coventry-city-fc",
  "portfolio-taepyung.html": "taepyung-branding",
  "portfolio-taepyung-system.html": "system-taepyung",
  "portfolio-laff.html": "laff",
  "portfolio-the-petrichor.html": "the-petrichor",
  "project-lorve.html": "lorve",
  "portfolio-wooje.html": "wooje-stay"
};
  const key = location.pathname.split('/').pop();
  const id = cases[key];
  if (!id) return;
  const params = new URLSearchParams(location.search);
  params.set('work', id);
  const target = new URL('/portfolio-detail.html', location.origin);
  target.search = params.toString();
  location.replace(target.href);
})();
