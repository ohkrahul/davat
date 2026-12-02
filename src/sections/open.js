import gsap from 'gsap';
import { next, reduced, scrollMode } from '../deck.js';
import { pop, fizz, cue } from '../sound.js';

// Slide 0 · Open the Davat. A Davat Jeera bottle waits; one click and the cap flies, the fizz bursts out of the neck,
// and the brand slams in beside it. The pop is a build in the slide's timeline, so the clicker drives it and ← puts
// the cap back on.

/** Bubbles rising from the neck for ~1.8 s, drawn on the slide's canvas. Colour: the look's --fizz. */
export function burst(canvas, from) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const r = canvas.getBoundingClientRect();
  canvas.width = r.width * dpr;
  canvas.height = r.height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const color = getComputedStyle(canvas).getPropertyValue('--fizz').trim() || '#fff';
  const [x0, y0] = from;
  const bubbles = Array.from({ length: 140 }, () => ({
    x: x0 + (Math.random() - 0.5) * 30,
    y: y0,
    vx: (Math.random() - 0.5) * 7,
    vy: -(6 + Math.random() * 13),
    r: 1.5 + Math.random() * 6,
    life: 0.6 + Math.random() * 1.2,
  }));
  const t0 = performance.now();
  const frame = (now) => {
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, r.width, r.height);
    let alive = false;
    for (const b of bubbles) {
      if (t > b.life) continue;
      alive = true;
      b.x += b.vx;
      b.y += b.vy;
      b.vy *= 0.985;
      b.vx *= 0.97;
      b.vy += 0.05; // a little gravity: the spray arcs
      ctx.globalAlpha = Math.max(0, 1 - t / b.life);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (alive) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, r.width, r.height);
  };
  requestAnimationFrame(frame);
}

export function build(tl, el) {
  const bottle = el.querySelector('.bottle');
  const cap = el.querySelector('.bottle-cap');
  const brand = el.querySelector('.open-brand');
  const hint = el.querySelector('.pop-hint');
  const canvas = el.querySelector('.fizz');
  const neck = () => {
    const c = cap.getBoundingClientRect();
    const s = el.getBoundingClientRect();
    return [c.left + c.width / 2 - s.left, c.bottom - s.top];
  };

  gsap.set(brand.children, { opacity: 0 });
  tl.from(bottle, { y: 80, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0)
    .from(hint, { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' }, 0.6)
    .addLabel('pop', 1.4);

  // Cues sit just after the label: the intro stops on it, so a cue exactly there would fire on arrival.
  cue(tl, () => {
    pop();
    fizz();
    if (!reduced) burst(canvas, neck());
  }, 'pop+=0.01');
  tl.to(hint, { opacity: 0, scale: 0.9, duration: 0.25 }, 'pop')
    // the cap hops up in view, then tumbles down to rest left of the bottle, clear of the presenter bar (flying off-screen read as "cut off")
    .to(cap, { y: () => -innerHeight * 0.14, x: () => -bottle.offsetWidth * 0.45, rotation: -150, duration: 0.4, ease: 'power2.out' }, 'pop')
    .to(cap, { y: () => bottle.offsetHeight - cap.offsetHeight, x: () => -bottle.offsetWidth * 0.95, rotation: -200, duration: 0.7, ease: 'bounce.out' }, 'pop+=0.4')
    .fromTo(bottle, { rotation: 0 }, { keyframes: { rotation: [-4, 3, -2, 0] }, duration: 0.45, ease: 'none' }, 'pop');
  if (!scrollMode) tl.to(bottle, { x: () => innerWidth * 0.2, duration: 1.1, ease: 'expo.inOut' }, 'pop+=0.5');
  tl.to(brand.children, { opacity: 1, duration: 0.01, stagger: 0.25 }, 'pop+=0.7')
    .fromTo(brand.children, { scale: 0.6, y: 30 }, { scale: 1, y: 0, duration: 0.9, ease: 'back.out(1.8)', stagger: 0.25, immediateRender: false }, 'pop+=0.7');
}

export function init() {
  // a click anywhere on the opener pops the bottle (and, once popped, moves on, like the clicker)
  document.getElementById('open').addEventListener('click', () => next());
}
