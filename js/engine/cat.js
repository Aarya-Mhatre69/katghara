// Agent Billu: a ginger cat who wanders into scenes. Click him for a small hint.
/* global gsap */
import { sfx } from "./audio.js";
import { voice } from "./voice.js";
import { hintFor } from "../case/hints.js";
import { S, ctx } from "../state.js";

const art = `<svg viewBox="0 0 110 100" aria-hidden="true">
  <path class="cat-tail" d="M86 82 C112 78 108 40 96 36" fill="none" stroke="#e0782f" stroke-width="12" stroke-linecap="round"/>
  <path d="M28 96 C20 60 34 46 58 48 C84 50 94 68 88 96Z" fill="#ee8a35"/><path d="M50 96 C46 74 52 66 60 66 C70 68 72 80 70 96Z" fill="#ffd9a0"/>
  <path d="M18 34 L16 4 L38 18Z M52 16 L74 2 L72 34Z" fill="#ee8a35"/><path d="M21 26 L20 11 L32 19Z M58 17 L69 10 L68 26Z" fill="#c9462f"/>
  <ellipse cx="45" cy="38" rx="31" ry="27" fill="#f59a3f"/><path d="M36 14 l4 12 M46 12 v13 M56 14 l-4 12 M16 38 h11 M63 40 h11" stroke="#c4561f" stroke-width="4" stroke-linecap="round"/>
  <g class="cat-eyes" fill="#2a1410"><ellipse cx="34" cy="37" rx="4.5" ry="6"/><ellipse cx="56" cy="37" rx="4.5" ry="6"/><circle cx="36" cy="35" r="1.6" fill="#fff"/><circle cx="58" cy="35" r="1.6" fill="#fff"/></g>
  <path d="M42 46 h7 l-3.5 4z" fill="#c9462f"/><path d="M45.5 50 q-4 6 -9 2 M45.5 50 q4 6 9 2" fill="none" stroke="#2a1410" stroke-width="2"/>
  <path d="M26 46 L4 42 M27 51 L6 55 M64 46 L86 42 M63 51 L84 55" stroke="#fff3d8" stroke-width="1.6"/>
  <path d="M22 58 Q45 70 68 58" fill="none" stroke="#2f9e8f" stroke-width="6"/><circle cx="45" cy="66" r="5" fill="#ffd23f"/>
</svg>`;

// Perches that keep clear of the dialogue box and the buttons.
const PERCH = [
  { left: "2%", top: "38%" }, { right: "2%", top: "30%" }, { left: "26%", top: "136px" },
  { right: "18%", top: "150px" }, { left: "1%", top: "52%" }, { right: "1%", top: "48%" },
];

let button, bubble, timer, away;

function leave() {
  clearTimeout(away);
  bubble?.remove();
  if (!button) return;
  const gone = button;
  button = null;
  gsap.to(gone, { scale: 0, rotation: 30, duration: 0.3, ease: "back.in(2)", onComplete: () => gone.remove() });
}

function speak() {
  sfx.meow();
  S.hints = (S.hints || 0) + 1;
  const hint = hintFor(S, ctx);
  bubble?.remove();
  bubble = document.createElement("button");
  bubble.className = "cat-bubble";
  bubble.innerHTML = `<small>AGENT BILLU · HINT ${S.hints}</small><p></p><i>tap to dismiss</i>`;
  bubble.querySelector("p").textContent = hint;
  document.querySelector("#app").appendChild(bubble);
  gsap.from(bubble, { scale: 0.4, opacity: 0, duration: 0.35, ease: "back.out(2)" });
  voice.say(hint, { sex: "f", pitch: 1.7, rate: 1.05 });
  clearTimeout(away);
  bubble.addEventListener("click", () => { leave(); schedule(); });
}

function arrive() {
  const blocked = !document.body.classList.contains("playing") || document.hidden
    || document.querySelector("#titlecard:not([hidden]), .gain, .report, #stamp:not([hidden])");
  if (button || blocked) return schedule(6);
  button = document.createElement("button");
  button.className = "cat";
  button.setAttribute("aria-label", "A cat. Click for a hint");
  button.innerHTML = art;
  Object.assign(button.style, PERCH[Math.floor(Math.random() * PERCH.length)]);
  document.querySelector("#app").appendChild(button);
  gsap.from(button, { y: 40, scale: 0, duration: 0.5, ease: "back.out(2)" });
  if (Math.random() < 0.5) sfx.meow();
  button.addEventListener("click", speak);
  away = setTimeout(() => { leave(); schedule(); }, 14000);
}

// He turns up every so often, never on a predictable beat.
export function schedule(seconds = 12 + Math.random() * 22) {
  clearTimeout(timer);
  timer = setTimeout(arrive, seconds * 1000);
}
export function summon() {
  clearTimeout(timer);
  arrive();
}
