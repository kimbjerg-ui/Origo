// Øvebord · Hjertecyklussen. Interaktiv animation (SVG). Tegnet og programmeret til Øvebord.
// Tid t går fra 0 til 1 over én hjertecyklus (0,8 s ved puls 75). t = 0 er starten af P-takken.

const NS = 'http://www.w3.org/2000/svg';
const CYC = 0.8; // sekunder pr. cyklus ved 75 slag/min

// ---------- fysiologi: kurver ----------
function mono(k) { // monoton kubisk interpolation (Fritsch–Carlson), k = [[t, v], ...]
  const n = k.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d[i] = (k[i + 1][1] - k[i][1]) / (k[i + 1][0] - k[i][0]);
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; }
    const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
    if (s > 9) { const r = 3 / Math.sqrt(s); m[i] = r * a * d[i]; m[i + 1] = r * b * d[i]; }
  }
  return t => {
    t = ((t % 1) + 1) % 1;
    let i = 0; while (i < n - 2 && t > k[i + 1][0]) i++;
    const h = k[i + 1][0] - k[i][0], u = (t - k[i][0]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * k[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (-2 * u3 + 3 * u2) * k[i + 1][1] + (u3 - u2) * h * m[i + 1];
  };
}
const VOL = mono([[0, 110], [0.05, 111], [0.13, 118.5], [0.16, 120], [0.21, 120], [0.28, 95], [0.37, 66], [0.48, 50], [0.56, 50], [0.62, 79], [0.7, 97], [0.8, 105], [0.92, 108.5], [1, 110]]);
const PLV = mono([[0, 6], [0.06, 7], [0.12, 10], [0.16, 12], [0.185, 45], [0.21, 81], [0.25, 108], [0.31, 121], [0.4, 113], [0.47, 97], [0.505, 40], [0.54, 8], [0.56, 4], [0.62, 3], [0.8, 5], [1, 6]]);
const PAO = mono([[0, 85], [0.16, 81], [0.21, 80], [0.25, 106], [0.31, 118], [0.4, 112], [0.47, 98], [0.48, 94], [0.495, 99], [0.53, 97], [0.7, 91], [0.85, 87.5], [1, 85]]);
const PLA = mono([[0, 5], [0.085, 10], [0.15, 6], [0.19, 8], [0.26, 3], [0.4, 8], [0.53, 12], [0.6, 6], [0.66, 4], [0.85, 5], [1, 5]]);
const g = (t, c, w) => Math.exp(-((t - c) ** 2) / (2 * w * w));
const ECG = t => 0.15 * g(t, 0.045, 0.017) - 0.09 * g(t, 0.127, 0.005) + 1 * g(t, 0.142, 0.0065) - 0.26 * g(t, 0.157, 0.0065) + 0.3 * g(t, 0.405, 0.033);
const ss = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const bump = (a, b, x) => (x <= a || x >= b) ? 0 : Math.sin(Math.PI * (x - a) / (b - a));
const AV = t => t < 0.2 ? 1 - ss(0.152, 0.168, t) : ss(0.556, 0.585, t); // AV-klapper (trikuspidal, mitral)
const SL = t => t < 0.35 ? ss(0.208, 0.232, t) : 1 - ss(0.472, 0.488, t); // semilunarklapper (aorta, pulmonal)

const FASER = [
  { a: 0, b: 0.16, kort: 'Atriesystole', navn: 'Atriesystole', del: 'Slutningen af diastolen',
    tekst: 'SA-knuden har lige sendt en impuls (P-takken), og forkamrene trækker sig sammen. De presser det sidste blod ned i kamrene og står for 10–20 % af fyldningen i hvile.',
    av: 'Åbne', sl: 'Lukkede', ekg: 'P-takken', lyd: '' },
  { a: 0.16, b: 0.21, kort: 'Isovol. kontraktion', navn: 'Isovolumetrisk kontraktion', del: 'Systole',
    tekst: 'Impulsen har passeret AV-knuden og His’ bundt (QRS), og kamrene trækker sig sammen. Trykket stiger brat og smækker AV-klapperne i. Det er 1. hjertelyd. Alle fire klapper er lukkede, så blodvolumen i kamrene er uændret, mens trykket bygges op.',
    av: 'Lukkede', sl: 'Lukkede', ekg: 'Lige efter QRS', lyd: '1. hjertelyd (“lub”)' },
  { a: 0.21, b: 0.48, kort: 'Uddrivning', navn: 'Uddrivning', del: 'Systole',
    tekst: 'Når trykket i venstre ventrikel overstiger trykket i aorta (ca. 80 mmHg), åbner aortaklappen, og blodet pumpes ud. Højre ventrikel gør det samme mod truncus pulmonalis ved et langt lavere tryk (ca. 25 mmHg). Ca. 70 ml pumpes ud: slagvolumen.',
    av: 'Lukkede', sl: 'Åbne', ekg: 'ST-stykket og T-takken', lyd: '' },
  { a: 0.48, b: 0.56, kort: 'Isovol. relaksation', navn: 'Isovolumetrisk relaksation', del: 'Diastole',
    tekst: 'Kamrene slapper af efter T-takken. Trykket falder under trykket i aorta og truncus pulmonalis, blodet vil løbe tilbage og lukker aorta- og pulmonalklappen. Det er 2. hjertelyd. Igen er alle fire klapper lukkede.',
    av: 'Lukkede', sl: 'Lukkede', ekg: 'Efter T-takken', lyd: '2. hjertelyd (“dub”)' },
  { a: 0.56, b: 0.75, kort: 'Hurtig fyldning', navn: 'Hurtig fyldning', del: 'Diastole',
    tekst: 'Når trykket i kamrene falder under trykket i forkamrene, åbner AV-klapperne. Blodet, der har samlet sig i forkamrene under systolen, strømmer ned i kamrene. Det meste af fyldningen sker her, uden at forkamrene trækker sig sammen.',
    av: 'Åbne', sl: 'Lukkede', ekg: 'Grundlinjen', lyd: '' },
  { a: 0.75, b: 1, kort: 'Diastase', navn: 'Langsom fyldning (diastase)', del: 'Diastole',
    tekst: 'Blodet siver roligt videre fra venerne gennem forkamrene til kamrene. Ved høj puls er det især denne fase, der bliver kortere, så der er mindre tid til fyldning.',
    av: 'Åbne', sl: 'Lukkede', ekg: 'Grundlinjen', lyd: '' }
];
const faseAf = t => FASER.findIndex(f => t >= f.a && t < f.b);

// ---------- tegning ----------
const HEART = `
<defs>
  <linearGradient id="hzMyo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d07078"/><stop offset=".55" stop-color="#a8434e"/><stop offset="1" stop-color="#6e2430"/></linearGradient>
  <radialGradient id="hzBlue" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#6d8fe8"/><stop offset="1" stop-color="#2b3d8c"/></radialGradient>
  <radialGradient id="hzRed" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#f36a58"/><stop offset="1" stop-color="#a11f2a"/></radialGradient>
  <radialGradient id="hzWave"><stop offset="0" stop-color="#ffe08a" stop-opacity="0"/><stop offset=".72" stop-color="#ffe08a" stop-opacity=".05"/><stop offset=".92" stop-color="#ffd25e" stop-opacity=".75"/><stop offset="1" stop-color="#ffd25e" stop-opacity="0"/></radialGradient>
  <filter id="hzGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="hzSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
  <clipPath id="hzClipA"><path d="M110,180 C110,140 150,122 190,130 C225,138 238,170 236,205 C234,250 222,290 205,298 L125,298 C105,280 104,230 110,180 Z"/><path d="M365,195 C362,160 390,138 430,140 C470,142 498,165 498,200 C498,240 485,282 470,292 L392,292 C374,278 366,235 365,195 Z"/></clipPath>
  <clipPath id="hzClipV"><path d="M100,300 L506,296 C522,345 506,410 472,455 C447,490 420,516 398,520 C368,522 328,500 288,480 C218,450 140,410 112,362 C102,342 98,318 100,300 Z"/></clipPath>
</defs>
<ellipse cx="300" cy="470" rx="230" ry="40" fill="#000" opacity=".28" filter="url(#hzSoft)"/>

<!-- vener bag hjertet -->
<g class="hz-ves"><path d="M58,560 C58,430 80,335 140,262" class="v-out-b"/><path d="M58,560 C58,430 80,335 140,262" class="v-in-b"/></g>

<!-- forkamre -->
<g id="hzRA"><path class="hz-atr" fill="url(#hzBlue)" d="M110,180 C110,140 150,122 190,130 C225,138 238,170 236,205 C234,250 222,290 205,298 L125,298 C105,280 104,230 110,180 Z"/></g>
<g id="hzLA"><path class="hz-atr" fill="url(#hzRed)" d="M365,195 C362,160 390,138 430,140 C470,142 498,165 498,200 C498,240 485,282 470,292 L392,292 C374,278 366,235 365,195 Z"/></g>
<g clip-path="url(#hzClipA)" class="hz-el"><circle id="hzWaveRA" cx="190" cy="148" r="0" fill="url(#hzWave)"/><circle id="hzWaveLA" cx="372" cy="200" r="0" fill="url(#hzWave)"/></g>

<!-- kamre -->
<g id="hzVen">
  <path id="hzOuter" fill="url(#hzMyo)" stroke="#5a1c26" stroke-width="2" d="M100,300 L506,296 C522,345 506,410 472,455 C447,490 420,516 398,520 C368,522 328,500 288,480 C218,450 140,410 112,362 C102,342 98,318 100,300 Z"/>
  <path id="hzDep" clip-path="url(#hzClipV)" fill="#ffd25e" opacity="0" d="M100,300 L506,296 C522,345 506,410 472,455 C447,490 420,516 398,520 C368,522 328,500 288,480 C218,450 140,410 112,362 C102,342 98,318 100,300 Z"/>
  <path d="M150,330 C170,360 200,385 240,405" stroke="#ffffff" stroke-opacity=".08" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path id="hzRV" fill="url(#hzBlue)" stroke="#5a1c26" stroke-width="1.5" d="M116,306 L284,306 C288,350 286,400 279,440 C250,442 200,424 164,400 C134,378 116,346 116,306 Z"/>
  <path id="hzLV" fill="url(#hzRed)" stroke="#5a1c26" stroke-width="1.5" d="M306,304 L486,302 C492,345 482,398 456,438 C434,470 412,486 397,488 C372,486 342,466 320,436 C307,408 301,352 306,304 Z"/>
</g>

<!-- store kar -->
<g class="hz-ves">
  <path d="M260,140 C270,104 330,100 420,108 L470,110" class="b-out"/><path d="M260,140 C270,104 330,100 420,108 L470,110" class="b-in"/>
  <path d="M259,322 L259,140 C259,98 220,88 160,88 L100,88" class="b-out"/><path d="M259,322 L259,140 C259,98 220,88 160,88 L100,88" class="b-in"/>
  <path d="M165,0 L165,170" class="b-out"/><path d="M165,0 L165,170" class="b-in"/>
  <path d="M582,168 L480,190" class="r-out t"/><path d="M582,168 L480,190" class="r-in t"/>
  <path d="M582,244 L482,226" class="r-out t"/><path d="M582,244 L482,226" class="r-in t"/>
  <path d="M362,50 L356,8 M392,44 L394,2 M424,48 L434,8" class="r-out s"/><path d="M362,50 L356,8 M392,44 L394,2 M424,48 L434,8" class="r-in s"/>
  <path d="M325,320 L325,130 C325,74 352,48 396,46 C444,44 472,64 492,90" class="r-out"/><path d="M325,320 L325,130 C325,74 352,48 396,46 C444,44 472,64 492,90" class="r-in"/>
</g>

<!-- ledningssystem -->
<g class="hz-el">
  <path class="hz-cond" d="M190,146 C214,190 232,240 230,290 M230,290 L292,318 M292,318 C296,370 312,430 360,470 C430,482 482,420 498,332 M292,318 C286,368 272,416 242,434 C184,420 128,372 114,322"/>
  <path id="hzI1" class="hz-imp" d="M190,146 C214,190 232,240 230,290"/>
  <path id="hzI2" class="hz-imp" d="M230,290 L292,318 C296,370 312,430 360,470 C430,482 482,420 498,332"/>
  <path id="hzI3" class="hz-imp" d="M292,318 C286,368 272,416 242,434 C184,420 128,372 114,322"/>
  <circle id="hzSA" cx="190" cy="146" r="7" class="hz-node"/><circle id="hzAVn" cx="230" cy="290" r="6" class="hz-node"/>
</g>

<!-- klapper -->
<g class="hz-valves">
  <line id="vT1"/><line id="vT2"/><line id="vM1"/><line id="vM2"/><line id="vP1"/><line id="vP2"/><line id="vA1"/><line id="vA2"/>
</g>
<g id="hzRings"></g>
<g id="hzPart"></g>

<!-- navne -->
<g class="hz-lab">
  <text x="172" y="222" class="in">Højre<tspan x="172" dy="15">atrium</tspan></text>
  <text x="442" y="232" class="in">Venstre<tspan x="442" dy="15">atrium</tspan></text>
  <text x="190" y="368" class="in">Højre<tspan x="190" dy="15">ventrikel</tspan></text>
  <text x="408" y="396" class="in">Venstre<tspan x="408" dy="15">ventrikel</tspan></text>
  <text x="180" y="20" class="out" text-anchor="start">V. cava superior</text>
  <text x="70" y="548" class="out" text-anchor="start">V. cava inferior</text>
  <text x="596" y="150" class="out" text-anchor="end">Vv. pulmonales</text>
  <text x="503" y="102" class="out" text-anchor="start">Aorta</text>
  <text x="18" y="72" class="out" text-anchor="start">A. pulmonalis</text>
  <g class="hz-leg"><circle cx="440" cy="530" r="5" fill="#5d82e6"/><text x="450" y="534">Iltfattigt blod</text><circle cx="440" cy="550" r="5" fill="#ef5a4a"/><text x="450" y="554">Iltrigt blod</text></g>
  <text x="170" y="324" class="v" text-anchor="middle">Trikuspidalklap</text>
  <text x="438" y="321" class="v" text-anchor="middle">Mitralklap</text>
  <text x="236" y="194" class="v" text-anchor="end">Pulmonalklap</text>
  <text x="350" y="204" class="v" text-anchor="start">Aortaklap</text>
  <g class="hz-el"><text x="200" y="140" class="v gold" text-anchor="start">SA-knude</text><text x="222" y="282" class="v gold" text-anchor="end">AV-knude</text><text x="300" y="350" class="v gold" text-anchor="start">His’ bundt</text></g>
</g>
<g id="hzSound" opacity="0"><rect x="0" y="0" width="10" height="10" rx="12"/><text></text></g>
`;

// Blodets veje. Hver strøm har en sti, en farve og hvornår den løber.
const STROMME = [ // rate = partikler pr. cyklus, v = andel af stien pr. cyklus
  { d: 'M165,0 L165,195', c: 'b', on: () => 1, rate: 26, v: 1.3 },
  { d: 'M58,560 C58,430 80,335 140,262 L160,240', c: 'b', on: () => 1, rate: 18, v: 1.1 },
  { d: 'M172,222 L170,300 C170,340 186,368 206,388', c: 'b', on: t => AV(t), rate: 60, v: t => t < 0.2 ? 3 : 1.3 + 2.6 * bump(0.55, 0.78, t) },
  { d: 'M212,400 C236,384 259,356 259,322 L259,140 C259,98 220,88 160,88 L96,88', c: 'b', on: t => SL(t), rate: 75, v: t => 3.2 + 2 * bump(0.2, 0.45, t) },
  { d: 'M212,400 C236,384 259,356 259,322 L259,140 C270,104 330,100 420,108 L474,110', c: 'b', on: t => SL(t), rate: 65, v: t => 3.2 + 2 * bump(0.2, 0.45, t) },
  { d: 'M584,168 L462,195', c: 'r', on: () => 1, rate: 20, v: 1.3 },
  { d: 'M584,244 L462,222', c: 'r', on: () => 1, rate: 20, v: 1.3 },
  { d: 'M438,226 L436,298 C434,348 420,386 402,412', c: 'r', on: t => AV(t), rate: 60, v: t => t < 0.2 ? 3 : 1.3 + 2.6 * bump(0.55, 0.78, t) },
  { d: 'M394,428 C364,410 325,372 325,320 L325,130 C325,74 352,48 396,46 C444,44 472,64 496,94', c: 'r', on: t => SL(t), rate: 130, v: t => 3.4 + 2.2 * bump(0.2, 0.45, t) }
];

const CSS = `
.hz{--hz-b:#5d82e6;--hz-r:#ef5a4a}
.hz-top{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:0;border-bottom:1px solid var(--line)}
.hz-stage{position:relative;padding:10px 6px 0;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 45%,color-mix(in srgb,var(--s2) 85%,transparent),transparent 70%)}
.hz-stage svg{width:100%;max-height:min(62vh,540px);display:block;overflow:visible}
.hz-side{border-left:1px solid var(--line);padding:22px 22px 18px;display:flex;flex-direction:column;gap:14px;min-width:0}
.hz-kick{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);font-weight:600;display:flex;gap:8px;align-items:center}
.hz-kick b{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--acc);color:var(--on-acc);font-size:12px;letter-spacing:0}
.hz-side h3{font-family:var(--serif);font-size:clamp(22px,2.4vw,28px);line-height:1.1;margin:0;font-weight:600}
.hz-side p{margin:0;color:var(--ink2);line-height:1.55;font-size:15px}
.hz-facts{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;font-size:14px;margin:0}
.hz-facts dt{color:var(--mut)}.hz-facts dd{margin:0;font-weight:600}
.hz-facts .o{color:var(--acc-ink)}.hz-facts .c{color:var(--warn)}
.hz-live{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:auto}
.hz-live div{background:var(--s2);border-radius:12px;padding:9px 10px;min-width:0}
.hz-live span{display:block;font-size:11px;color:var(--mut);line-height:1.25}
.hz-live b{font-size:20px;font-variant-numeric:tabular-nums;font-weight:600}.hz-live small{font-size:11px;color:var(--mut);margin-left:2px}
.hz-graph{padding:6px 10px 0;cursor:ew-resize;touch-action:none;user-select:none}
.hz-graph svg{width:100%;display:block}
.hz-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:10px 12px;border-top:1px solid var(--line)}
.hz-bar .play{all:unset;cursor:pointer;width:44px;height:44px;border-radius:50%;background:var(--acc);color:var(--on-acc);display:grid;place-items:center}
.hz-bar .play:focus-visible,.hz-bar .pill:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.hz-bar .sep{width:1px;height:26px;background:var(--line);margin:0 4px}
.hz-bar .time{margin-left:auto;font-size:13px;color:var(--mut);font-variant-numeric:tabular-nums}
.hz svg text{font-family:var(--sans)}
.hz-lab .in{fill:#fff;fill-opacity:.92;font-size:14px;font-weight:600;text-anchor:middle;paint-order:stroke;stroke:#000;stroke-opacity:.25;stroke-width:3px}
.hz-lab .out{fill:var(--ink2);font-size:13px}
.hz-leg text{fill:var(--mut);font-size:12px}
.hz-lab .v{fill:#fff;fill-opacity:.82;font-size:11px;font-style:italic;paint-order:stroke;stroke:#000;stroke-opacity:.3;stroke-width:3px}
.hz-lab .gold{fill:#ffd25e;fill-opacity:1;font-style:normal;font-weight:600;stroke-opacity:.5}
.hz-atr{stroke:url(#hzMyo);stroke-width:11;stroke-linejoin:round}
.hz-ves path{fill:none;stroke-linecap:butt}
.hz-ves .b-out,.hz-ves .v-out-b{stroke:#1f2c66;stroke-width:38}.hz-ves .b-in,.hz-ves .v-in-b{stroke:#4766c9;stroke-width:31}
.hz-ves .r-out{stroke:#6e1720;stroke-width:38}.hz-ves .r-in{stroke:#d63b35;stroke-width:31}
.hz-ves .t{stroke-width:24}.hz-ves .r-in.t{stroke-width:18}
.hz-ves .s{stroke-width:14}.hz-ves .r-in.s{stroke-width:9}
.hz-valves line{stroke:#f7f0e4;stroke-width:5;stroke-linecap:round;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.5))}
.hz-cond{fill:none;stroke:#e7b940;stroke-opacity:.45;stroke-width:3;stroke-linecap:round;stroke-dasharray:1 6}
.hz-imp{fill:none;stroke:#ffe9a6;stroke-width:5;stroke-linecap:round;filter:url(#hzGlow)}
.hz-node{fill:#ffd25e;stroke:#7a5300;stroke-width:1.5}
#hzRings circle{fill:none;stroke:#fff}
#hzSound rect{fill:var(--acc)}#hzSound text{fill:var(--on-acc);font-weight:700;font-size:15px;text-anchor:middle}
.hz[data-el=off] .hz-el{display:none}.hz[data-lab=off] .hz-lab{display:none}.hz[data-flow=off] #hzPart{display:none}
.hz-g .ax{stroke:var(--line);stroke-width:1}.hz-g .grid{stroke:var(--line);stroke-width:1;stroke-dasharray:2 5}
.hz-g text{font-size:13px;fill:var(--mut)}.hz-g .rt{font-size:12.5px;font-weight:600}
.hz-g .band text{font-size:12px;font-weight:600;fill:var(--ink2);text-anchor:middle}
.hz-g .band rect{fill:var(--s2)}.hz-g .band rect.on{fill:var(--acc)}.hz-g .band text.on{fill:var(--on-acc)}
.hz-g .curve{fill:none;stroke-width:2.6;stroke-linejoin:round}
.hz-g .cur{stroke:var(--ink);stroke-width:1.5}
.hz-g .tk{font-size:11px}.hz-g .tk2{font-size:12px}.hz-g.sm text{font-size:17px}.hz-g.sm .tk{font-size:14px}.hz-g.sm .tk2{font-size:15px}.hz-g.sm .rt{font-size:16px}.hz-g.sm .band text{font-size:15px}.hz-g.sm .snd{font-size:15px}
.hz-g .snd{fill:var(--acc-ink);font-weight:700;font-size:12px}
@media (max-width:820px){.hz-top{grid-template-columns:1fr}.hz-side{border-left:0;border-top:1px solid var(--line)}.hz-live b{font-size:17px}}
`;

function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent && parent.appendChild(e); return e; }

