import gsap from 'gsap';
import { next, reduced, scrollMode } from '../../deck.js';
import { play, fizz, cue } from '../../sound.js';
import { burst } from '../open.js';

// RAVION · Crack it open. The slide arrives still in Davat's colours with a RAVION can at the centre. One click: the
// tab snaps back, the can cracks and fizzes, and RAVION's world floods out from the tab across the whole screen;
// the header switches with it. ← reverses all of it (the header too), like any build.

export function build(tl, el) {
  const can = el.querySelector('.rv-can');
  const tab = el.querySelector('.can-tab');
  const flood = el.querySelector('.rv-flood');
  const title = el.querySelector('.rv-title');
  const hint = el.querySelector('.rv-hint');
  const canvas = el.querySelector('.fizz');
  const html = document.documentElement;
  const tabAt = () => {
    const t = tab.getBoundingClientRect();
    const s = el.getBoundingClientRect();
    return [t.left + t.width / 2 - s.left, t.top + t.height / 2 - s.top];
  };

  gsap.set(flood, { clipPath: 'circle(0% at 50% 30%)' });
  gsap.set(title.children, { opacity: 0 });
  tl.from(can, { y: 90, opacity: 0, rotation: -6, duration: 1.1, ease: 'power3.out' }, 0)
    .from(hint, { opacity: 0, y: 20, duration: 0.7, ease: 'power3.out' }, 0.5)
    .addLabel('crack', 1.3);

  // Cues just after the label (the intro stops on it, so a cue exactly there would fire on arrival).
  cue(tl, () => {
    play('crack');
    fizz(1.4);
    if (!reduced) burst(canvas, tabAt());
  }, 'crack+=0.01');
  tl.to(hint, { opacity: 0, scale: 0.9, duration: 0.2 }, 'crack')
    .to(tab, { rotation: -70, transformOrigin: '30% 50%', duration: 0.18, ease: 'back.out(3)' }, 'crack')
    .fromTo(can, { rotation: 0 }, { keyframes: { rotation: [-5, 4, -2, 0] }, duration: 0.4, ease: 'none' }, 'crack')
    .fromTo(flood, { clipPath: () => { const [x, y] = tabAt(); return `circle(0% at ${x}px ${y}px)`; } },
      { clipPath: () => { const [x, y] = tabAt(); return `circle(150% at ${x}px ${y}px)`; }, duration: 1.1, ease: 'power2.in', immediateRender: false }, 'crack+=0.15')
    // the header joins RAVION as the flood covers it; going back puts it back
    .to({}, { duration: 0.01, onComplete: () => html.classList.add('in-ravion'), onReverseComplete: () => html.classList.remove('in-ravion') }, 'crack+=0.7')
    .to(can, { scale: scrollMode ? 0.9 : 0.85, x: () => (scrollMode ? 0 : innerWidth * 0.26), duration: 1, ease: 'expo.inOut' }, 'crack+=0.9')
    .to(title.children, { opacity: 1, duration: 0.01, stagger: 0.18 }, 'crack+=1.1')
    .fromTo(title.children, { y: 40, scale: 0.9 }, { y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.6)', stagger: 0.18, immediateRender: false }, 'crack+=1.1');
}

export function init() {
  // a click anywhere on the slide cracks the can (and, once cracked, moves on, like the clicker)
  document.getElementById('rv-open').addEventListener('click', () => next());
}
