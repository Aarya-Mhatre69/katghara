// Agent Billu's hints: a nudge toward the next thing, never the whole answer. Pure, so it is testable.
import { LOCATIONS, WITNESSES, THEORIES, EVIDENCE, PACK } from "./current.js";

const DOC_NUDGE = {
  delay: "Meow. The widow gives two times in the FIR. Subtract one from the other.",
  marble: "Sniff the post-mortem again. What colour is a brick? What colour is that dust?",
  hip: "The post-mortem measures a bruise. Would a ramming leave only that?",
  brick: "A weapon that hit a head should be messy. Read what the police say about it.",
  band: "Two lists of what was on the body. They do not match.",
};
const PLACE_NUDGE = {
  cctv: "Shops have eyes. Look across the lane.", neck: "Nurses write down what police skip.",
  signout: "Someone collected his belongings. The hospital keeps a slip.", fall: "That band talks to somebody far away. Call the daughter.",
  deposit: "Watchmen on small salaries should not have new things.", table: "Ask yourself what in Flat 401 is made of pale stone.",
  shard: "Gutters keep secrets. Try the lane.", garage: "Broken things get fixed early in the morning. Visit the bike doctor.",
};
const SHOW = ["cctv", "shard", "garage"];

export function hintFor(state, ctx = {}) {
  const has = (id) => state.evidence.includes(id);
  const own = PACK.hints;
  if (own && ["prologue", "meeting", "confront"].includes(state.phase)) return own[state.phase];
  if (own && state.phase === "papers") {
    const id = Object.keys(own.docs).find((k) => !has(k));
    return id ? own.docs[id] : "You have every clue in these pages. Close the file, lawyer.";
  }
  if (own && state.phase === "investigate") {
    const links = state.links || [];
    if (PACK.LINKS.some((l) => !links.includes(l.id) && l.pair.every((x) => PACK.PEOPLE[x] || has(x)))) return "Two pins on your board are dying to be tied. Open it.";
    if (!state.visits) return "No days left. Go to the lock-up.";
    const open = LOCATIONS.filter((l) => !state.visited.includes(l.id)).flatMap((l) => (l.spots || []).map((s) => s.gives));
    const id = Object.keys(own.places).find((k) => !has(k) && open.includes(k));
    return id ? own.places[id] : "You have dug up what matters. Head to the lock-up.";
  }
  if (own && state.phase === "closing") {
    const theory = state.deal ? PACK.dealTheory : has("kiran") ? "truth" : "doubt";
    const best = Object.entries(THEORIES[theory].support).filter(([id]) => has(id)).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([id]) => EVIDENCE[id].icon);
    return `Argue only what you can show. Start with ${best.join(" ") || "whatever you have"}.`;
  }
  switch (state.phase) {
    case "prologue": return "Meow. Watch closely. You saw a light and heard a crash. Did you actually see who fell how?";
    case "papers": {
      const missing = Object.keys(DOC_NUDGE).find((id) => !has(id));
      return missing ? DOC_NUDGE[missing] : "You have every clue in these pages. Close the file, lawyer.";
    }
    case "meeting": return "Watch where his eyes go. And a borrowed alibi is a trap with a nice smile.";
    case "investigate": {
      const links = state.links || [];
      if (has("oldfile") && !links.includes("self")) return "Your board is missing one thread. Pin yourself, lawyer.";
      if (has("neck") && has("photo") && !links.includes("again")) return "A nurse’s note and a family photo remember the same thing. Tie them on the board.";
      if (has("neck") && !has("photo")) return "Those fingers may not be the first. Look at the family on her wall.";
      if (!state.visits) return "No days left. Go and face the boy.";
      const open = LOCATIONS.filter((l) => !state.visited.includes(l.id)).flatMap((l) => (l.spots || []).map((s) => s.gives));
      const want = Object.keys(PLACE_NUDGE).find((id) => !has(id) && (open.includes(id) || (id === "fall" && !state.visited.includes("daughter"))));
      return want ? PLACE_NUDGE[want] : "You have dug up what matters. Head to the lock-up.";
    }
    case "confront": {
      const id = SHOW.find(has);
      return id ? `Put the ${EVIDENCE[id].name.toLowerCase()} on the table. He can't nap his way out of that.` : "You have nothing that places him there. Purr. Awkward.";
    }
    case "trial": {
      const w = WITNESSES.find((x) => x.id === ctx.witness);
      const s = w?.statements[ctx.statement];
      if (!s) return "Press first if unsure. Pressing costs nothing. Wrong proof costs patience.";
      if (state.broken.includes(`${w.id}:${ctx.statement}`)) return "That one is already in pieces. Try another statement.";
      if (!s.breaks) return "Nothing sticks to this line. Move along.";
      const id = s.breaks.find(has);
      if (!id) return "This line is a lie, but you never found what breaks it.";
      const nudge = own?.trial?.[w.id]?.[ctx.statement];
      if (nudge) return nudge;
      return `This line smells. Something tagged “${EVIDENCE[id].tag}” in your file disagrees. Think ${EVIDENCE[id].icon}`;
    }
    case "closing": {
      if (state.deal) return "You sold the story already. At least pin things that look like a road accident.";
      const theory = state.truth ? "truth" : "accident";
      const best = Object.entries(THEORIES[theory].support).filter(([id]) => has(id)).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([id]) => EVIDENCE[id].icon);
      return `${state.truth ? "Own what the boy did, deny what he did not." : "Without his confession, keep it modest."} Start with ${best.join(" ") || "whatever you have"}.`;
    }
    default: return "Meow.";
  }
}
