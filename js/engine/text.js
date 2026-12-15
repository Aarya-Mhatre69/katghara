// Small pure text helpers, shared by the game and the tests.
// Scripts shout in capitals; on screen they read better as sentences.
export function sentenceCase(text) {
  const letters = text.replace(/[^A-Za-z]/g, "");
  if (!letters || letters !== letters.toUpperCase()) return text;
  return text.toLowerCase()
    .replace(/(^[\s“‘(\[]*|[.?!]["”’\]]?\s+\[?)([a-z])/g, (_, lead, c) => lead + c.toUpperCase())
    .replace(/\bi\b/g, "I")
    .replace(/\b(july|august|navghar|sunny|jolly|sethi|nandini|yadav|rane)\b/g, (w) => w[0].toUpperCase() + w.slice(1))
    .replace(/\b([ap])m\b/g, (_, c) => `${c.toUpperCase()}M`);
}

// Stable name for one line by one character (FNV-1a), shared with the recording script.
export function clipKey(who, line) {
  let h = 0x811c9dc5;
  for (const c of `${who}|${line}`) h = Math.imul(h ^ c.codePointAt(0), 0x01000193) >>> 0;
  return h.toString(16).padStart(8, "0");
}
