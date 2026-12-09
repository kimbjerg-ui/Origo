// Origo · Tutor. Svarer kun ud fra Origos eget indhold og brugerens noter, med henvisning til kilden.
import { byggIndeks, spoerg, opfoelgning } from './ai.js?v=37';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NIV = [['kort', 'Kort'], ['grundigt', 'Grundigt'], ['eksamen', 'Eksamensniveau']];
const EKS = [['Hvad er pacemakerceller, og hvordan styrer de hjerterytmen?', ''], ['Hvordan stiger blodtrykket under arbejde?', ''], ['Hvad er forskellen på type I- og type II-fibre?', ''], ['Hvilke energisystemer bruger musklen?', '']];

const EKS_SYG = [['Hvordan reguleres blodsukkeret?', ''], ['Hvorfor falder blodtrykket kortvarigt, når man rejser sig?', ''], ['Hvordan optages næringsstoffer i tarmen?', ''], ['Hvordan transporteres ilt og kuldioxid i blodet?', '']];
let log = [], niveau = 'grundigt', kap = 'alt', ix = null, ixNøgle = '', brugt = new Set();

export function tutor(ctx) {
  const { app, S, OB, visKap, noteHref, $ } = ctx, filer = ctx.filer ? ctx.filer() : [];
  const nøgle = (OB.EKS ? 'e' : '-') + (S.noter || []).length + ':' + (S.noter || []).map(n => (n.x || '').length).join(',') + ':' + OB.KAPITLER.filter(visKap).length + ':' + filer.map(f => f.id + f.antal).join(',');
  if (!ix || ixNøgle !== nøgle) { ix = byggIndeks({ OB, S, visKap, noteHref, filer }); ixNøgle = nøgle; }
  const emner = [['alt', 'Alt materiale'], ...OB.KAPITLER.filter(k => k.klar && OB.LEKTIONER[k.id] && visKap(k)).map(k => [k.id, k.titel]), ['eksamen', 'Eksamensspørgsmål'], ...((S.noter || []).length ? [['noter', 'Mine noter']] : []), ...(filer.length ? [['filer', 'Mine filer']] : [])];
  if (ctx.start?.kap && emner.some(([id]) => id === ctx.start.kap)) kap = ctx.start.kap;
  if (!emner.some(([id]) => id === kap)) kap = 'alt';

  app.innerHTML = `<div class="tut"><div class="kick">Øvelser · Tutor</div><h1>Spørg din tutor</h1>
    <p class="lead">Tutoren svarer kun med det, der står i Origos lektioner, eksamenssvar og dine egne noter og filer. Står svaret ikke der, siger den det. Den er ikke en AI-model, så den kan ikke finde på noget.</p>
    <div class="tutbar"><label>Emne <select id="tK">${emner.map(([id, t]) => `<option value="${esc(id)}"${id === kap ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
      <div class="modes" role="group" aria-label="Niveau" id="tN">${NIV.map(([id, t]) => `<button class="mode" data-n="${id}" aria-pressed="${id === niveau}">${t}</button>`).join('')}</div></div>
    <div id="tLog" class="tlog" aria-live="polite"></div>
    <form id="tF" class="tform"><input id="tQ" type="text" autocomplete="off" placeholder="Skriv et spørgsmål, fx: Hvordan virker hjertets pacemakerceller?" aria-label="Dit spørgsmål"><button class="btn acc" type="submit">Spørg</button></form>
    <p class="mut tnote">${ix.N} tekststykker i indekset. Svar på dansk. Engelske spørgsmål finder kun latinske og engelske fagord, indtil indholdet er oversat.</p></div>`;

  const L = $('#tLog');
  const tegn = () => {
    L.innerHTML = log.length ? log.map(m => m.r === 'u' ? `<div class="tb u">${esc(m.t)}</div>` : m.html).join('') : `<div class="tempty"><b>Prøv for eksempel:</b><div class="tsug">${(ctx.udd && ctx.udd !== 'fys' ? EKS_SYG : EKS).map(([q]) => `<button class="chip" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div></div>`;
    L.scrollTop = L.scrollHeight;
  };
  const relateret = k => {
    const set = new Map();
    k.filter(p => p.kilde === 'lek').forEach(p => { const m = /^#([a-z0-9]+)-(\d+)$/.exec(p.href); if (m) (ctx.eksFor?.(m[1], +m[2]) || []).forEach(e => set.set(e.id, e)); });
    const r = [...set.values()].slice(0, 3);
    return r.length ? `<div class="tsrc"><span class="mut">Eksamen:</span> ${r.map(e => `<a class="chip" href="#eks/${esc(e.id)}">${esc(e.titel)}</a>`).join('')}</div>` : '';
  };
  const kilderHtml = k => `<div class="tsrc"><span class="mut">Kilder:</span> ${k.map((p, i) => `<a class="chip" href="${esc(p.href)}">${i + 1} · ${esc(p.sted)}</a>`).join('')}</div>${relateret(k)}`;
  const svarHtml = r => {
    if (r.sik === 'ingen') return `<div class="tb t warn"><b>Det står ikke i dit materiale.</b><p>Jeg fandt ikke noget, der svarer på spørgsmålet, og jeg vil ikke gætte.${r.naerme.length ? ' Det nærmeste, jeg kan tilbyde, er:' : ''}</p>${r.naerme.length ? `<div class="tsrc">${r.naerme.map(p => `<a class="chip" href="${esc(p.href)}">${esc(p.sted)}</a>`).join('')}</div>` : ''}<p class="mut">Prøv at bruge andre ord, vælg Alt materiale, eller tilføj en note.</p></div>`;
    const dis = r.disposition ? `<div class="tdis"><b>Disposition til "${esc(r.disposition.titel)}"</b><ol>${r.disposition.punkter.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>` : '';
    return `<div class="tb t">${r.sik === 'svag' ? '<p class="tvarn"><b>Jeg er usikker.</b> Kilderne handler måske ikke direkte om dit spørgsmål. Læs dem selv, før du stoler på svaret.</p>' : ''}${dis}${r.blokke.map(b => `<p>${esc(b.tekst)} <sup>[${b.n}]</sup></p>`).join('')}${kilderHtml(r.kilder)}<div class="tact"><button class="btn line" data-t="1">Test mig i det her</button></div></div>`;
  };

  const send = async q => {
    q = q.trim(); if (!q) return;
    log.push({ r: 'u', t: q }); tegn();
    const r = await spoerg({ ix, spm: q, kap, niveau });
    const html = svarHtml(r); log.push({ r: 't', html, kilder: r.kilder || [] });
    if (log.length > 30) log = log.slice(-30);
    tegn();
  };
  const quiz = async (btn) => {
    const m = [...log].reverse().find(x => x.r === 't' && x.kilder?.length); if (!m) return;
    const o = opfoelgning(m.kilder, brugt);
    const bub = document.createElement('div'); bub.className = 'tb t';
    if (!o) { bub.innerHTML = '<p>Jeg har ikke flere spørgsmål til de kilder. Stil et nyt spørgsmål, så finder jeg flere.</p>'; }
    else {
      brugt.add(o.q);
      bub.innerHTML = `<p><b>${esc(o.q)}</b></p><div class="topt">${o.valg.map((v, i) => `<button class="mode" data-i="${i}">${esc(v.t)}</button>`).join('')}</div><div class="tfb"></div>`;
      bub.onclick = e => {
        const b = e.target.closest('[data-i]'); if (!b || bub.dataset.done) return; bub.dataset.done = 1;
        const v = o.valg[+b.dataset.i]; b.classList.add(v.ok ? 'ok' : 'bad');
        bub.querySelectorAll('[data-i]').forEach((x, i) => { if (o.valg[i].ok) x.classList.add('ok'); x.disabled = true; });
        bub.querySelector('.tfb').innerHTML = `<p><b>${v.ok ? 'Rigtigt.' : 'Ikke helt.'}</b> ${esc(o.x || '')}</p><p class="mut">Se mere i <a href="${esc(o.kilde.href)}">${esc(o.kilde.sted)}</a>. <button class="btn line" data-t="1">Næste spørgsmål</button></p>`;
        S.xp = (S.xp || 0) + (v.ok ? 2 : 0); if (!v.ok) ctx.fejl?.(o.kilde.kap, o); ctx.save?.();
      };
    }
    L.appendChild(bub); L.scrollTop = L.scrollHeight;
  };

  $('#tF').onsubmit = e => { e.preventDefault(); const i = $('#tQ'), q = i.value; i.value = ''; send(q); };
  $('#tK').onchange = e => { kap = e.target.value; };
  $('#tN').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; niveau = b.dataset.n; $('#tN').querySelectorAll('.mode').forEach(x => x.setAttribute('aria-pressed', x.dataset.n === niveau)); };
  L.onclick = e => { const c = e.target.closest('[data-q]'); if (c) { send(c.dataset.q); return; } const t = e.target.closest('[data-t]'); if (t) quiz(t); };
  tegn();
  if (ctx.start?.q) { const i = $('#tQ'); i.value = ctx.start.q; i.focus(); }
}
