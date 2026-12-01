// Sound, synthesised with Web Audio: no files to license, download or forget on a pitch laptop.
// Browsers only allow audio after a click or key press; the first one (breaking the glass) unlocks it.

let ac = null;
let muted = false;
try {
  muted = localStorage.getItem('tu-muted') === '1';
} catch {}

const btn = document.querySelector('.sound-btn');
const show = () => {
  btn.setAttribute('aria-pressed', String(!muted));
  btn.setAttribute('aria-label', muted ? 'Sound off' : 'Sound on');
};
show();
btn.addEventListener('click', () => {
  muted = !muted;
  try {
    localStorage.setItem('tu-muted', muted ? '1' : '0');
  } catch {}
  show();
});

const unlock = () => {
  ac ??= new AudioContext();
  if (ac.state === 'suspended') ac.resume();
};
addEventListener('pointerdown', unlock, { capture: true });
addEventListener('keydown', unlock, { capture: true });

// A context unlocked by this very click may still be resuming: sounds scheduled now play the moment it runs.
const ready = () => {
  if (muted || !ac) return false;
  if (ac.state === 'suspended') ac.resume();
  return true;
};

function noise(sec, brown = false) {
  const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * sec), ac.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < d.length; i++) {
    const w = Math.random() * 2 - 1;
    d[i] = brown ? (last = (last + 0.02 * w) / 1.02) * 3.5 : w;
  }
  const src = ac.createBufferSource();
  src.buffer = buf;
  return src;
}

function chain(src, nodes, env) {
  const g = ac.createGain();
  [src, ...nodes, g].reduce((a, b) => a.connect(b));
  g.connect(ac.destination);
  env(g.gain, ac.currentTime);
  return src;
}

function filter(type, f, q = 0.7) {
  const n = ac.createBiquadFilter();
  n.type = type;
  n.frequency.value = f;
  n.Q.value = q;
  return n;
}

/** Thunder shaped to the drawn bolt (lightning.js strike): a sharp crack with the first bright flash, a crackle on
 * each flicker after it (to ~0.35 s), and a rumble that rolls off by ~1.7 s. */
export function thunder(power = 1) {
  if (!ready()) return;
  const t = ac.currentTime + 0.01;
  chain(noise(0.15), [filter('bandpass', 2600, 0.6)], (g) => {
    g.setValueAtTime(0.0001, t);
    g.exponentialRampToValueAtTime(0.9 * power, t + 0.004);
    g.exponentialRampToValueAtTime(0.0001, t + 0.13);
  }).start(t);
  for (const [at, v] of [[0.1, 0.45], [0.2, 0.3], [0.3, 0.2]]) {
    chain(noise(0.08), [filter('bandpass', 1800, 0.7)], (g) => {
      g.setValueAtTime(0.0001, t + at);
      g.exponentialRampToValueAtTime(v * power, t + at + 0.004);
      g.exponentialRampToValueAtTime(0.0001, t + at + 0.07);
    }).start(t + at);
  }
  chain(noise(1.9, true), [filter('lowpass', 220)], (g) => {
    g.setValueAtTime(0.0001, t);
    g.exponentialRampToValueAtTime(1.3 * power, t + 0.05);
    g.exponentialRampToValueAtTime(0.7 * power, t + 0.45);
    g.exponentialRampToValueAtTime(0.0001, t + 1.75);
  }).start(t);
}

/** Glass breaking: a burst of noise and bright pings falling away. */
export function glass() {
  if (!ready()) return;
  const t = ac.currentTime;
  chain(noise(0.5), [filter('highpass', 2500)], (g) => {
    g.setValueAtTime(0.0001, t);
    g.exponentialRampToValueAtTime(0.5, t + 0.005);
    g.exponentialRampToValueAtTime(0.0001, t + 0.45);
  }).start(t);
  for (let i = 0; i < 14; i++) {
    const at = t + Math.random() * 0.35;
    const o = ac.createOscillator();
    o.frequency.value = 2200 + Math.random() * 4800;
    chain(o, [], (g) => {
      g.setValueAtTime(0.0001, at);
      g.exponentialRampToValueAtTime(0.06, at + 0.004);
      g.exponentialRampToValueAtTime(0.0001, at + 0.08 + Math.random() * 0.3);
    });
    o.start(at);
    o.stop(at + 0.5);
  }
}

