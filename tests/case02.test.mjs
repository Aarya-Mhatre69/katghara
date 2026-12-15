// Both cases must be playable from their data alone.
import { test } from "node:test";
import assert from "node:assert/strict";
import { PACKS, useCase } from "../js/case/current.js";
import { odds, endingFor, availableTheories } from "../js/case/rules.js";
import { hintFor } from "../js/case/hints.js";

const base = { truth: false, deal: false, bunty: false, nandini: null, told: null, doubt: 0, patience: 5, evidence: [], visited: [], visits: 4, broken: [], links: [] };

test("case 02: every exhibit can be obtained and every reference exists", () => {
  const c = PACKS.case02;
  const got = new Set([...c.CASE.given, ...c.DOCS.flatMap((d) => d.lines.map((l) => l.clue)), ...c.LOCATIONS.flatMap((l) => l.spots.map((s) => s.gives)), ...c.LINKS.map((l) => l.gives)].filter(Boolean));
  assert.deepEqual(Object.keys(c.EVIDENCE).filter((k) => !got.has(k)), []);
  for (const id of got) assert.ok(c.EVIDENCE[id], id);
  for (const l of c.LINKS) l.pair.forEach((id) => assert.ok(c.EVIDENCE[id] || c.PEOPLE[id], id));
  for (const w of c.WITNESSES) {
    assert.equal(w.objection.choices.filter((x) => x.right).length, 1, w.id);
    for (const s of w.statements) for (const id of s.breaks || []) assert.ok(c.EVIDENCE[id], id);
  }
  for (const t of Object.values(c.THEORIES)) for (const id of Object.keys(t.support)) assert.ok(c.EVIDENCE[id], id);
  assert.ok(c.DOCS.flatMap((d) => d.lines.filter((l) => l.clue)).length <= c.CASE.highlighter);
});

test("case 02: a good case wins, a bare one does not, every outcome has an ending", () => {
  useCase("case02");
  const strong = { ...base, doubt: 90, told: "first", evidence: ["kiran"] };
  assert.ok(availableTheories(strong).includes("truth"));
  assert.ok(!availableTheories(base).includes("truth"));
  assert.ok(odds(strong, "truth", ["kiran", "slab", "muster"]) >= 90);
  for (const theory of ["doubt", "alive"]) assert.ok(odds(base, theory, []) <= 15, theory);
  assert.equal(endingFor(strong, "truth", true), "sach");
  assert.equal(endingFor({ ...strong, told: "court" }, "truth", true), "spectacle");
  for (const theory of Object.keys(PACKS.case02.THEORIES)) for (const ok of [true, false]) assert.ok(PACKS.case02.ENDINGS[endingFor(base, theory, ok)]);
  for (const phase of ["prologue", "papers", "meeting", "investigate", "confront", "trial", "closing"]) assert.ok(hintFor({ ...base, phase }).length > 3, phase);
  useCase("case01");
});
