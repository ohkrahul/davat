/** Modern Ghar: calm, contemporary. Content slides up softly; chapter openers don't flash. */
export default {
  name: 'Modern Ghar · Studio Chrome',
  // RAVION (Studio Chrome): content glides in from the right, precise and calm
  enterRv(tl, els, pos = 0.15) {
    tl.from(els, { x: 40, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: 0.08 }, pos);
  },
  strikeRv: null,
  enter(tl, els, pos = 0.2) {
    tl.from(els, { y: 24, opacity: 0, duration: 1.3, ease: 'power2.out', stagger: 0.1 }, pos);
  },
  strike: null,
};