/** An electric zap (tesla coil, red tile). */
export function zap() {
  if (!ready()) return;
  const t = ac.currentTime;
  const o = ac.createOscillator();
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(90, t);
  o.frequency.linearRampToValueAtTime(60, t + 0.2);
  chain(o, [filter('lowpass', 1800)], (g) => {
    g.setValueAtTime(0.0001, t);
    g.exponentialRampToValueAtTime(0.25, t + 0.01);
    g.exponentialRampToValueAtTime(0.0001, t + 0.22);
  });
  o.start(t);
  o.stop(t + 0.25);
  chain(noise(0.2), [filter('bandpass', 3000, 2)], (g) => {
    g.setValueAtTime(0.25, t);
    g.exponentialRampToValueAtTime(0.0001, t + 0.18);
  }).start(t);
}

/** A short bright blip (points, a safe tile). */
export function ding(up = 1) {
  if (!ready()) return;
  const t = ac.currentTime;
  const o = ac.createOscillator();
  o.type = 'triangle';
  o.frequency.setValueAtTime(880 * up, t);
  o.frequency.exponentialRampToValueAtTime(1760 * up, t + 0.08);
  chain(o, [], (g) => {
    g.setValueAtTime(0.0001, t);
    g.exponentialRampToValueAtTime(0.12, t + 0.01);
    g.exponentialRampToValueAtTime(0.0001, t + 0.25);
  });
  o.start(t);
  o.stop(t + 0.3);
}

/** A bottle cap popping: a short low thump and a bright snap. */
export function pop() {
  if (!ready()) return;
  const t = ac.currentTime + 0.01;
  const o = ac.createOscillator();
  o.frequency.setValueAtTime(420, t);
  o.frequency.exponentialRampToValueAtTime(90, t + 0.09);
  chain(o, [], (g) => {
    g.setValueAtTime(0.0001, t);
    g.exponentialRampToValueAtTime(0.6, t + 0.004);
    g.exponentialRampToValueAtTime(0.0001, t + 0.12);
  });
  o.start(t);
  o.stop(t + 0.15);
  chain(noise(0.06), [filter('highpass', 2500)], (g) => {
    g.setValueAtTime(0.5, t);
    g.exponentialRampToValueAtTime(0.0001, t + 0.05);
  }).start(t);
}

/** Fizz: bright, crackling bubbles that settle over ~1.6 s. */
export function fizz(len = 1.6) {
  if (!ready()) return;
  const t = ac.currentTime + 0.02;
  const src = noise(len);
  const crackle = ac.createGain();
  // random tiny bursts on the gain: bubbles bursting
  crackle.gain.setValueAtTime(0, t);
  for (let k = 0; k < 90; k++) {
    const at = t + Math.random() * len * 0.95;
    crackle.gain.setValueAtTime(0.25 + Math.random() * 0.75, at);
    crackle.gain.setValueAtTime(0.05, at + 0.004 + Math.random() * 0.01);
  }
  chain(src, [filter('highpass', 3500), crackle], (g) => {
    g.setValueAtTime(0.0001, t);
    g.exponentialRampToValueAtTime(0.35, t + 0.03);
    g.exponentialRampToValueAtTime(0.0001, t + len);
  }).start(t);
}