export function mount(host) {
  host.innerHTML = '';
  const root = document.createElement('div'); host.appendChild(root);
  if (!document.getElementById('hzCss')) { const s = document.createElement('style'); s.id = 'hzCss'; s.textContent = CSS; document.head.appendChild(s); }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.innerHTML = `<div class="hz" data-el="on" data-lab="on" data-flow="on">
    <div class="hz-top">
      <div class="hz-stage"><svg viewBox="0 0 600 562" role="img" aria-label="Animation af hjertet set forfra i snit. Blåt blod i højre side, rødt i venstre side.">${HEART}</svg></div>
      <div class="hz-side" aria-live="polite">
        <div class="hz-kick"><b id="hzNr">1</b><span id="hzDel"></span></div>
        <h3 id="hzNavn"></h3>
        <p id="hzTekst"></p>
        <dl class="hz-facts"><dt>AV-klapper</dt><dd id="hzAV"></dd><dt>Aorta- og pulmonalklap</dt><dd id="hzSL"></dd><dt>EKG</dt><dd id="hzEKG"></dd><dt>Hjertelyd</dt><dd id="hzLyd"></dd></dl>
        <div class="hz-live"><div><span>Tryk i v. ventrikel</span><b id="hzP">0</b><small>mmHg</small></div><div><span>Tryk i aorta</span><b id="hzPa">0</b><small>mmHg</small></div><div><span>Volumen i v. ventrikel</span><b id="hzV">0</b><small>ml</small></div></div>
      </div>
    </div>
    <div class="hz-graph" title="Træk for at spole"><svg class="hz-g" aria-label="Wiggers-diagram: tryk, volumen og EKG gennem én hjertecyklus"></svg></div>
    <div class="hz-bar">
      <button class="play" id="hzPlay" aria-label="Pause"></button>
      <button class="pill" id="hzPrev" aria-label="Forrige fase">← Fase</button><button class="pill" id="hzNext" aria-label="Næste fase">Fase →</button>
      <span class="sep"></span>
      <button class="pill" data-sp="0.12">Langsomt</button><button class="pill" data-sp="0.3">Mellem</button><button class="pill" data-sp="1">Rigtig fart</button>
      <span class="sep"></span>
      <button class="pill" data-tg="flow" aria-pressed="true">Blodstrøm</button><button class="pill" data-tg="el" aria-pressed="true">El-system</button><button class="pill" data-tg="lab" aria-pressed="true">Navne</button><button class="pill" data-tg="snd" aria-pressed="false">Lyd</button>
      <span class="time" id="hzTime"></span>
    </div></div>`;
  const hz = root.querySelector('.hz'), svg = root.querySelector('.hz-stage svg'), G = root.querySelector('.hz-g');
  const $ = s => root.querySelector(s);

  // ---------- Wiggers-diagram ----------
  const small = root.clientWidth < 640, W = small ? 560 : 1000;
  G.setAttribute('viewBox', `0 0 ${W} 360`); G.classList.toggle('sm', small);
  const X0 = small ? 74 : 112, X1 = W - 10, X = t => X0 + t * (X1 - X0);
  const PY = p => 196 - p * 1.25, VY = v => 290 - (v - 40) * 0.62, EY = e => 334 - e * 40;
  const path = (f, Y, n = 400) => { let d = ''; for (let i = 0; i <= n; i++) { const t = i / n; d += (i ? 'L' : 'M') + X(t).toFixed(1) + ',' + Y(f(t)).toFixed(1); } return d; };
  let gs = `<g class="band">`;
  FASER.forEach((f, i) => { gs += `<rect data-f="${i}" x="${X(f.a) + 1}" y="0" width="${X(f.b) - X(f.a) - 2}" height="26" rx="6"/><text data-f="${i}" x="${(X(f.a) + X(f.b)) / 2}" y="17.5">${X(f.b) - X(f.a) > (small ? 125 : 120) ? f.kort : i + 1}</text>`; });
  gs += `</g>`;
  FASER.forEach((f, i) => { if (i) gs += `<line class="grid" x1="${X(f.a)}" x2="${X(f.a)}" y1="32" y2="356"/>`; });
  gs += `<text x="0" y="48">Tryk</text>${small ? '' : '<text x="0" y="64" class="tk">mmHg</text>'}`;
  [0, 40, 80, 120].forEach(p => gs += `<line class="grid" x1="${X0}" x2="${X1}" y1="${PY(p)}" y2="${PY(p)}"/><text x="${X0 - 8}" y="${PY(p) + 4}" text-anchor="end" class="tk">${p}</text>`);
  gs += `<path class="curve" stroke="#ef5a4a" d="${path(PAO, PY)}"/><path class="curve" stroke="#e7b940" stroke-dasharray="5 4" d="${path(PLA, PY)}"/><path class="curve" stroke="var(--ink)" d="${path(PLV, PY)}"/>`;
  gs += `<text class="rt" x="${X(0.205)}" y="${PY(100)}" text-anchor="end" style="fill:var(--ink)">${small ? 'V. ventrikel' : 'Venstre ventrikel'}</text><text class="rt" x="${X(0.58)}" y="${PY(104)}" style="fill:#ef5a4a">Aorta</text><text class="rt" x="${X1}" y="${PY(16)}" text-anchor="end" style="fill:#e7b940">${small ? 'V. atrium' : 'Venstre atrium'}</text>`;
  gs += small ? `<text x="0" y="${VY(100)}">Vol.</text>` : `<text x="0" y="${VY(100)}">Volumen</text><text x="0" y="${VY(100) + 16}" class="tk">ml</text>`;
  [50, 120].forEach(v => gs += `<line class="grid" x1="${X0}" x2="${X1}" y1="${VY(v)}" y2="${VY(v)}"/><text x="${X0 - 8}" y="${VY(v) + 4}" text-anchor="end" class="tk">${v}</text>`);
  gs += `<path class="curve" stroke="var(--acc-ink)" d="${path(VOL, VY)}"/>`;
  gs += `<text x="0" y="${EY(0.2)}">EKG</text><path class="curve" stroke="var(--ink2)" stroke-width="2" d="${path(ECG, EY, 700)}"/>`;
  gs += `<text class="snd" x="${X(0.16)}" y="${VY(130) - 2}" text-anchor="middle">1. lyd</text><text class="snd" x="${X(0.485)}" y="${VY(130) - 2}" text-anchor="middle">2. lyd</text>`;
  gs += `<text x="${X(0.045)}" y="${EY(0.15) - 8}" text-anchor="middle" class="tk2">P</text><text x="${X(0.142) + 14}" y="${EY(0.9)}" class="tk2">QRS</text><text x="${X(0.405)}" y="${EY(0.3) - 8}" text-anchor="middle" class="tk2">T</text>`;
  gs += `<line class="cur" id="gCur" y1="30" y2="356"/><circle id="gD1" r="5" fill="var(--ink)"/><circle id="gD2" r="5" fill="#ef5a4a"/><circle id="gD3" r="5" fill="var(--acc-ink)"/><circle id="gD4" r="4" fill="var(--ink2)"/>`;
  G.innerHTML = gs;
  const bandR = [...G.querySelectorAll('.band rect')], bandT = [...G.querySelectorAll('.band text')];

  // ---------- elementer ----------
  const q = id => svg.querySelector('#' + id);
  const RA = q('hzRA'), LA = q('hzLA'), RV = q('hzRV'), LV = q('hzLV'), OUT = q('hzOuter'), DEP = q('hzDep');
  const waveRA = q('hzWaveRA'), waveLA = q('hzWaveLA'), I1 = q('hzI1'), I2 = q('hzI2'), I3 = q('hzI3'), SA = q('hzSA'), AVn = q('hzAVn');
  const imp = [I1, I2, I3].map(p => { const L = p.getTotalLength(); p.style.strokeDasharray = `46 ${L + 60}`; return { p, L }; });
  const sc = (cx, cy, sx, sy) => `translate(${cx} ${cy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})`;
  const valve = (id, hx, hy, len, ang) => { const l = q(id), r = ang * Math.PI / 180; l.setAttribute('x1', hx); l.setAttribute('y1', hy); l.setAttribute('x2', hx + len * Math.cos(r)); l.setAttribute('y2', hy + len * Math.sin(r)); };
  const rings = q('hzRings'), snd = q('hzSound'), sndR = snd.querySelector('rect'), sndT = snd.querySelector('text');

  // partikler
  const pg = q('hzPart');
  const strm = STROMME.map(s => { const p = el('path', { d: s.d }); svg.appendChild(p); p.style.display = 'none'; const L = p.getTotalLength(); const pts = []; for (let i = 0; i <= 200; i++) { const q = p.getPointAtLength(L * i / 200); pts.push([q.x, q.y]); } p.remove(); return { ...s, L, pts, acc: Math.random() }; });
  const POOL = 170, parts = [];
  for (let i = 0; i < POOL; i++) parts.push({ e: el('circle', { r: 3.3, fill: '#fff', opacity: 0 }, pg), live: false });
  const at = (s, u) => { const f = Math.min(200, Math.max(0, u * 200)), i = Math.floor(f), k = f - i, a = s.pts[i], b = s.pts[Math.min(200, i + 1)]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };

  // ---------- tilstand ----------
  let t = reduce ? 0.3 : 0.02, playing = !reduce, speed = 0.12, last = performance.now(), raf = 0, fase = -1, prevT = t;
  let audio = null, sound = false;
  function thump(f) {
    if (!sound) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const o = audio.createOscillator(), gn = audio.createGain(), n = audio.currentTime;
      o.type = 'sine'; o.frequency.setValueAtTime(f, n); o.frequency.exponentialRampToValueAtTime(f * 0.55, n + 0.12);
      gn.gain.setValueAtTime(0.0001, n); gn.gain.exponentialRampToValueAtTime(0.7, n + 0.012); gn.gain.exponentialRampToValueAtTime(0.0001, n + (f < 60 ? 0.16 : 0.11));
      o.connect(gn).connect(audio.destination); o.start(n); o.stop(n + 0.2);
    } catch (e) { }
  }
  function ring(x, y, label, lx, ly) {
    const c = el('circle', { cx: x, cy: y, r: 6 }, rings); c._b = performance.now();
    if (label) { sndT.textContent = label; sndT.setAttribute('x', lx); sndT.setAttribute('y', ly + 5); sndR.setAttribute('x', lx - 30); sndR.setAttribute('y', ly - 14); sndR.setAttribute('width', 60); sndR.setAttribute('height', 26); snd._b = performance.now(); }
  }
  const crossed = (a, b, x) => a <= b ? (x > a && x <= b) : (x > a || x <= b);

  function draw(dt) {
    // kamre og forkamre
    const k = (VOL(t) - 50) / 70;
    RV.setAttribute('transform', sc(200, 306, 0.8 + 0.2 * k, 0.7 + 0.3 * k));
    LV.setAttribute('transform', sc(396, 303, 0.8 + 0.2 * k, 0.72 + 0.28 * k));
    OUT.setAttribute('transform', sc(300, 298, 0.955 + 0.045 * k, 0.93 + 0.07 * k));
    DEP.setAttribute('transform', OUT.getAttribute('transform'));
    const fill = ss(0.2, 0.54, t) * (1 - ss(0.56, 0.68, t));
    const sa = 1 - 0.11 * bump(0.035, 0.165, t) + 0.045 * fill;
    RA.setAttribute('transform', sc(172, 298, sa, sa)); LA.setAttribute('transform', sc(432, 292, sa, sa));
    // klapper
    const av = AV(t), sl = SL(t);
    valve('vT1', 128, 301, 42, -8 + 80 * av); valve('vT2', 212, 301, 42, 188 - 80 * av);
    valve('vM1', 398, 298, 40, -8 + 80 * av); valve('vM2', 478, 298, 40, 188 - 80 * av);
    valve('vP1', 244, 190, 16, 24 - 112 * sl); valve('vP2', 274, 190, 16, 156 + 112 * sl);
    valve('vA1', 310, 200, 16, 24 - 112 * sl); valve('vA2', 340, 200, 16, 156 + 112 * sl);
    // el
    const eRA = ss(0, 0.085, t), eLA = ss(0.015, 0.095, t);
    waveRA.setAttribute('r', 10 + 190 * eRA); waveRA.setAttribute('opacity', t < 0.13 ? 1 - ss(0.07, 0.12, t) : 0);
    waveLA.setAttribute('r', 10 + 170 * eLA); waveLA.setAttribute('opacity', t < 0.13 && t > 0.015 ? 1 - ss(0.08, 0.125, t) : 0);
    const seg = (o, a, b) => { const u = (t - a) / (b - a); o.p.style.strokeDashoffset = 46 - u * (o.L + 46); o.p.style.opacity = u > 0 && u < 1 ? 1 : 0; };
    seg(imp[0], 0.0, 0.07); seg(imp[1], 0.075, 0.165); seg(imp[2], 0.105, 0.16);
    const slow = t > 0.07 && t < 0.115; // AV-knudens forsinkelse
    SA.setAttribute('r', 7 + 5 * bump(0, 0.04, t)); SA.style.filter = t < 0.04 ? 'url(#hzGlow)' : '';
    AVn.setAttribute('r', 6 + (slow ? 2.5 + 1.5 * Math.sin(t * 400) : 0)); AVn.style.filter = (slow || (t > 0.06 && t < 0.13)) ? 'url(#hzGlow)' : '';
    DEP.setAttribute('opacity', (0.32 * ss(0.125, 0.165, t) * (1 - ss(0.18, 0.32, t)) + 0.08 * bump(0.37, 0.46, t)).toFixed(3));
    // ringe og lyd ved klaplukning
    if (dt > 0) {
      if (crossed(prevT, t, 0.162)) { ring(170, 301, '', 0, 0); ring(438, 298, 'LUB', 300, 262); thump(46); }
      if (crossed(prevT, t, 0.482)) { ring(259, 190, '', 0, 0); ring(325, 200, 'DUB', 292, 240); thump(72); }
    }
    const now = performance.now();
    [...rings.children].forEach(c => { const a = (now - c._b) / 700; if (a >= 1) c.remove(); else { c.setAttribute('r', 6 + 34 * a); c.setAttribute('stroke-opacity', 0.8 * (1 - a)); c.setAttribute('stroke-width', 3 * (1 - a) + 0.5); } });
    const sa2 = snd._b ? (now - snd._b) / 900 : 1; snd.setAttribute('opacity', sa2 < 1 ? Math.min(1, 4 * (1 - sa2)) : 0);
    // partikler
    if (hz.dataset.flow !== 'off') {
      strm.forEach((s, si) => {
        const on = s.on(t);
        if (dt > 0 && on > 0.5) { s.acc += dt * s.rate * on; while (s.acc >= 1) { s.acc -= 1; const p = parts.find(p => !p.live); if (!p) break; Object.assign(p, { live: true, s: si, u: Math.random() * 0.04, a: 0, j: (Math.random() - 0.5) * 9 }); p.e.setAttribute('fill', s.c === 'b' ? '#b9cbff' : '#ffc2b3'); } }
      });
      parts.forEach(p => {
        if (!p.live) return;
        const s = strm[p.s], on = s.on(t), v = (typeof s.v === 'function' ? s.v(t) : s.v);
        p.u += dt * v * 0.9 * (on > 0.5 ? 1 : 0.15);
        p.a = on > 0.5 ? Math.min(1, p.a + dt * 25) : p.a - dt * 20;
        const end = p.u > 0.92 ? (1 - p.u) / 0.08 : 1;
        if (p.u >= 1 || p.a <= 0) { p.live = false; p.e.setAttribute('opacity', 0); return; }
        const [x, y] = at(s, p.u), [x2, y2] = at(s, Math.min(1, p.u + 0.01)), dx = x2 - x, dy = y2 - y, n = Math.hypot(dx, dy) || 1;
        p.e.setAttribute('cx', (x - dy / n * p.j).toFixed(1)); p.e.setAttribute('cy', (y + dx / n * p.j).toFixed(1));
        p.e.setAttribute('opacity', (0.85 * Math.max(0, p.a) * end).toFixed(2));
      });
    }
    // graf
    const cx = X(t); G.querySelector('#gCur').setAttribute('x1', cx); G.querySelector('#gCur').setAttribute('x2', cx);
    [['gD1', PY(PLV(t))], ['gD2', PY(PAO(t))], ['gD3', VY(VOL(t))], ['gD4', EY(ECG(t))]].forEach(([id, y]) => { const c = G.querySelector('#' + id); c.setAttribute('cx', cx); c.setAttribute('cy', y); });
    $('#hzP').textContent = Math.round(PLV(t)); $('#hzPa').textContent = Math.round(PAO(t)); $('#hzV').textContent = Math.round(VOL(t));
    $('#hzTime').textContent = `${(t * CYC).toFixed(2).replace('.', ',')} s af 0,80 s · puls 75`;
    const f = faseAf(t);
    if (f !== fase) {
      fase = f; const F = FASER[f];
      $('#hzNr').textContent = f + 1; $('#hzDel').textContent = `Fase ${f + 1} af 6 · ${F.del}`; $('#hzNavn').textContent = F.navn; $('#hzTekst').textContent = F.tekst;
      $('#hzAV').innerHTML = `<span class="${F.av === 'Åbne' ? 'o' : 'c'}">${F.av}</span>`; $('#hzSL').innerHTML = `<span class="${F.sl === 'Åbne' ? 'o' : 'c'}">${F.sl}</span>`;
      $('#hzEKG').textContent = F.ekg; $('#hzLyd').textContent = F.lyd || '–';
      bandR.forEach((r, i) => r.classList.toggle('on', i === f)); bandT.forEach((r, i) => r.classList.toggle('on', i === f));
    }
    prevT = t;
  }

  function loop(now) {
    if (!root.isConnected) { stop(); return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (playing) t = (t + dt * speed / CYC) % 1;
    draw(playing ? dt * speed / CYC : 0);
    raf = requestAnimationFrame(loop);
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; document.removeEventListener('visibilitychange', vis); try { audio && audio.close(); } catch (e) { } }
  function vis() { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }
  document.addEventListener('visibilitychange', vis);

  // ---------- betjening ----------
  const playB = $('#hzPlay');
  const icon = () => { playB.innerHTML = playing ? '<svg width="16" height="16" viewBox="0 0 16 16"><rect x="3" y="2" width="3.6" height="12" rx="1" fill="currentColor"/><rect x="9.4" y="2" width="3.6" height="12" rx="1" fill="currentColor"/></svg>' : '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 2.2v11.6c0 .6.7 1 1.2.7l9-5.8c.5-.3.5-1 0-1.3l-9-5.8C4.7 1.2 4 1.6 4 2.2z" fill="currentColor"/></svg>'; playB.setAttribute('aria-label', playing ? 'Pause' : 'Afspil'); };
  const setSpeed = v => { speed = v; root.querySelectorAll('[data-sp]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.sp === v)); };
  const go = i => { i = (i + 6) % 6; playing = false; icon(); const F = FASER[i]; t = F.a + Math.min(0.03, (F.b - F.a) * 0.35); prevT = t; draw(0); };
  playB.onclick = () => { playing = !playing; icon(); last = performance.now(); };
  $('#hzPrev').onclick = () => go((t - FASER[faseAf(t)].a < 0.02 ? faseAf(t) - 1 : faseAf(t)));
  $('#hzNext').onclick = () => go(faseAf(t) + 1);
  root.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => setSpeed(+b.dataset.sp));
  root.querySelectorAll('[data-tg]').forEach(b => b.onclick = () => {
    const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
    if (b.dataset.tg === 'snd') { sound = on; if (on) thump(46); } else hz.dataset[b.dataset.tg] = on ? 'on' : 'off';
  });
  G.addEventListener('click', e => { const r = e.target.closest('[data-f]'); if (r) go(+r.dataset.f); });
  const gw = $('.hz-graph');
  const scrub = e => { const r = G.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W; t = Math.min(0.999, Math.max(0, (x - X0) / (X1 - X0))); prevT = t; playing = false; icon(); draw(0); };
  gw.addEventListener('pointerdown', e => { if (e.target.closest('[data-f]')) return; gw.setPointerCapture(e.pointerId); scrub(e); gw.onpointermove = scrub; });
  gw.addEventListener('pointerup', () => { gw.onpointermove = null; });
  root.addEventListener('keydown', e => { if (e.key === ' ' && e.target === playB) return; });

  icon(); setSpeed(0.12); draw(0);
  raf = requestAnimationFrame(loop);
  return { dispose: stop };
}
