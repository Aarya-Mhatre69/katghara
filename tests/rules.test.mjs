import { PACKS } from "../js/case/current.js";
// node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import { DOCS, EVIDENCE, LOCATIONS, WITNESSES, THEORIES, ENDINGS, CASE } from "../js/case/case01.js";
import { odds, endingFor, availableTheories, score } from "../js/case/rules.js";

const base = { truth: false, deal: false, bunty: false, nandini: null, doubt: 0, patience: 5, evidence: [] };
const fileClues = DOCS.flatMap((d) => d.lines.map((l) => l.clue).filter(Boolean));
const given = CASE.given;

for (const [id, pack] of Object.entries(PACKS)) {
  test(`${id}: every exhibit has a reachable source`, () => {
    const found = new Set(pack.CASE.given);
    for (const doc of pack.DOCS) {
      for (const line of doc.lines) if (line.clue) found.add(line.clue);
    }

    // A reward can unlock another location or link, but cannot unlock itself.
    let before;
    do {
      before = found.size;
      for (const loc of pack.LOCATIONS) {
        if (loc.needs && !loc.needs.some((key) => found.has(key))) continue;
        // callRiya in investigate.js grants this outside the hotspot data.
        if (id === "case01" && loc.call && loc.id === "daughter") found.add("fall");
        for (const spot of loc.spots || []) if (spot.gives) found.add(spot.gives);
      }
      for (const link of pack.LINKS) {
        if (link.gives && link.pair.every((key) => found.has(key) || pack.PEOPLE[key])) {
          found.add(link.gives);
        }
      }
    } while (found.size !== before);

    const missing = Object.keys(pack.EVIDENCE).filter((key) => !found.has(key));
    assert.deepEqual(missing, [], `${id}: unreachable exhibits: ${missing.join(", ")}`);
    for (const key of found) assert.ok(pack.EVIDENCE[key], `${id}: unknown exhibit ${key}`);
  });
}

test("case 01: every witness and theory reference exists", () => {
  for (const w of WITNESSES) for (const s of w.statements) for (const id of s.breaks || []) assert.ok(EVIDENCE[id], id);
  for (const t of Object.values(THEORIES)) for (const id of Object.keys(t.support)) assert.ok(EVIDENCE[id], id);
});

test("there is enough ink for every clue", () => {
  assert.ok(new Set(fileClues).size < CASE.highlighter);
  assert.ok(fileClues.length <= CASE.highlighter);
});

test("each witness has an objection with exactly one right answer", () => {
  for (const w of WITNESSES) assert.equal(w.objection.choices.filter((c) => c.right).length, 1, w.id);
});

test("the daughter is locked behind the band", () => {
  assert.ok(LOCATIONS.find((l) => l.id === "daughter").needs.every((id) => EVIDENCE[id]));
});

test("a strong, truthful defence is very likely to succeed", () => {
  const s = { ...base, truth: true, doubt: 90, nandini: "door" };
  assert.ok(odds(s, "truth", ["fall", "marble", "cctv"]) >= 90);
  assert.equal(endingFor(s, "truth", true), "insaaf");
  assert.equal(endingFor({ ...s, nandini: "throat" }, "truth", true), "half");
});

test("an unprepared defence is very unlikely to succeed", () => {
  for (const theory of ["accident", "widow", "alibi"]) assert.ok(odds(base, theory, []) <= 15, theory);
});

test("pinning the widow is harder than telling the truth", () => {
  const s = { ...base, truth: true, doubt: 45 };
  const pins = ["fall", "marble", "table"];
  assert.ok(odds(s, "truth", pins) > odds(s, "widow", pins));
});

test("truth needs a confession; the envelope allows only an accident", () => {
  assert.ok(!availableTheories(base).includes("truth"));
  assert.ok(availableTheories({ ...base, truth: true }).includes("truth"));
  assert.deepEqual(availableTheories({ ...base, truth: true, deal: true }), ["accident"]);
});