/** A dhol: the deep "dha" (pitch-dropping membrane) and, after it, the sharp "tin". */
export function dhol(power = 1, tin = true) {
  if (!ready()) return;
  const t = ac.currentTime + 0.01;
  const o = ac.createOscillator();
  o.frequency.setValueAtTime(110, t);
  o.frequency.exponentialRampToValueAtTime(48, t + 0.35);
  chain(o, [], (g) => {
    g.setValueAtTime(0.0001, t);
    g.exponentialRampToValueAtTime(0.9 * power, t + 0.006);
    g.exponentialRampToValueAtTime(0.0001, t + 0.6);
  });
  o.start(t);
  o.stop(t + 0.65);
  chain(noise(0.05), [filter('lowpass', 900)], (g) => {
    g.setValueAtTime(0.5 * power, t);
    g.exponentialRampToValueAtTime(0.0001, t + 0.04);
  }).start(t);
  if (!tin) return;
  const at = t + 0.16;
  chain(noise(0.12), [filter('bandpass', 1400, 2.5)], (g) => {
    g.setValueAtTime(0.0001, at);
    g.exponentialRampToValueAtTime(0.55 * power, at + 0.003);
    g.exponentialRampToValueAtTime(0.0001, at + 0.11);
  }).start(at);
}

/** Play `fn` when a slide timeline passes `pos` going forward only (stepping back through a build stays quiet). */
const direction = new WeakMap(); // timeline → { last, forward }
export function cue(tl, fn, pos) {
  if (!direction.has(tl)) {
    const d = { last: 0, forward: true };
    direction.set(tl, d);
    tl.eventCallback('onUpdate', () => {
      const now = tl.time();
      d.forward = now >= d.last;
      d.last = now;
    });
  }
  tl.call(() => direction.get(tl).forward && fn(), null, pos);
}

// ---- RAVION: the anthem's sound worlds, schedulable on a beat (`at` = AudioContext time) -----------------------

/** The audio context (the click that calls this is the gesture that unlocks it). */
export function context() {
  unlock();
  return ac;
}
export const isMuted = () => muted;

/** One shaped sound at `at`: a filtered noise burst, or an oscillator with an optional pitch glide. */
function hit(at, { noise: isNoise = false, f = 1000, f2, q = 1, filt = 'bandpass', wave = 'sine', dur = 0.08, gain = 0.4, attack = 0.002 }) {
  let src;
  const nodes = [];
  if (isNoise) {
    src = noise(dur + 0.06);
    const fl = filter(filt, f, q);
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, at + dur);
    nodes.push(fl);
  } else {
    src = ac.createOscillator();
    src.type = wave;
    src.frequency.setValueAtTime(f, at);
    if (f2) src.frequency.exponentialRampToValueAtTime(f2, at + dur);
  }
  const g = ac.createGain();
  [src, ...nodes, g].reduce((a, b) => a.connect(b));
  g.connect(ac.destination);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(gain, at + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.start(at);
  src.stop(at + dur + 0.08);
}
const notes = (at, freqs, gap, opts) => freqs.forEach((f, i) => hit(at + i * gap, { f, ...opts }));

function speak(at) {
  const say = () => {
    if (muted) return;
    if ('speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance('Ravion!');
      Object.assign(u, { rate: 1.05, pitch: 0.75, volume: 1 });
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    }
  };
  // the voice can't be scheduled on the audio clock: start it when the beat arrives, and add a stab so it always lands
  setTimeout(say, Math.max(0, (at - ac.currentTime) * 1000 - 60));
  hit(at, { wave: 'sawtooth', f: 220, f2: 330, dur: 0.22, gain: 0.12 });
}

