// Origo · Rene Origo: styrer, hvad der vises, når config.js har variant: 'ren'.
// I beta-varianten (standard) gør filen ingenting, og alt vises som før.
// Sæt et kapitel til true, når dets tekster, figurer og kilder er afklaret i rettighedsoversigten.
// Hold styr på hver ændring i oversigten, så den og denne fil siger det samme.
OB.REN = {
  kapitler: {
    // bevaegelser: false, knogler: false, skulder: false, albue: false, hofte: false, fod: false, ryg: false,
    // kredslob: false, fysiologi: false, patologi: false, fordoejelse: false
  },
  gray: false,     // Gray's Anatomy-plancher: true, når oprindelsen af filerne er tjekket
  openstax: false  // OpenStax-figurer: true, når de er tjekket mod bogens kreditliste
};
(function () {
  const C = window.OVB_CONFIG || (window.OVB_CONFIG = {}), R = OB.REN;
  if (C.variant !== 'ren') return;
  C.kpMateriale = false;
  for (const k of OB.KAPITLER) if (R.kapitler[k.id] !== true) k.skjult = true;
  for (const [id, p] of Object.entries(OB.PLANCHER)) {
    if (p.sv) continue;
    if (p.os ? !R.openstax : (!p.src && !R.gray)) delete OB.PLANCHER[id];
  }
  const skjulNav = () => document.querySelectorAll('a[href="#eksamen"]').forEach(a => a.remove());
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', skjulNav) : skjulNav();
})();
