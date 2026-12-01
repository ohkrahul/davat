import gsap from 'gsap';
import { context, play } from '../../sound.js';
import { worlds } from '../../data/ravion.js';

// Unleash the Roar: the deck's live decibel cheer-off, for real. Press a world's Roar and the laptop microphone
// measures the room for 3 seconds; the meter shows the loudest moment. Loudest world → RAVION UNLEASHED CHAMPIONS.
// No microphone (refused or missing): hold the Roar button and the meter climbs while it's held.
// Mouse only, so the clicker keeps changing slides.

const WINDOW = 3; // seconds per roar
let mic = null; // { stream, analyser } once allowed; false once refused

async function microphone() {
  if (mic !== null) return mic;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    const ac = context();
    const analyser = ac.createAnalyser();
    analyser.fftSize = 1024;
    ac.createMediaStreamSource(stream).connect(analyser);
    mic = { stream, analyser, buf: new Float32Array(analyser.fftSize) };
  } catch {
    mic = false;
  }
  return mic;
}

/** 0–100 from the mic's RMS level (−60 dBFS → 0, 0 dBFS → 100). */
function level(m) {
  m.analyser.getFloatTimeDomainData(m.buf);
  let sum = 0;
  for (const v of m.buf) sum += v * v;
  const db = 20 * Math.log10(Math.sqrt(sum / m.buf.length) || 1e-6);
  return Math.max(0, Math.min(100, ((db + 60) / 60) * 100));
}

export function build(tl, el) {
  const items = [...el.querySelectorAll('.meters li')];
  const status = el.querySelector('.roar-status');
  const champ = el.querySelector('.champ');
  const champName = el.querySelector('.champ-name');
  const peaks = new Map();
  const ctl = new AbortController();
  let run = null;

  const show = (li, v) => {
    li.style.setProperty('--lvl', (v / 100).toFixed(3));
    li.querySelector('.db').textContent = Math.round(v);
  };
  const crown = () => {
    const [best] = [...peaks.entries()].sort((a, b) => b[1] - a[1]);
    if (!best) return;
    const w = worlds[items.indexOf(best[0])];
    items.forEach((li) => li.classList.toggle('is-champ', li === best[0]));
    champName.textContent = w.name;
    champ.style.setProperty('--w', w.color);
    if (champ.hidden) {
      champ.hidden = false;
      gsap.from(champ, { scale: 0.7, opacity: 0, duration: 0.6, ease: 'back.out(2)' });
    }
  };

  async function roar(li, btn) {
    if (run) return;
    const m = await microphone();
    const r = (run = { li, peak: 0, held: false, cur: 0, t0: performance.now(), raf: 0 });
    li.classList.add('is-live');
    btn.textContent = m ? 'Listening…' : 'Hold to roar';
    status.textContent = m ? 'Cheer now! 3 seconds.' : 'No microphone: hold the button down to roar.';
    const stopHold = () => (r.held = false);
    if (!m) {
      r.held = true;
      btn.addEventListener('pointerup', stopHold, { signal: ctl.signal });
      btn.addEventListener('pointerleave', stopHold, { signal: ctl.signal });
    }
    const tick = (now) => {
      const t = (now - r.t0) / 1000;
      const v = m ? level(m) : (r.cur = r.held ? Math.min(100, r.cur + 2.2) : Math.max(0, r.cur - 3));
      r.peak = Math.max(r.peak, v);
      show(li, Math.max(v, r.peak * 0.98));
      if (t < WINDOW) return void (r.raf = requestAnimationFrame(tick));
      run = null;
      li.classList.remove('is-live');
      btn.textContent = 'Roar again';
      peaks.set(li, Math.max(peaks.get(li) ?? 0, r.peak));
      show(li, peaks.get(li));
      status.textContent = 'Next world: press its Roar.';
      play('victory');
      crown();
    };
    r.raf = requestAnimationFrame(tick);
  }

  for (const li of items) {
    const btn = li.querySelector('.roar-btn');
    btn.addEventListener('pointerdown', (e) => (e.stopPropagation(), roar(li, btn)), { signal: ctl.signal });
    btn.addEventListener('click', (e) => e.stopPropagation(), { signal: ctl.signal });
  }
  return () => {
    ctl.abort();
    if (run) cancelAnimationFrame(run.raf);
    run = null;
    // free the microphone when the slide is left
    if (mic) mic.stream.getTracks().forEach((t) => t.stop());
    mic = null;
  };
}