export const sounds = {
  // Gaming
  keys: (at) => (hit(at, { noise: true, filt: 'highpass', f: 4000, dur: 0.03, gain: 0.35 }), hit(at + 0.04, { noise: true, filt: 'highpass', f: 4500, dur: 0.025, gain: 0.2 })),
  mouse: (at) => hit(at, { noise: true, f: 2600, q: 2.5, dur: 0.02, gain: 0.45 }),
  pad: (at) => (hit(at, { wave: 'square', f: 240, dur: 0.05, gain: 0.08 }), hit(at, { noise: true, f: 1800, q: 2, dur: 0.02, gain: 0.25 })),
  levelUp: (at) => notes(at, [523, 659, 784, 1046], 0.06, { wave: 'square', dur: 0.08, gain: 0.07 }),
  victory: (at) => notes(at, [784, 988, 1175, 1568], 0.09, { wave: 'triangle', dur: 0.2, gain: 0.14 }),
  // Fashion
  snip: (at) => (hit(at, { noise: true, f: 5200, q: 3, dur: 0.03, gain: 0.5 }), hit(at + 0.06, { noise: true, f: 4200, q: 3, dur: 0.035, gain: 0.45 })),
  sew: (at) => [0, 0.045, 0.09, 0.135].forEach((d) => hit(at + d, { noise: true, f: 1900, q: 4, dur: 0.025, gain: 0.3 })),
  heel: (at) => (hit(at, { noise: true, f: 1300, q: 5, dur: 0.05, gain: 0.5 }), hit(at, { f: 420, f2: 200, dur: 0.06, gain: 0.25 })),
  hanger: (at) => (hit(at, { wave: 'triangle', f: 1850, dur: 0.14, gain: 0.08 }), hit(at + 0.03, { wave: 'triangle', f: 2650, dur: 0.1, gain: 0.06 })),
  shutter: (at) => (hit(at, { noise: true, filt: 'highpass', f: 2200, dur: 0.035, gain: 0.45 }), hit(at + 0.055, { noise: true, filt: 'highpass', f: 1800, dur: 0.03, gain: 0.3 })),
  // Music
  scratch: (at) => (hit(at, { noise: true, f: 700, f2: 2800, q: 5, dur: 0.12, gain: 0.55 }), hit(at + 0.13, { noise: true, f: 2600, f2: 800, q: 5, dur: 0.1, gain: 0.45 })),
  sticks: (at) => (hit(at, { noise: true, filt: 'highpass', f: 3200, dur: 0.04, gain: 0.45 }), hit(at, { f: 1900, dur: 0.025, gain: 0.12 })),
  guitar: (at) => (hit(at, { wave: 'sawtooth', f: 196, dur: 0.6, gain: 0.07 }), hit(at + 0.015, { wave: 'triangle', f: 294, dur: 0.55, gain: 0.07 })),
  piano: (at) => (hit(at, { wave: 'triangle', f: 523, dur: 0.5, gain: 0.16 }), hit(at, { f: 1046, dur: 0.3, gain: 0.04 })),
  micTap: (at) => (hit(at, { f: 130, f2: 55, dur: 0.12, gain: 0.55 }), hit(at, { noise: true, filt: 'lowpass', f: 600, dur: 0.05, gain: 0.3 })),
  kick: (at) => hit(at, { f: 150, f2: 42, dur: 0.32, gain: 0.95, attack: 0.003 }),
  // Sports & Fitness, Travel (the deck lists no sounds for these two; a ball and a whoosh stand in)
  bounce: (at) => (hit(at, { f: 210, f2: 80, dur: 0.13, gain: 0.6 }), hit(at, { noise: true, f: 900, q: 1.5, dur: 0.04, gain: 0.35 })),
  whistle: (at) => (hit(at, { f: 2700, dur: 0.26, gain: 0.09 }), hit(at, { f: 2745, dur: 0.26, gain: 0.07 })),
  whoosh: (at) => hit(at, { noise: true, f: 300, f2: 3400, q: 1.2, dur: 0.38, gain: 0.4, attack: 0.12 }),
  // RAVION
  crack: (at) => (hit(at, { noise: true, filt: 'highpass', f: 3000, dur: 0.018, gain: 0.85, attack: 0.001 }), hit(at + 0.012, { noise: true, f: 6500, q: 0.8, dur: 0.38, gain: 0.32, attack: 0.01 })),
  pour: (at) => hit(at, { noise: true, f: 5200, q: 0.7, dur: 0.55, gain: 0.22, attack: 0.04 }),
  callout: (at) => speak(at),
};

/** Play a named sound now (or at an AudioContext time), unless muted or audio isn't unlocked yet. */
export function play(name, at) {
  if (!ready()) return;
  sounds[name]?.(at ?? ac.currentTime + 0.01);
}
