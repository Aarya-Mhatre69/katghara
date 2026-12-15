// Character voices through the browser's speech engine. Natural Indian voices are used when the browser has them.
import { clipKey } from "./text.js";

const synth = window.speechSynthesis;
const KEY = "katghara.voice";
let enabled = (() => { try { return localStorage.getItem(KEY) !== "off"; } catch { return true; } })();
let voices = [];
const load = () => { voices = synth?.getVoices() ?? []; };
load();
synth?.addEventListener?.("voiceschanged", load);

const FEMALE = /neerja|swara|heera|kavya|aashi|ananya|aarohi|zira|hazel|susan|female|samantha|veena|isha|google हिन्दी/i;
const MALE = /prabhat|madhur|ravi|hemant|rehaan|aarav|david|mark|george|\bmale\b|rishi|daniel/i;
// Characters in casting order, so each gets a different voice where the browser offers several.
const CASTING = { m: ["jolly", "judge", "sunny", "yadav", "sethi", "gopal", "pai", "bhola", "shetty"], f: ["nandini", "app", "doctor", "lata", "riya", "meena", "rupa"] };
// How a mood bends a delivery: [pitch, rate].
const MOOD = { angry: [0.96, 1.1], shock: [1.12, 1.04], panic: [1.1, 1.18], cry: [1.04, 0.8], sad: [0.96, 0.86], smug: [0.98, 0.95], serious: [0.96, 0.95], worried: [1.03, 0.98], happy: [1.05, 1.03] };

// One knob for how fast everyone talks.
const SPEED = 1.15;

const quality = (v) => (/natural|neural|online/i.test(v.name) ? 100 : 0)
  + (v.lang.replace("_", "-") === "en-IN" ? 50 : v.lang.startsWith("hi") ? 35 : 0)
  + (/google/i.test(v.name) ? 10 : 0);

function pick(sex, key) {
  const usable = voices.filter((v) => /^(en|hi)/.test(v.lang));
  const want = sex === "f" ? FEMALE : MALE;
  const other = sex === "f" ? MALE : FEMALE;
  let pool = usable.filter((v) => want.test(v.name) && !(sex === "m" && /female/i.test(v.name)));
  if (!pool.length) pool = usable.filter((v) => !other.test(v.name));
  if (!pool.length) pool = usable;
  pool.sort((a, b) => quality(b) - quality(a));
  const best = pool.filter((v) => quality(v) >= quality(pool[0]) - 20);
  return best[Math.max(0, CASTING[sex].indexOf(key)) % best.length];
}

// Turn on-screen copy into something a voice can read naturally.
export function speakable(text) {
  let t = String(text).replace(/[[\]“”"]/g, "").replace(/^\((.*)\)$/s, "$1").replace(/\(.*?\)/g, "")
    .replace(/₹\s?([\d,]+)/g, "$1 rupees").replace(/…/g, ", ").replace(/\s*—\s*/g, ", ").replace(/^[,\s]+/, "");
  const letters = t.replace(/[^A-Za-z]/g, "");
  if (letters && letters === letters.toUpperCase()) t = t.toLowerCase(); // or capitals get spelt out
  return t.trim();
}

// Recorded clips, when the game ships any: voice/manifest.json maps a line's key to a file.
let clips = {};
globalThis.fetch?.("voice/manifest.json").then((r) => (r.ok ? r.json() : {})).then((m) => { clips = m; }).catch(() => {});
let playing = null;

let turn = 0;
export const voice = {
  hush: false,
  get on() { return enabled && !!synth; },
  // True when this browser has at least one natural-sounding Indian voice.
  get natural() { return voices.some((v) => quality(v) >= 135); },
  toggle() {
    enabled = !enabled;
    try { localStorage.setItem(KEY, enabled ? "on" : "off"); } catch { /* private mode */ }
    if (!enabled) this.stop();
    return enabled;
  },
  stop() { turn++; synth?.cancel(); playing?.pause(); playing = null; },
  // Calls onEnd when the line finishes. Returns false if nothing will be said.
  say(text, who = {}, onEnd, mood) {
    const line = speakable(text);
    if (!enabled || this.hush || !line) return false;
    const file = clips[clipKey(who.key, line)];
    if (!file && (!synth || !voices.length)) return false;
    this.stop();
    const mine = turn;
    if (file) {
      playing = new Audio(`voice/${file}`);
      playing.playbackRate = SPEED;
      playing.onended = () => { if (mine === turn) onEnd?.(); };
      // A missing or blocked clip falls back to the browser's voice.
      const fallBack = () => {
        if (mine !== turn) return;
        delete clips[clipKey(who.key, line)];
        if (!this.say(text, who, onEnd, mood)) onEnd?.();
      };
      playing.onerror = fallBack;
      playing.play().catch(fallBack);
      return true;
    }
    const v = pick(who.sex || "m", who.key);
    const natural = v && quality(v) >= 100;
    const [mp, mr] = MOOD[mood] || [1, 1];
    // Natural voices distort when pushed far from their own pitch, so lean on them gently.
    const bend = (x) => (natural ? 1 + (x - 1) * 0.4 : x);
    const parts = line.match(/[^.!?]+[.!?]*/g)?.map((s) => s.trim()).filter(Boolean) || [line];
    parts.forEach((part, i) => {
      const u = new SpeechSynthesisUtterance(part);
      if (v) { u.voice = v; u.lang = v.lang; }
      u.pitch = Math.max(0.1, Math.min(2, bend((who.pitch ?? 1) * mp)));
      u.rate = Math.max(0.6, Math.min(1.6, (who.rate ?? 1) * mr * SPEED * (i % 2 ? 1.03 : 0.98)));
      if (i === parts.length - 1) u.onend = u.onerror = () => { if (mine === turn) onEnd?.(); };
      synth.speak(u);
    });
    return true;
  },
};
export const NARRATOR = { sex: "m", key: "judge", pitch: 0.8, rate: 0.93 };
