import gsap from 'gsap';
import { slide, config, scrollMode } from '../deck.js';
import { hoverZoom } from '../zoom.js';
import { fizz, cue } from '../sound.js';
import * as open from './open.js';
import * as zone from './zone.js';
import * as rvOpen from './ravion/open.js';
import * as worlds from './ravion/worlds.js';
import * as roar from './ravion/roar.js';
import * as anthem from './ravion/anthem.js';
import * as ideas from './ideas.js';

// Every slide's build: the shared behaviour (creatives enlarge on hover) plus its own.

const slides = [...document.querySelectorAll('main > .slide')];

/** The Ask: the hub draws out from Davat at the centre; each pillar lights up with its node on hover. */
function ask(tl, el) {
  tl.from(el.querySelector('.hub-core'), { scale: 0, duration: 1, ease: 'back.out(1.6)' }, 0.3)
    .from(el.querySelectorAll('.spoke i'), { scaleX: 0, duration: 0.7, ease: 'power2.out', stagger: 0.1 }, 0.7)
    .from(el.querySelectorAll('.node b'), { scale: 0.6, opacity: 0, duration: 0.7, ease: 'back.out(1.8)', stagger: 0.1 }, 0.95);
  const pairs = [...el.querySelectorAll('.pillars li')].map((li, i) => [li, el.querySelector(`.node[data-i="${i}"]`)]);
  const ctl = new AbortController();
  for (const pair of pairs) {
    for (const node of pair) {
      node?.addEventListener('pointerenter', () => pair.forEach((n) => n?.classList.add('is-lit')), { signal: ctl.signal });
      node?.addEventListener('pointerleave', () => pair.forEach((n) => n?.classList.remove('is-lit')), { signal: ctl.signal });
    }
  }
  return () => ctl.abort();
}

/** The Category: the eight brands pile in and get loud. Click → everything goes quiet: "And Davat?" */
function category(tl, el) {
  const cards = [...el.querySelectorAll('.brand-card')];
  const head = el.querySelector('.cat-head');
  const quiet = el.querySelector('.wall-quiet');
  cards.forEach((c) => gsap.set(c, { rotation: parseFloat(c.style.getPropertyValue('--r')) || 0 }));
  tl.from(head.children, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.1 }, 0);
  cards.forEach((c, i) => tl.from(c, { opacity: 0, scale: 0.6, y: 140, duration: 0.9, ease: 'back.out(1.4)' }, 0.3 + i * 0.12));
  // the noise: the whole wall jitters (odd repeat + yoyo ends where it started)
  tl.to(cards, { x: () => gsap.utils.random(-12, 12), y: () => gsap.utils.random(-8, 8), duration: 0.06, repeat: 9, yoyo: true, ease: 'none' }, 1.9);
  if (scrollMode) return void tl.from(quiet.children, { y: 30, opacity: 0, duration: 1, ease: 'power3.out' }, 2.4);
  tl.addLabel('quiet', 2.6);
  cue(tl, () => fizz(1.1), 'quiet+=0.01');
  tl.to(cards, { opacity: 0.12, scale: 0.94, filter: 'blur(5px)', duration: 1, ease: 'power2.inOut' }, 'quiet')
    .to(head, { opacity: 0.15, duration: 0.8 }, 'quiet')
    .to(quiet, { autoAlpha: 1, duration: 0.6 }, 'quiet+=0.6')
    .from(quiet.children, { y: 30, opacity: 0, scale: 0.9, duration: 1, ease: 'back.out(1.6)' }, 'quiet+=0.6');
}

/** Playbook: four plays; click → the category takeaway. */
function playbook(tl, el) {
  tl.addLabel('takeaway', '>+0.2');
  config.enter(tl, [el.querySelector('.takeaway')], 'takeaway');
}

/** Positioning: the gap; click → the opportunity. */
function position(tl, el) {
  tl.addLabel('more', '>+0.2');
  config.enter(tl, [el.querySelector('.pos-2')], 'more');
}

/** Consumer: the numbers count up; click → the four behaviours. */
function consumer(tl, el) {
  el.querySelectorAll('.count').forEach((s) => {
    const n = { v: 0 };
    const dec = +(s.dataset.dec || 0);
    s.textContent = (0).toFixed(dec);
    tl.to(n, { v: +s.dataset.to, duration: 1.6, ease: 'power2.out', onUpdate: () => (s.textContent = n.v.toFixed(dec)) }, 0.6);
  });
  tl.addLabel('behaviours', '>+0.1');
  config.enter(tl, [el.querySelector('.behaviours .label'), ...el.querySelectorAll('.behaviours li')], 'behaviours');
}

/** RAVION journeys (phases, anthem steps): the first arrives with the slide, each click brings the next. */
function track(tl, el) {
  [...el.querySelectorAll('.track li, .steps3 li')].forEach((li, i) => {
    if (i) tl.addLabel('p' + i, '>');
    config.enter(tl, [li], i ? 'p' + i : 0.5);
  });
}

const own = {
  open: open.build, ask, category, playbook, position, consumer, zone: zone.build,
  'd-film': ideas.film, 'd-arc': track,
  'rv-open': rvOpen.build, 'rv-journey': track, 'rv-anthem-steps': track, 'rv-roar': roar.build, 'rv-anthem': anthem.build,
};

function zoom(el) {
  const items = [...el.querySelectorAll('.zoomable')];
  return items.length ? hoverZoom(el, items, (it) => it.querySelector('.frame') ?? it) : null;
}

export function init() {
  open.init();
  rvOpen.init();
  for (const el of slides) {
    slide(el.id, (tl, el) => {
      const leaves = [scrollMode ? null : zoom(el), own[el.id]?.(tl, el), worlds.build(tl, el), ideas.buttons(tl, el)];
      return () => leaves.forEach((f) => f?.());
    });
  }
}
