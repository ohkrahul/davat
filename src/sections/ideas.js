import gsap from 'gsap';
import { config } from '../deck.js';
import { context, play, fizz, dhol, isMuted } from '../sound.js';

// Davat ideas: the film's VO arriving line by line, the sound mnemonic, the munadi's dhol, and the cooler whose door
// starts the party. Buttons and the cooler are mouse/Enter targets; the clicker keeps changing slides.

/** "Crack. Fizz. Party's on." — the can, the fizz, then the party drops in on the dhol. */
function mnemonic() {
  const ac = context();
  const t = ac.currentTime + 0.05;
  play('crack', t);
  fizz(1.1);
  [0.85, 1.1, 1.35, 1.6, 1.72, 1.85].forEach((d, i) => play(i % 2 ? 'sticks' : 'kick', t + d));
  setTimeout(() => dhol(1), 820);
}

/** The munadi's drum roll: dha-tin patterns, building. */
function munadi() {
  [0, 260, 520, 650, 780, 1040, 1170, 1300, 1430, 1560].forEach((ms, i) => setTimeout(() => dhol(0.6 + i * 0.04, i % 3 !== 1), ms));
}

/** Two bars of party beat at 120 BPM: kick, hats, a slap on 2 and 4. */
export function partyBeat(bars = 2) {
  if (isMuted()) return;
  const ac = context();
  const t0 = ac.currentTime + 0.05;
  const step = 0.125;
  for (let i = 0; i < 16 * bars; i++) {
    const s = i % 16;
    const at = t0 + i * step;
    if (s % 4 === 0 || s === 10) play('kick', at);
    if (s % 2 === 1) play('sticks', at);
    if (s === 4 || s === 12) play('bounce', at);
  }
}

const SOUNDS = { mnemonic, munadi };

export function film(tl, el) {
  const lines = [...el.querySelectorAll('.vo li')];
  tl.from(lines, { opacity: 0, y: 16, duration: 0.5, ease: 'power3.out', stagger: 0.55 }, 0.5)
    .addLabel('end', '>+0.2');
  config.enter(tl, [el.querySelector('.endframe')], 'end');
  const v = el.querySelector('.film-vid');
  return () => v.pause(); // the film stops when the slide goes
}

export function buttons(tl, el) {
  const btns = [...el.querySelectorAll('.mock-play')];
  const cooler = el.querySelector('.cooler');
  if (!btns.length && !cooler) return;
  const ctl = new AbortController();
  const on = (t, type, fn) => t.addEventListener(type, fn, { signal: ctl.signal });
  for (const b of btns) {
    on(b, 'click', (e) => {
      e.stopPropagation();
      SOUNDS[b.dataset.play]?.();
      b.classList.remove('is-on');
      void b.offsetWidth;
      b.classList.add('is-on');
    });
  }
  let beat = 0;
  if (cooler) {
    const toggle = () => {
      const open = !cooler.classList.contains('is-open');
      cooler.classList.toggle('is-open', open);
      cooler.querySelector('.cooler-hint').textContent = open ? 'Party starts here.' : 'Open the door';
      clearTimeout(beat);
      if (!open) return;
      context();
      play('crack');
      fizz(0.7);
      beat = setTimeout(() => partyBeat(2), 350);
      gsap.fromTo(cooler, { rotation: 0 }, { keyframes: { rotation: [-2, 2, -1, 0] }, duration: 0.4 });
    };
    on(cooler, 'click', (e) => (e.stopPropagation(), toggle()));
    on(cooler, 'keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggle()));
  }
  return () => {
    ctl.abort();
    clearTimeout(beat);
    cooler?.classList.remove('is-open');
  };
}
