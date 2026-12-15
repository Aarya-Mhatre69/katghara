// Which case is on the table. Importers see these bindings change when the case does.
import * as one from "./case01.js";
import * as oneBoard from "./links.js";
import * as two from "./case02.js";

export const PACKS = { case01: { ...one, ...oneBoard, id: "case01" }, case02: { ...two, id: "case02" } };
export let PACK, CASE, EVIDENCE, DOCS, LOCATIONS, WITNESSES, THEORIES, ENDINGS, TRUTH, LINKS, PEOPLE;

export function useCase(id) {
  PACK = PACKS[id] || PACKS.case01;
  ({ CASE, EVIDENCE, DOCS, LOCATIONS, WITNESSES, THEORIES, ENDINGS, TRUTH, LINKS, PEOPLE } = PACK);
}
export const findLink = (a, b) => LINKS.find((l) => l.pair.includes(a) && l.pair.includes(b) && a !== b);
useCase("case01");
