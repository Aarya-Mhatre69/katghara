// Study the chargesheet: highlight the lines that don't sit right.
/* global gsap */
import * as ui from "../engine/ui.js";
import { sfx } from "../engine/audio.js";
import { DOCS } from "../case/current.js";
import { S, give, has } from "../state.js";

const CLUES = [...new Set(DOCS.flatMap((d) => d.lines.map((l) => l.clue).filter(Boolean)))];

export async function papers(st) {
  st.scene("office", { weather: "dust", music: "office" });
  st.add("jolly", 800, 830, { scale: 1.05, mood: "serious", outfit: "casual" }).pose("crossed", 0);
  st.cam.cut({ x: 800, y: 480, z: 1.4 });
  await ui.narrate("READ THE FILE. HIGHLIGHT WHAT [SMELLS WRONG].");

  const p = ui.panel("desk");
  let doc = DOCS[0].id;
  const note = (msg, tone = "") => {
    const n = p.querySelector(".desk__note");
    n.textContent = msg;
    n.className = `desk__note ${tone}`;
    gsap.fromTo(n, { scale: 0.92 }, { scale: 1, duration: 0.3, ease: "back.out(3)" });
  };
  p.innerHTML = `<div class="desk__top">
      <div class="tabs">${DOCS.map((d) => `<button class="tab" data-doc="${d.id}">${d.title}</button>`).join("")}</div>
      <div class="desk__stats"><span class="ink"></span><span class="count"></span></div>
    </div>
    <article class="paper"></article>
    <div class="desk__bottom"><div class="desk__note">Jolly: Tap a line to highlight it. The ink is cheap and there isn’t much.</div>
      <button class="btn btn--ghost" data-file>Case file</button><button class="btn" data-go>Close the file →</button></div>`;

  const render = () => {
    const d = DOCS.find((x) => x.id === doc);
    p.querySelectorAll(".tab").forEach((t) => t.classList.toggle("on", t.dataset.doc === doc));
    p.querySelector(".paper").innerHTML = `<div class="paper__stamp">${d.stamp}</div><h2>${d.title}</h2>${d.lines.map((l, i) => {
      const key = `${d.id}:${i}`;
      const state = S.marked.includes(key) ? (l.clue ? "hit" : "miss") : "";
      return `<button class="line ${state}" data-i="${i}"><span>${l.t}</span></button>`;
    }).join("")}`;
    p.querySelector(".ink").textContent = `🖍 ${S.ink} strokes`;
    p.querySelector(".count").textContent = `🔎 ${CLUES.filter(has).length}/${CLUES.length} clues`;
  };
  render();

  await new Promise((resolve) => {
    p.addEventListener("click", async (e) => {
      if (document.querySelector(".gain")) return; // an exhibit card is still on screen
      const tab = e.target.closest(".tab");
      if (tab) { doc = tab.dataset.doc; sfx.paper(); return render(); }
      if (e.target.closest("[data-file]")) return ui.caseFile();
      if (e.target.closest("[data-go]")) return resolve();
      const line = e.target.closest(".line");
      if (!line) return;
      const d = DOCS.find((x) => x.id === doc);
      const l = d.lines[+line.dataset.i];
      const key = `${doc}:${line.dataset.i}`;
      if (S.marked.includes(key)) return;
      if (S.ink <= 0) return note("Jolly: The highlighter is dead. Like my credit at Gopal’s.", "bad");
      const returnFocus = line.matches(":focus-visible");
      S.ink--;
      S.marked.push(key);
      sfx.marker();
      if (l.clue) {
        render();
        if (give(l.clue)) await ui.gain(l.clue);
        note("Jolly: Now THAT is interesting.", "good");
      } else note(`Jolly: ${l.miss || "Nothing there. Just police English."}`, "bad");
      render();
      if (returnFocus && doc === d.id && document.activeElement === document.body) {
        p.querySelector(`.line[data-i="${line.dataset.i}"]`)?.focus();
      }
    });
  });
  ui.closePanel();
}
