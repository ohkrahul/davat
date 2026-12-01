import { dhol, cue } from '../sound.js';
import { reduced, scrollMode } from '../deck.js';

/** Pan-shop Poster: loud street signage. Everything slams in oversized and wobbles into place; openers thud. */
export default {
  name: 'Pan-shop Poster',
  enter(tl, els, pos = 0.05) {
    tl.from(els, { scale: 1.3, opacity: 0, rotation: () => (Math.random() - 0.5) * 6, duration: 0.55, ease: 'back.out(2.2)', stagger: 0.06 }, pos);
  },
  strike(tl, el) {
    if (reduced) return;
    cue(tl, () => dhol(0.9), 0);
    tl.fromTo('.flash', { opacity: 0 }, { opacity: 0.6, duration: 0.07, yoyo: true, repeat: 1, ease: 'steps(1)' }, 0);
    if (!scrollMode) tl.fromTo(el, { scale: 1.05 }, { scale: 1, duration: 0.3, ease: 'steps(3)' }, 0);
  },
};
