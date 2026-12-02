import gsap from 'gsap';
import { next } from '../deck.js';
import { play, fizz, cue } from '../sound.js';
import { partyBeat } from './ideas.js';

// "No Pratik Gandhi No party": a society-flat door. Click 1: two knocks. Click 2: it swings open on him; "Surprise!",
// confetti, the party beat. Clicking the door itself does the same as the clicker.

/** A burst of confetti from the middle of `box`, as a build at `pos`. */
function confetti(tl, box, pos) {
  const host = box.querySelector('.confetti');
  host.innerHTML = '<i></i>'.repeat(36);
  [...host.children].forEach((b) => {
    const a = Math.random() * Math.PI * 2;
    const r = 80 + Math.random() * 220;
    tl.fromTo(
      b,
      { x: 0, y: 0, opacity: 1, rotation: 0 },
      { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.7 + 140, rotation: gsap.utils.random(-540, 540), opacity: 0, duration: 1.8, ease: 'power2.out', immediateRender: false },
      pos,
    );
  });
}

export function knock(tl, el) {
  const box = el.querySelector('.knock');
  const door = box.querySelector('.door');
  tl.addLabel('knock', '>+0.1')
    .fromTo(door, { x: 0 }, { keyframes: { x: [-5, 5, -3, 0, 0, -5, 5, -3, 0] }, duration: 0.7, ease: 'none' }, 'knock')
    .fromTo(box.querySelector('.knock-hint'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, 'knock');
  [0, 0.18, 0.42, 0.6].forEach((d) => cue(tl, () => play('bounce'), `knock+=${d + 0.01}`));

  tl.addLabel('open', '>+0.2')
    .to(door, { rotationY: -108, duration: 1.1, ease: 'power3.inOut' }, 'open')
    .to(door.querySelector('.door-plate'), { opacity: 0, duration: 0.1 }, 'open+=0.5') // no mirrored number on its back
    .to(box.querySelector('.door-glow'), { opacity: 0, duration: 0.6 }, 'open')
    .to(box.querySelector('.knock-hint'), { opacity: 0, duration: 0.3 }, 'open')
    .fromTo(box.querySelector('.knock-say'), { opacity: 0, scale: 0.5, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(2)' }, 'open+=0.8');
  confetti(tl, box, 'open+=0.75');
  cue(tl, () => (play('crack'), fizz(0.8), setTimeout(() => partyBeat(2), 300)), 'open+=0.6');

  const ctl = new AbortController();
  door.addEventListener('click', (e) => {
    e.stopPropagation();
    const s = window.deck?.state;
    if (s && s.stop < s.stops - 1) next(); // knock, then open; never skips the slide
  }, { signal: ctl.signal });
  return () => ctl.abort();
}
