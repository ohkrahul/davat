/** Modern Ghar: calm, contemporary. Content slides up softly; chapter openers don't flash. */
export default {
  name: 'Modern Ghar',
  enter(tl, els, pos = 0.2) {
    tl.from(els, { y: 24, opacity: 0, duration: 1.3, ease: 'power2.out', stagger: 0.1 }, pos);
  },
  strike: null,
};
