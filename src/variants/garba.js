import { dhol, cue } from '../sound.js';
import { reduced } from '../deck.js';

/** Garba Night: festive and warm. Content rises like lanterns; chapter openers get a marigold glow and a dhol tap. */
export default {
  name: 'Garba Night',
  enter(tl, els, pos = 0.15) {
    tl.from(els, { y: 44, opacity: 0, duration: 1.15, ease: 'power3.out', stagger: 0.09 }, pos);
  },
  strike(tl) {
    if (reduced) return;
    cue(tl, () => dhol(0.55, false), 0.05);
    tl.fromTo('.flash', { opacity: 0 }, { opacity: 0.22, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, 0.05);
  },
};
