# Davat: brand build-up pitch site

One pitch, three looks, from `D:\ecco\Davat build up.docx` (brief slides 1–4), in the ECCO flow.

```
npm run dev        # http://localhost:5173/garba · /poster · /ghar  (this session runs it on :5181)
npm run build && npm run preview
npm run smoke      # all three looks, desktop + phone (URL= to test the dev server)
```

## Presenting
- Clicker, → / Space / Enter: next click; ←: back. **T** (or the look's name in the presenter bar): same slide, next look.
- **P**: presenter bar (on by default on localhost or with `?present`). Sound button mutes pop, fizz and dhol.
- Opener: click to pop the Davat Jeera. Category: click → "And Davat?". Zone: click → the circles meet (dhol) → click → manifesto.
- Hover a pack shot (after moving the mouse) to enlarge it.

## Where things live
- `src/data/content.js`: the Ask, the 8 brands, playbook, behaviours (word for word from the brief).
- `index.html`: slide markup; `src/variants/<look>.css/.js`: palette, type, motion; `src/styles/base.css`: shared layout.
- `src/sections/`: opener pop (`open.js`), three circles (`zone.js`), per-slide builds (`slides.js`).
- `public/img/davat-*`: Davat logo and bottles from public listings (IndiaMART, adukan); `cmp-*`: competitor pack shots
  from coca-cola.com/in, BigBasket, JioMart and Hyperpure product pages.
