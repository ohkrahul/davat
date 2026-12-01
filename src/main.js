import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import './styles/base.css';

import * as deck from './deck.js';
import * as slides from './sections/slides.js';
import { ask, brands, playbook, behaviours } from './data/content.js';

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
};

async function start() {
  document.querySelectorAll('[data-list]').forEach((el) => (el.innerHTML = lists[el.dataset.list]()));
  const [, { default: v }] = await LOOKS[look]();
  await document.fonts.ready;
  Object.assign(deck.config, { name: v.name, enter: v.enter, strike: v.strike });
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
