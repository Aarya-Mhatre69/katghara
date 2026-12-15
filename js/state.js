import { PACK } from "./case/current.js";

// Each case keeps its own saves and endings.
const suffix = () => (PACK.id === "case01" ? "" : `.${PACK.id}`);
const SAVE = () => `katghara.save.v1${suffix()}`;
const ENDS = () => `katghara.endings.v1${suffix()}`;

export const fresh = () => ({
  phase: "prologue",
  evidence: [],
  marked: [],
  ink: 10,
  visits: 4,
  visited: [],
  searched: [],
  deal: false,
  bunty: false,
  truth: false,
  patience: 5,
  doubt: 0,
  broken: [],
  nandini: null,
  hints: 0,
  links: [],
  confessed: false,
  caught: 0,
  ambush: null,
  told: null,
});

export const S = fresh();
// What is on screen right now, for the hint cat.
export const ctx = {};

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

export const reset = () => Object.assign(S, fresh());
export const has = (id) => S.evidence.includes(id);
export function give(id) {
  if (has(id)) return false;
  S.evidence.push(id);
  return true;
}

// One checkpoint per phase, so a player can retry the trial without replaying the night.
export function checkpoint(phase) {
  S.phase = phase;
  const all = read(SAVE(), {});
  all[phase] = structuredClone(S);
  all.last = phase;
  write(SAVE(), all);
}
export const lastPhase = () => read(SAVE(), {}).last || null;
export function restore(phase) {
  const snap = read(SAVE(), {})[phase];
  if (!snap) return false;
  Object.assign(S, fresh(), snap);
  return true;
}
export const foundEndings = () => read(ENDS(), []);
export function addEnding(key) {
  const f = foundEndings();
  if (!f.includes(key)) write(ENDS(), [...f, key]);
}
