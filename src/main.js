import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import './styles/base.css';
import './styles/ravion.css';

import * as deck from './deck.js';
import * as slides from './sections/slides.js';
import { ask, brands, playbook, behaviours } from './data/content.js';
import * as rv from './data/ravion.js';
import { rows as seqRows } from './sections/ravion/anthem.js';

// Three looks of one pitch: /garba, /poster, /ghar (or ?v=). Same slides and copy; each look brings its own CSS
// (palette, type, layout) and motion preset. T, or the look's name in the presenter bar, switches on the same slide.

const LOOKS = {
  garba: () => Promise.all([import('./variants/garba.css'), import('./variants/garba.js')]),
  poster: () => Promise.all([import('./variants/poster.css'), import('./variants/poster.js')]),
  ghar: () => Promise.all([import('./variants/ghar.css'), import('./variants/ghar.js')]),
};
const names = Object.keys(LOOKS);
const fromPath = location.pathname.split('/').filter(Boolean).pop();
const fromQuery = new URLSearchParams(location.search).get('v');
const look = names.includes(fromPath) ? fromPath : names.includes(fromQuery) ? fromQuery : 'garba';
document.documentElement.dataset.variant = look;

const n2 = (i) => String(i + 1).padStart(2, '0');
const TILT = [-3, 2, -1.5, 3, -2, 1.5, -2.5, 2];
const lists = {
  ask: () => ask.map((p, i) => `<li data-reveal><span class="p-n">${n2(i)}</span><b>${p.title}</b><p>${p.line}</p></li>`).join(''),
  hub: () => ask.map((_, i) => `<span class="spoke" style="--a:${-90 + i * 72}deg"><i></i></span>`).join('')
    + '<div class="hub-core"><img src="/img/davat-logo.webp" alt="" /></div>'
    + ask.map((p, i) => `<div class="node" data-i="${i}" style="--a:${-90 + i * 72}deg"><b><small>${n2(i)}</small>${p.title}</b></div>`).join(''),
  brands: () => brands.map((b, i) => `<li class="brand-card zoomable" style="--r:${TILT[i]}deg"><div class="frame"><img src="/img/cmp-${b.id}.webp" alt="${b.name} pack" /></div><div class="bc-text"><b>${b.name}</b><q>${b.tagline}</q><p>${b.approach}</p></div></li>`).join(''),
  playbook: () => playbook.map((p, i) => `<li data-reveal><span class="p-n">${n2(i)}</span><h3>${p.title}</h3><p>${p.line}</p></li>`).join(''),
  behaviours: () => behaviours.map((b) => `<li><h3>${b.title}</h3><p>${b.line}</p></li>`).join(''),
  // RAVION
  rvInsight: () => rv.worlds.map((w) => `<li style="--w:${w.color}" data-reveal><b>${w.name}</b><p>${rv.insight[w.id]}</p></li>`).join(''),
  rvPhases: () => rv.phases.map((p) => `<li><span class="ph-n">${p.n}</span><b>${p.title}</b><small>${p.note}</small></li>`).join(''),
  rvBuild: () => rv.worlds.map((w) => `<li style="--w:${w.color}" data-reveal><b>${w.name}</b><p>${rv.installations[w.id]}</p></li>`).join(''),
  rvMeters: () => rv.worlds.map((w) => `<li style="--w:${w.color}"><div class="meter"><i></i><span class="db">0</span></div><button class="roar-btn" type="button">Roar</button><b>${w.name}</b></li>`).join(''),
  rvSteps: () => rv.anthemSteps.map((s) => `<li><span class="ph-n">${s.n}</span><b>${s.title}</b><p>${s.line}</p></li>`).join(''),
  rvBanks: () => rv.soundWorlds.map((g) => `<div class="bank" style="--w:${rv.worlds.find((w) => w.id === g.world).color}"><b>${g.name}</b>${g.sounds.map(([label, snd]) => `<button type="button" data-sound="${snd}">${label}</button>`).join('')}</div>`).join('')
    + `<div class="bank bank-brand"><b>RAVION</b>${rv.brandSounds.map(([label, snd]) => `<button type="button" data-sound="${snd}">${label}</button>`).join('')}</div>`,
  rvSeq: () => seqRows.map((r) => `<div class="seq-row" style="--w:${rv.worlds.find((w) => w.id === r.world)?.color ?? 'var(--accent)'}"><span>${r.name}</span>${Array.from({ length: 16 }, (_, i) => `<button class="cell" type="button" aria-pressed="${r.steps.includes(i)}" aria-label="${r.name}, step ${i + 1}"></button>`).join('')}</div>`).join(''),
  rvUgc: () => rv.worlds.map((w) => `<li style="--w:${w.color}" data-reveal><b>${w.name}</b><p>${rv.ugc[w.id]}</p></li>`).join(''),
  rvFinale: () => rv.finale.map((f) => `<li data-reveal>${f}</li>`).join(''),
};

async function start() {
  document.querySelectorAll('[data-list]').forEach((el) => (el.innerHTML = lists[el.dataset.list]()));
  const [, { default: v }] = await LOOKS[look]();
  await document.fonts.ready;
  // RAVION slides (.rv) get the look's RAVION motion; the header follows the world of the slide on screen.
  const inRv = (els) => els[0]?.closest?.('.rv, .rv-open');
  Object.assign(deck.config, {
    name: v.name,
    enter: (tl, els, pos) => (inRv(els) && v.enterRv ? v.enterRv : v.enter)(tl, els, pos),
    strike: (tl, el) => (el.classList.contains('rv') && v.strikeRv ? v.strikeRv : v.strike)?.(tl, el),
    arrive: (el) => document.documentElement.classList.toggle('in-ravion', el.dataset.world === 'ravion'),
  });
  deck.config.switchVariant = () => {
    try {
      sessionStorage.setItem('resume', window.deck.state.id);
    } catch {}
    location.href = `/${names[(names.indexOf(look) + 1) % names.length]}${location.search}`;
  };
  slides.init();
  document.documentElement.classList.remove('is-loading');
  deck.start(0.2);
  document.documentElement.classList.add('is-ready'); // read by scripts/smoke.mjs
}

start();