test("a perfect cross-examination still needs a sound closing", () => {
  const s = { ...base, truth: true, doubt: 110 };
  assert.ok(odds(s, "truth", []) < 60);
  assert.ok(odds(s, "truth", ["fall", "marble", "cctv"]) >= 90);
});

test("only three pins count", () => {
  assert.equal(score(base, "truth", ["fall", "marble", "cctv", "neck"]), score(base, "truth", ["fall", "marble", "cctv"]));
});

test("every outcome leads to a written ending", () => {
  for (const theory of Object.keys(THEORIES))
    for (const accepted of [true, false])
      for (const flags of [{}, { deal: true }, { bunty: true }, { nandini: "door" }])
        assert.ok(ENDINGS[endingFor({ ...base, ...flags }, theory, accepted)]);
});

test("the cat always has something to say, and never crashes", async () => {
  const { hintFor } = await import("../js/case/hints.js");
  const state = { ...base, visited: [], visits: 4, broken: [] };
  for (const phase of ["prologue", "papers", "meeting", "investigate", "confront", "trial", "closing"]) {
    for (const evidence of [[], Object.keys(EVIDENCE)]) assert.ok(hintFor({ ...state, phase, evidence }).length > 3, phase);
  }
  for (const w of WITNESSES) w.statements.forEach((_, i) => assert.ok(hintFor({ ...state, phase: "trial", evidence: given }, { witness: w.id, statement: i })));
});

test("tying the board and stepping into the box unlocks the last ending", async () => {
  const { LINKS, PEOPLE, findLink } = await import("../js/case/links.js");
  const { LOCATIONS } = await import("../js/case/case01.js");
  const gettable = new Set([...Object.keys(PEOPLE), ...LINKS.map((l) => l.gives).filter(Boolean),
    ...Object.entries(EVIDENCE).filter(([, e]) => e.tag !== "found").map(([id]) => id),
    ...LOCATIONS.flatMap((l) => (l.spots || []).map((s) => s.gives).filter(Boolean)), "fall"]);
  for (const l of LINKS) {
    l.pair.forEach((id) => assert.ok(gettable.has(id), `${l.id} needs ${id}`));
    assert.equal(findLink(l.pair[1], l.pair[0]), l);
  }
  assert.equal(findLink("marble", "marble"), undefined);
  const state = { ...base, truth: true, nandini: "door", confessed: true };
  assert.equal(endingFor(state, "truth", true), "katghara");
  assert.equal(endingFor({ ...state, confessed: false }, "truth", true), "insaaf");
});

test("shouted captions read as sentences, and recorded lines have stable names", async () => {
  const { sentenceCase } = await import("../js/engine/text.js");
  assert.equal(sentenceCase("ONE [SLAP]. ONE [STAR]. ONE JOB, GONE."), "One [slap]. One [star]. One job, gone.");
  assert.equal(sentenceCase("NAVGHAR. 9 JULY. [11:05 PM]."), "Navghar. 9 July. [11:05 PM].");
  assert.equal(sentenceCase("Already a sentence."), "Already a sentence.");
  const { clipKey } = await import("../js/engine/text.js");
  assert.equal(clipKey("jolly", "Nothing further."), clipKey("jolly", "Nothing further."));
  assert.notEqual(clipKey("jolly", "Nothing further."), clipKey("app", "Nothing further."));
});

test("every telling of 23:44 has three details and exactly one that moved", async () => {
  const { tellings } = await import("../js/case/versions.js");
  for (const truth of [true, false]) {
    const all = tellings(truth);
    assert.equal(all.length, 3);
    assert.equal(all.some((t) => t.id === "sunny"), truth);
    for (const t of all) {
      assert.equal(t.details.length, 3);
      assert.equal(t.details.filter((d) => d.wrong).length, 1, t.id);
      assert.equal(new Set(t.details.map((d) => d.at)).size, 3, t.id);
    }
  }
});
