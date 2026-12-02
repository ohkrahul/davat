import gsap from 'gsap';
import { next } from '../deck.js';
import { play, fizz, dhol, ding, cue } from '../sound.js';
import { partyBeat } from './ideas.js';

// "No Pratik Gandhi No party", three ways for the client to choose from (then the other two go):
// A · Davat inbox: invites flood in, one is accepted, he's on his way; the client can send their own.
// B · Knock knock: a society-flat door; a knock, then it swings open on him. Surprise!
// C · Make your invite: a live invite card on his photo; the clicker types a sample, then sends it.

/** A burst of confetti from the middle of `box`, as a build at `pos`. */
function confetti(tl, box, pos) {
  const host = box.querySelector('.confetti');
  host.innerHTML = '<i></i>'.repeat(36);
  const bits = [...host.children];
  bits.forEach((b) => {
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

const fmt = (n) => Math.round(n).toLocaleString('en-IN');

/** A · Davat inbox. Click 1: the invites flood in and the count climbs. Click 2: one is picked and ACCEPTED.
 *  Click 3: "He's on his way", confetti and the dhol. The Davat bot box sends the viewer's own invite into the pile. */
export function inbox(tl, el) {
  const box = el.querySelector('.inbox');
  const invites = [...box.querySelectorAll('.invites li')];
  const pick = box.querySelector('.invites .pick');
  const count = box.parentElement.querySelector('.inbox-count b');
  const n = { v: 0 };
  const show = () => (count.textContent = fmt(n.v));

  tl.addLabel('flood', '>+0.1');
  invites.forEach((li, i) => {
    const fromLeft = parseFloat(li.style.getPropertyValue('--x')) < 40;
    tl.from(li, { x: fromLeft ? -220 : 220, y: 40, opacity: 0, scale: 0.6, duration: 0.6, ease: 'back.out(1.6)' }, `flood+=${i * 0.16}`);
    if (i % 2 === 0) cue(tl, () => ding(1 + i * 0.04), `flood+=${i * 0.16 + 0.05}`);
  });
  tl.to(n, { v: 12480, duration: 2.2, ease: 'power2.out', onUpdate: show }, 'flood+=0.3');

  tl.addLabel('pick', '>+0.1')
    .to(invites.filter((li) => li !== pick), { opacity: 0.12, scale: 0.92, duration: 0.6 }, 'pick')
    .to(pick, { left: '50%', top: '80%', xPercent: -50, scale: 1.3, zIndex: 3, duration: 0.8, ease: 'power3.inOut' }, 'pick')
    .fromTo(pick.querySelector('.stamp'), { opacity: 0, scale: 2.6, rotation: -20 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.45, ease: 'back.out(2)' }, 'pick+=0.8');
  cue(tl, () => play('bounce'), 'pick+=0.85');

  tl.addLabel('go', '>+0.1')
    .fromTo(box.querySelector('.inbox-pin'), { opacity: 0, y: -24, scale: 0.8 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.8)' }, 'go');
  confetti(tl, box, 'go+=0.1');
  cue(tl, () => (fizz(0.9), dhol(1)), 'go+=0.05');

  // the viewer's own davat: typed in the bot box, it flies into the pile and the count ticks up
  const form = el.querySelector('.send-davat');
  const input = form.querySelector('input');
  const list = box.querySelector('.invites');
  const spots = [[36, 92], [2, 92], [70, 2], [2, 2], [70, 92], [34, 2]];
  let sent = 0;
  const ctl = new AbortController();
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim().slice(0, 40);
    if (!text) return;
    const li = document.createElement('li');
    li.className = 'mine';
    const [x, y] = spots[sent++ % spots.length];
    li.style.cssText = `--x:${x};--y:${y}`;
    li.textContent = '📩 ' + text;
    list.append(li);
    const a = input.getBoundingClientRect();
    const b = li.getBoundingClientRect();
    gsap.from(li, { x: a.left - b.left, y: a.top - b.top, scale: 0.7, opacity: 0, duration: 0.8, ease: 'power3.out' });
    n.v += 1;
    show();
    ding(1.3);
    input.value = '';
  }, { signal: ctl.signal });
  return () => {
    ctl.abort();
    list.querySelectorAll('.mine').forEach((li) => li.remove());
  };
}

/** B · Knock knock. Click 1: two knocks, the door shakes. Click 2: it swings open on him; "Surprise!", confetti,
 *  the party beat. Clicking the door itself does the same as the clicker. */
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

/** C · Make your invite. The card follows the form as it's typed. Click 1: a sample invite types itself in.
 *  Click 2: it's sent (stamp, whoosh). The viewer can type their own and press Send. */
export function invite(tl, el) {
  const form = el.querySelector('.inv-form');
  const card = el.querySelector('.inv-card');
  const fields = ['party', 'city', 'when', 'why'];
  const empty = { party: 'Your party', city: 'City', when: 'When', why: '“Why should he come?”' };
  const render = () => {
    for (const f of fields) {
      const v = form.elements[f].value.trim();
      card.querySelector(`[data-f="${f}"]`).textContent = v ? (f === 'why' ? `“${v}”` : v) : empty[f];
    }
  };
  const sample = { party: 'Kitty party', city: 'Vadodara', when: 'Saturday, 8 pm', why: 'Aao na, bhai! Davat chilled hai, bas aap missing ho.' };

  tl.addLabel('type', '>+0.1');
  let at = 0;
  for (const f of fields) {
    const text = sample[f];
    const o = { v: 0 };
    const dur = text.length * 0.035;
    tl.to(o, { v: text.length, duration: dur, ease: 'none', onUpdate: () => ((form.elements[f].value = text.slice(0, Math.round(o.v))), render()) }, `type+=${at}`);
    cue(tl, () => play('keys'), `type+=${at + 0.01}`);
    at += dur + 0.15;
  }

  const stamp = card.querySelector('.inv-stamp');
  tl.addLabel('send', '>+0.1')
    .fromTo(card, { rotation: 0, y: 0 }, { keyframes: { rotation: [0, -3, 2, 0], y: [0, -16, 0, 0] }, duration: 0.7 }, 'send')
    .fromTo(stamp, { opacity: 0, scale: 2.6, rotation: -20 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.45, ease: 'back.out(2)' }, 'send+=0.35');
  cue(tl, () => (play('whoosh'), ding(1.2)), 'send+=0.05');

  const ctl = new AbortController();
  form.addEventListener('input', () => (render(), gsap.set(stamp, { opacity: 0 })), { signal: ctl.signal });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    play('whoosh');
    ding(1.2);
    gsap.fromTo(card, { rotation: 0, y: 0 }, { keyframes: { rotation: [0, -3, 2, 0], y: [0, -16, 0, 0] }, duration: 0.7 });
    gsap.fromTo(stamp, { opacity: 0, scale: 2.6, rotation: -20 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.45, ease: 'back.out(2)', delay: 0.35 });
  }, { signal: ctl.signal });
  return () => {
    ctl.abort();
    form.reset();
    render();
  };
}
