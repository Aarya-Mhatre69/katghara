// Verdict arithmetic. Pure functions so tests can run them in Node.
import { THEORIES, PACK } from "./current.js";

export const MAX_PINS = 3;
// Cross-examination alone should not win the case: the closing still has to be right.
const DOUBT_WEIGHT = 0.6;

export function availableTheories(state) {
  return Object.entries(THEORIES)
    .filter(([, t]) => !t.needsTruth || state.truth || state.evidence?.includes(PACK.truthEvidence))
    .map(([key]) => key)
    .filter((key) => !state.deal || key === (PACK.dealTheory || "accident"));
}

export function score(state, theory, pins) {
  const support = pins.slice(0, MAX_PINS).reduce((n, id) => n + (THEORIES[theory].support[id] || 0), 0);
  // Threads tied on the mystery board make the true story easier to tell.
  const threads = theory === "truth" ? Math.min(12, (state.links?.length || 0) * 2) : 0;
  return Math.round(state.doubt * DOUBT_WEIGHT) + support + threads;
}

// Percentage chance that the bench accepts the theory.
export function odds(state, theory, pins) {
  if (theory === "alibi") {
    // The camera footage comes out in rebuttal. A bought witness makes it hopeless.
    if (state.bunty) return 0;
    const p = 12 + (score(state, theory, pins) - 50) * 0.5;
    return Math.round(Math.max(3, Math.min(25, p)));
  }
  const p = 50 + (score(state, theory, pins) - THEORIES[theory].threshold) * 2.4;
  return Math.round(Math.max(4, Math.min(96, p)));
}

export function endingFor(state, theory, accepted) {
  if (PACK.endingFor) return PACK.endingFor(state, theory, accepted);
  if (state.bunty) return "struckoff";
  if (state.deal) return "sold";
  if (!accepted) return "convicted";
  if (theory === "truth") return state.nandini !== "door" ? "half" : state.confessed ? "katghara" : "insaaf";
  if (theory === "widow") return "cleanwin";
  if (theory === "accident") return "easy";
  return "cleanwin"; // a lucky alibi: acquitted with the truth never tested
}

export function rank(state, ending) {
  const base = PACK.rankBase?.[ending] ?? { katghara: 70, insaaf: 60, half: 40, cleanwin: 35, easy: 25, sold: 5, struckoff: 0, convicted: 5 }[ending];
  const points = base + Math.min(30, Math.round(state.doubt / 3)) + Math.min(10, state.evidence.length) - (5 - state.patience) * 2;
  const clamped = Math.max(0, Math.min(100, points));
  const title = clamped >= 85 ? "Senior Counsel" : clamped >= 65 ? "Sharp Vakil" : clamped >= 45 ? "Promising Junior" : clamped >= 25 ? "Tareekh Collector" : "Notary, At Best";
  return { points: clamped, title };
}
