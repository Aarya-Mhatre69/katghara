// Synthesised sound: effects, rain, and three looping moods. No audio files.
let ctx, master, musicBus, noiseBuf;
let muted = false;
let timer = null, step = 0, mood = null;
let rainNode = null;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.6;
    master.connect(ctx.destination);
    musicBus = ctx.createGain();
    musicBus.gain.value = 0.55;
    musicBus.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone({ type = "sine", from = 440, to = from, dur = 0.12, vol = 0.3, delay = 0, bus, attack = 0.005 }) {
  if (!ensure()) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(1, to), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(bus || master);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function noise({ dur = 0.3, vol = 0.25, from = 800, to = from, delay = 0, q = 1, type = "bandpass" }) {
  if (!ensure()) return;
  const t = ctx.currentTime + delay;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.Q.value = q;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(master);
  src.start(t, Math.random(), dur + 0.05);
}

// ---------- music ----------
const N = (semi) => 220 * 2 ** (semi / 12);
const MOODS = {
  // office: lazy plucked pattern, a little hopeful
  office: { every: 300, play(i) {
    const seq = [0, null, 7, 12, null, 10, 7, null, 3, null, 10, 15, null, 12, 7, null];
    const n = seq[i % seq.length];
    if (n != null) tone({ type: "triangle", from: N(n), dur: 0.5, vol: 0.09, bus: musicBus });
    if (i % 8 === 0) tone({ type: "sine", from: N([-12, -12, -9, -5][(i / 8) % 4]), dur: 2.2, vol: 0.14, bus: musicBus, attack: 0.1 });
  } },
  // court: slow low drone with a clock-like pulse
  court: { every: 500, play(i) {
    if (i % 8 === 0) [-24, -17, -12].forEach((n) => tone({ type: "sine", from: N(n), dur: 4.2, vol: 0.09, bus: musicBus, attack: 1 }));
    if (i % 2 === 0) tone({ type: "triangle", from: N(i % 4 === 0 ? 12 : 7), dur: 0.08, vol: 0.025, bus: musicBus });
  } },
  // tension: heartbeat and a rising minor line
  tension: { every: 210, play(i) {
    if (i % 4 === 0) tone({ from: 70, to: 40, dur: 0.18, vol: 0.45, bus: musicBus });
    if (i % 4 === 1) tone({ from: 60, to: 38, dur: 0.16, vol: 0.3, bus: musicBus });
    const seq = [0, 3, 7, 8, 7, 3, 2, 3];
    if (i % 2 === 0) tone({ type: "sawtooth", from: N(seq[(i / 2) % 8] - 12), dur: 0.3, vol: 0.025, bus: musicBus });
  } },
  // night: two sparse bell notes over the rain
  night: { every: 900, play(i) {
    const seq = [0, null, 3, null, null, -2, null, null];
    const n = seq[i % seq.length];
    if (n != null) tone({ from: N(n), dur: 2.4, vol: 0.07, bus: musicBus, attack: 0.05 });
    if (i % 8 === 0) tone({ from: N(-24), dur: 6, vol: 0.12, bus: musicBus, attack: 1.5 });
  } },
};

export const sfx = {
  unlock: () => ensure(),
  get muted() { return muted; },
  setMuted(m) {
    muted = m;
    if (master) master.gain.value = m ? 0 : 0.6;
  },
  music(name) {
    if (mood === name) return;
    mood = name;
    clearInterval(timer);
    if (!name || !MOODS[name]) return;
    step = 0;
    timer = setInterval(() => { if (!muted && !document.hidden && ctx) MOODS[name].play(step++); }, MOODS[name].every);
  },
  // lower the music while someone is talking
  duck(on) { if (musicBus) musicBus.gain.setTargetAtTime(on ? 0.22 : 0.55, ctx.currentTime, 0.15); },
  rain(on) {
    if (!ensure()) return;
    if (!on) { rainNode?.stop(); rainNode = null; return; }
    if (rainNode) return;
    rainNode = ctx.createBufferSource();
    rainNode.buffer = noiseBuf;
    rainNode.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 2200;
    const g = ctx.createGain();
    g.gain.value = 0.11;
    rainNode.connect(f).connect(g).connect(master);
    rainNode.start();
  },
  meow() { tone({ type: "sawtooth", from: 520, to: 900, dur: 0.14, vol: 0.06 }); tone({ type: "triangle", from: 900, to: 430, dur: 0.42, vol: 0.12, delay: 0.12 }); },
  blip: (pitch = 1) => tone({ type: "square", from: (330 + Math.random() * 120) * pitch, dur: 0.04, vol: 0.03 }),
  click: () => tone({ type: "triangle", from: 700, to: 500, dur: 0.05, vol: 0.12 }),
  pop: () => tone({ from: 520, to: 980, dur: 0.09, vol: 0.22 }),
  paper: () => noise({ dur: 0.22, vol: 0.14, from: 2500, to: 7000, q: 0.6 }),
  marker: () => noise({ dur: 0.3, vol: 0.14, from: 1200, to: 2600, q: 6 }),
  whoosh: () => noise({ dur: 0.38, vol: 0.2, from: 300, to: 4000, q: 0.7 }),
  whip: () => noise({ dur: 0.18, vol: 0.2, from: 4000, to: 600, q: 0.8 }),
  thunder: () => { noise({ dur: 2.2, vol: 0.55, from: 500, to: 40, type: "lowpass" }); tone({ from: 60, to: 28, dur: 1.8, vol: 0.35 }); },
  impact: () => { noise({ dur: 0.35, vol: 0.5, from: 900, to: 80, type: "lowpass" }); tone({ from: 120, to: 35, dur: 0.4, vol: 0.55 }); },
  gavel(n = 1) {
    for (let i = 0; i < n; i++) {
      tone({ type: "triangle", from: 220, to: 90, dur: 0.14, vol: 0.55, delay: i * 0.28 });
      noise({ dur: 0.07, vol: 0.4, from: 1400, to: 600, delay: i * 0.28 });
    }
  },
  objection: () => { [196, 247, 294].forEach((f) => tone({ type: "sawtooth", from: f, to: f * 1.5, dur: 0.45, vol: 0.09 })); noise({ dur: 0.25, vol: 0.3, from: 800, to: 5000 }); },
  found: () => { [659, 880, 1319].forEach((f, i) => tone({ type: "triangle", from: f, dur: 0.3, vol: 0.13, delay: i * 0.08 })); },
  wrong: () => { tone({ type: "square", from: 160, to: 110, dur: 0.3, vol: 0.12 }); },
  freeze: () => { tone({ type: "sawtooth", from: 900, to: 60, dur: 0.6, vol: 0.1 }); noise({ dur: 0.7, vol: 0.16, from: 6000, to: 200, q: 2 }); },
  buzz: () => { for (let i = 0; i < 3; i++) tone({ type: "square", from: 140, to: 120, dur: 0.07, vol: 0.06, delay: i * 0.1 }); },
  tick: () => tone({ type: "square", from: 2400, to: 2000, dur: 0.02, vol: 0.04 }),
  murmur: () => { for (let i = 0; i < 14; i++) tone({ type: "sawtooth", from: 90 + Math.random() * 120, to: 80 + Math.random() * 100, dur: 0.3, vol: 0.02, delay: Math.random() * 0.9, attack: 0.08 }); },
  win: () => { [523, 659, 784, 1047].forEach((f, i) => tone({ type: "triangle", from: f, dur: 0.45, vol: 0.14, delay: i * 0.14 })); },
  sad: () => { [523, 494, 466, 392].forEach((f, i) => tone({ type: "triangle", from: f, to: f * 0.97, dur: 0.6, vol: 0.12, delay: i * 0.34 })); },
};
