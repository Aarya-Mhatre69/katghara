// Boot, title screen, phase order, checkpoints.
/* global gsap */
import * as ui from "./engine/ui.js";
import { sfx } from "./engine/audio.js";
import { voice } from "./engine/voice.js";
import * as cat from "./engine/cat.js";
import { openBoard } from "./engine/board.js";
import { landing } from "./engine/landing.js";
import { Stage } from "./engine/stage.js";
import { S, reset, checkpoint, restore, lastPhase, foundEndings } from "./state.js";
import { ENDINGS, CASE, PACK, PACKS, useCase } from "./case/current.js";
import * as two from "./phases/case02.js";
import { prologue } from "./phases/prologue.js";
import { papers } from "./phases/papers.js";
import { firstMeeting, confrontation } from "./phases/interview.js";
import { investigate } from "./phases/investigate.js";
import { trial } from "./phases/court.js";
import { closing } from "./phases/closing.js";
import { versions } from "./phases/versions.js";

const ONE = [
  { id: "prologue", label: "The night", run: prologue },
  { id: "papers", label: "The file", run: papers },
  { id: "meeting", label: "The client", run: firstMeeting },
  { id: "investigate", label: "The city", run: investigate },
  { id: "confront", label: "The truth", run: confrontation },
  { id: "versions", label: "One minute", run: versions },
  { id: "trial", label: "The trial", run: trial },
  { id: "closing", label: "The verdict", run: closing },
];

const TWO = [
  { id: "prologue", label: "The immersion", run: two.prologue },
  { id: "papers", label: "The file", run: papers },
  { id: "meeting", label: "The client", run: two.firstMeeting },
  { id: "investigate", label: "The city", run: investigate },
  { id: "versions", label: "The video", run: two.video },
  { id: "confront", label: "The sister", run: two.confrontation },
  { id: "trial", label: "The trial", run: trial },
  { id: "closing", label: "The verdict", run: closing },
];
const phases = () => (PACK.id === "case02" ? TWO : ONE);

const CASE_KEY = "katghara.case";
try { useCase(localStorage.getItem(CASE_KEY)); } catch { /* private mode */ }

ui.bindInput();
const st = new Stage();

const chip = (i) => {
  ui.$("#progress").innerHTML = phases().map((p, n) => `<i class="${n < i ? "done" : n === i ? "now" : ""}" title="${p.label}"></i>`).join("");
};

async function play(from) {
  ui.$("#title").hidden = true;
  document.body.classList.add("playing");
  const PHASES = phases();
  for (let i = PHASES.findIndex((p) => p.id === from); i < PHASES.length; i++) {
    checkpoint(PHASES[i].id);
    chip(i);
    ui.closePanel();
    voice.stop();
    if (PHASES[i].id === from) cat.schedule(9);
    await PHASES[i].run(st);
  }
}

function title() {
  st.scene("poster", { weather: "dust" });
  const jolly = st.add("jolly", 800, 1262, { scale: 1.75, mood: "smug", outfit: "casual" });
  jolly.pose("crossed", 0);
  const narrow = () => innerWidth / innerHeight < 1;
  st.cam.cut({ x: 800, y: narrow() ? 590 : 470, z: 1, ry: -3 });
  gsap.to(st.cam.s, { z: 1.05, ry: 3, duration: 12, yoyo: true, repeat: -1, ease: "sine.inOut", onUpdate: st.cam.apply });
  // Everything on the poster that belongs to one case.
  const paint = () => {
    const last = lastPhase();
    ui.$("#found").textContent = `${foundEndings().length}/${Object.keys(ENDINGS).length} endings found`;
    ui.$("#btn-continue").hidden = !last || last === "prologue";
    if (last) ui.$("#btn-continue").textContent = `Continue · ${phases().find((p) => p.id === last)?.label}`;
    ui.$(".t__pitch p").textContent = CASE.pitch;
    document.querySelectorAll(".t__case").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === PACK.id)));
  };
  ui.$(".t__cases").innerHTML = Object.values(PACKS).map((c) => `<button class="t__case" data-id="${c.id}">${c.CASE.label}</button>`).join("");
  ui.$(".t__cases").addEventListener("click", (e) => {
    const b = e.target.closest(".t__case");
    if (!b) return;
    useCase(b.dataset.id);
    try { localStorage.setItem(CASE_KEY, PACK.id); } catch { /* private mode */ }
    sfx.click();
    paint();
  });
  paint();
  const cont = ui.$("#btn-continue");
  gsap.from("#title .t__low > *, #title .t__top", { y: 24, opacity: 0, stagger: 0.12, delay: 0.5, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity" });
  landing(st);

  const start = (from, load) => {
    sfx.unlock();
    gsap.killTweensOf(st.cam.s);
    if (load) restore(from); else reset();
    play(from);
  };
  ui.$("#btn-new").addEventListener("click", () => start("prologue", false));
  cont.addEventListener("click", () => start(lastPhase(), true));
}

ui.$("#btn-file").addEventListener("click", () => { if (!document.querySelector(".drawer")) openBoard(); });
ui.$("#btn-fast").addEventListener("click", (e) => {
  const on = e.currentTarget.getAttribute("aria-pressed") !== "true";
  e.currentTarget.setAttribute("aria-pressed", String(on));
  ui.setFast(on);
});
ui.$("#btn-mute").addEventListener("click", (e) => {
  sfx.setMuted(!sfx.muted);
  e.currentTarget.textContent = sfx.muted ? "🔇" : "🔊";
});
ui.$("#btn-voice").classList.toggle("off", !voice.on);
ui.$("#btn-voice").addEventListener("click", (e) => { e.currentTarget.classList.toggle("off", !voice.toggle()); });
const effectsButton = ui.$("#btn-fx");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
function setEffectsEnabled(enabled) {
  st.setEffectsEnabled(enabled);
  effectsButton.classList.toggle("off", !enabled);
  effectsButton.setAttribute("aria-pressed", String(enabled));
}

setEffectsEnabled(!reducedMotion.matches);
reducedMotion.addEventListener("change", (e) => setEffectsEnabled(!e.matches));
effectsButton.addEventListener("click", () => setEffectsEnabled(effectsButton.getAttribute("aria-pressed") !== "true"));
ui.$("#btn-more").addEventListener("click", (e) => {
  const more = ui.$("#more");
  more.hidden = !more.hidden;
  e.currentTarget.setAttribute("aria-expanded", String(!more.hidden));
});
ui.$("#btn-home").addEventListener("click", () => { location.hash = ""; location.reload(); });

// ?debug exposes the game for automated playthroughs.
if (new URLSearchParams(location.search).has("debug")) window.__kg = { st, ui, S, play, restore, cat };

if (location.hash === "#trial" && restore("trial")) {
  history.replaceState(null, "", location.pathname + location.search);
  // Audio needs a tap before it can start, so ask for one.
  ui.$("#title").hidden = true;
  document.body.classList.add("playing");
  st.scene("court");
  ui.card("Checkpoint", "THE TRIAL", "Same evidence. Another day in court.").then(() => { sfx.unlock(); play("trial"); });
} else {
  title();
}
