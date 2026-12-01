import { dhol, cue, play } from '../sound.js';
import { reduced } from '../deck.js';

/** Garba Night: festive and warm. Content rises like lanterns; chapter openers get a marigold glow and a dhol tap. */
// RAVION (Ultraviolet): neon tubes catching: off, on, off, half, on
const flicker = (p) => (p < 0.15 ? 0 : p < 0.25 ? 1 : p < 0.35 ? 0.15 : p < 0.5 ? 0.7 : 1);

export default {
  name: 'Garba Night · Ultraviolet',
  enterRv(tl, els, pos = 0.1) {
    tl.from(els, { opacity: 0, duration: 0.7, ease: flicker, stagger: 0.08 }, pos)
      .from(els, { y: 30, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, pos);
  },
  strikeRv(tl) {
    if (reduced) return;
    cue(tl, () => play('crack'), 0.05);
    tl.fromTo('.flash', { opacity: 0 }, { opacity: 0.28, duration: 0.06, yoyo: true, repeat: 3, ease: 'none' }, 0.05);
  },
  enter(tl, els, pos = 0.15) {
    tl.from(els, { y: 44, opacity: 0, duration: 1.15, ease: 'power3.out', stagger: 0.09 }, pos);
  },
  strike(tl) {
    if (reduced) return;
    cue(tl, () => dhol(0.55, false), 0.05);
    tl.fromTo('.flash', { opacity: 0 }, { opacity: 0.22, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, 0.05);
  },
};
