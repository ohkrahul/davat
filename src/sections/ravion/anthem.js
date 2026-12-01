import { context, play, isMuted } from '../../sound.js';

// The making of the Ravion anthem, playable. The deck's sound worlds are pads (click to hear one); behind them a
// 16-step sequencer loops the five worlds plus RAVION's can crack and callout into one track at 100 BPM.
// Look-ahead scheduling on the audio clock keeps it in time; the playhead follows on screen.

export const rows = [
  { world: 'music', name: 'Music · drums', sound: 'kick', steps: [0, 4, 8, 10, 12] },
  { world: 'sports', name: 'Sports · ball bounce', sound: 'bounce', steps: [4, 12] },
  { world: 'gaming', name: 'Gaming · keys', sound: 'keys', steps: [2, 6, 7, 10, 14, 15] },
  { world: 'fashion', name: 'Fashion · scissors', sound: 'snip', steps: [3, 11] },
  { world: 'travel', name: 'Travel · whoosh', sound: 'whoosh', steps: [14] },
  { world: 'ravion', name: 'RAVION · can crack', sound: 'crack', steps: [0] },
  { world: 'ravion', name: 'RAVION · callout', sound: 'callout', steps: [8] },
];
const BPM = 100;
const STEP = 60 / BPM / 4; // a sixteenth
const AHEAD = 0.12; // seconds scheduled ahead of the clock

export function build(tl, el) {
  const grid = el.querySelector('.seq-grid');
  const btn = el.querySelector('.seq-play');
  const cells = [...grid.querySelectorAll('.seq-row')].map((r) => [...r.querySelectorAll('.cell')]);
  const ctl = new AbortController();
  const on = (t, type, fn) => t.addEventListener(type, fn, { signal: ctl.signal });
  let loop = null;

  // pads: hear one sound
  el.querySelectorAll('[data-sound]').forEach((b) => on(b, 'click', (e) => {
    e.stopPropagation();
    context();
    play(b.dataset.sound);
    b.animate([{ transform: 'scale(0.94)' }, { transform: 'scale(1)' }], { duration: 180 });
  }));
  // grid: toggle a step
  cells.flat().forEach((c) => on(c, 'click', (e) => {
    e.stopPropagation();
    c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'));
  }));

  function start() {
    const ac = context();
    if (ac.state === 'suspended') ac.resume();
    let step = 0;
    let at = ac.currentTime + 0.08;
    const queue = []; // [time, step] for the playhead
    const schedule = () => {
      while (at < ac.currentTime + AHEAD) {
        if (!isMuted()) cells.forEach((row, r) => row[step].getAttribute('aria-pressed') === 'true' && play(rows[r].sound, at));
        queue.push([at, step]);
        at += STEP;
        step = (step + 1) % 16;
      }
    };
    const draw = () => {
      while (queue.length && queue[0][0] <= ac.currentTime) {
        const [, s] = queue.shift();
        grid.style.setProperty('--head', s);
        cells.forEach((row) => row.forEach((c, i) => c.classList.toggle('is-now', i === s)));
      }
      loop.raf = requestAnimationFrame(draw);
    };
    loop = { timer: setInterval(schedule, 25), raf: requestAnimationFrame(draw) };
    schedule();
    btn.setAttribute('aria-pressed', 'true');
    btn.textContent = 'Stop';
    el.classList.add('is-playing');
  }
  function stop() {
    if (!loop) return;
    clearInterval(loop.timer);
    cancelAnimationFrame(loop.raf);
    loop = null;
    cells.flat().forEach((c) => c.classList.remove('is-now'));
    btn.setAttribute('aria-pressed', 'false');
    btn.textContent = 'Play the anthem';
    el.classList.remove('is-playing');
  }
  on(btn, 'click', (e) => (e.stopPropagation(), loop ? stop() : start()));
  return () => {
    stop();
    ctl.abort();
  };
}
