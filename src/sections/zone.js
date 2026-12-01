import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { scrollMode, reduced } from '../deck.js';
import { dhol, cue } from '../sound.js';

// Slide 6 · Consumer, Category and Brand arrive side by side and hold, so each can be read (ECCO's zone).
// Click → they come together: a dhol hit, a burst of mirror-work sparkles, "No Davat. No Party." stamps in.
// Click → the manifesto, with the line in Gujarati writing itself on.

export function build(tl, el) {
  const circles = ['.zc-con', '.zc-cat', '.zc-brand'].map((s) => el.querySelector(s));
  const core = el.querySelector('.zone-core');
  const man = el.querySelector('.zone-manifesto');
  const sparks = el.querySelector('.sparks');
  const size = circles[0].offsetWidth;
  // In circle widths from the centre: start in a row (a column on narrow screens), end in an overlapping triangle;
  // labels move out of the overlap.
  const start = (i) => (scrollMode ? [0, (i - 1) * 0.82] : [(i - 1) * 1.12, 0]);
  const end = [[-0.3, 0.17], [0, -0.2], [0.3, 0.17]];
  const out = [[-0.16, 0.16], [0, -0.2], [0.16, 0.16]];
  const { words } = SplitText.create(man.querySelector('.manifesto-text'), { type: 'words' });
  gsap.set([...circles, core, sparks], { xPercent: -50, yPercent: -50 });
  circles.forEach((c, i) => gsap.set(c, { x: start(i)[0] * size, y: start(i)[1] * size }));

  sparks.innerHTML = Array.from({ length: 30 }, () => '<i></i>').join('');
  const bits = [...sparks.children];
  gsap.set(bits, { opacity: 0, scale: 0.3 });

  tl.from(el.querySelector('.zone-title'), { opacity: 0, y: 20, duration: 0.8 }, 0);
  circles.forEach((c, i) => tl.from(c, { opacity: 0, scale: 0.8, duration: 0.7, ease: 'power3.out' }, 0.1 + i * 0.12)
    .from(c.querySelector('span'), { opacity: 0, y: 14, duration: 0.7, ease: 'power3.out' }, 0.4 + i * 0.12));

  // Click: they come together.
  tl.addLabel('overlap', 1.4);
  circles.forEach((c, i) => {
    tl.to(c, { x: end[i][0] * size, y: end[i][1] * size, duration: 1.4, ease: 'power3.inOut' }, 'overlap')
      .to(c.querySelector('b'), { x: out[i][0] * size, y: out[i][1] * size, duration: 1, ease: 'power2.inOut' }, 'overlap+=0.5');
  });
  tl.to(el.querySelectorAll('.zc span'), { opacity: 0, duration: 0.4 }, 'overlap');
  cue(tl, () => dhol(1), 'overlap+=1.15');
  tl.from(core, { autoAlpha: 0, scale: 1.8, duration: 0.45, ease: 'expo.out' }, 'overlap+=1.2');
  if (!reduced) {
    bits.forEach((b) => {
      const a = Math.random() * Math.PI * 2;
      const d = size * (0.45 + Math.random() * 0.75);
      tl.fromTo(b, { x: 0, y: 0, opacity: 0, scale: 0.3, rotation: 0 },
        { keyframes: { opacity: [1, 1, 0] }, x: Math.cos(a) * d, y: Math.sin(a) * d, scale: 0.6 + Math.random() * 0.9, rotation: Math.random() * 360, duration: 1.1 + Math.random() * 0.5, ease: 'power3.out', immediateRender: false }, 'overlap+=1.2');
    });
  }
  tl.addLabel('manifesto', 'overlap+=1.75'); // right after the core lands; the sparkles may still be settling
  // Deck: the diagram shrinks into the left half and the manifesto takes the right. Scroll: the manifesto is below.
  if (!scrollMode) {
    const k = 0.72;
    const shift = innerWidth * 0.25;
    circles.forEach((c, i) => tl.to(c, { x: end[i][0] * size * k - shift, y: end[i][1] * size * k, scale: k, duration: 1.1, ease: 'power3.inOut' }, 'manifesto'));
    tl.to(core, { x: -shift, scale: k, duration: 1.1, ease: 'power3.inOut' }, 'manifesto');
  }
  // The manifesto starts on the click itself and is complete in about a second.
  tl.fromTo(man, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, 'manifesto+=0.1')
    .from(man.querySelector('.manifesto-zone'), { opacity: 0, y: 16, duration: 0.5, ease: 'power3.out' }, 'manifesto+=0.1')
    .fromTo(words, { opacity: 0.14 }, { opacity: 1, stagger: 0.07, duration: 0.3, ease: 'none' }, 'manifesto+=0.2')
    .fromTo(man.querySelector('.manifesto-gu'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: 'power2.inOut' }, 'manifesto+=0.4')
    .from(man.querySelector('.manifesto-sub'), { opacity: 0, y: 16, duration: 0.5, ease: 'power3.out' }, 'manifesto+=0.75');
}
