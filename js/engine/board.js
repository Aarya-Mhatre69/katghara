// The mystery board: pin what you have, tie two things with red thread, see if it holds.
/* global gsap */
import { sfx } from "./audio.js";
import { portrait } from "../art/cast.js";
import { S, give, has } from "../state.js";
import { EVIDENCE, LINKS, PEOPLE, findLink } from "../case/current.js";

const tilt = (i) => ((i * 47) % 9) - 4;

export function openBoard() {
  if (document.querySelector(".mboard")) return;
  S.links ||= [];
  const box = document.createElement("dialog");
  box.className = "mboard panel game-overlay";
  box.setAttribute("aria-labelledby", "mboard-title");
  box.innerHTML = `<header>
      <div><h3 id="mboard-title">The Mystery Board</h3><p>Choose one pin, then another. Use arrow keys to move between pins.</p></div>
      <span class="mboard__count"></span><button class="btn btn--ghost" data-x autofocus>Close ✕</button>
    </header>
    <div class="mboard__scroll"><div class="mboard__cork">
      <svg class="mboard__threads"></svg>
      <div class="mboard__people"></div>
      <div class="mboard__clues"></div>
      <div class="mboard__notes"></div>
    </div></div>
    <div class="mboard__lens" aria-live="polite">Pick a pin to study it.</div>`;
  document.querySelector("#app").appendChild(box);
  const q = (s) => box.querySelector(s);
  const lens = q(".mboard__lens");
  let picked = null;

  const card = (id, i, person) => {
    const e = person ? PEOPLE[id] : EVIDENCE[id];
    const b = document.createElement("button");
    b.className = `pin ${person ? "pin--person" : `pin--clue pin--${e.tag}`}`;
    b.dataset.id = id;
    b.setAttribute("aria-pressed", String(id === picked));
    b.style.rotate = `${tilt(i)}deg`;
    b.innerHTML = person ? `<span class="pin__mug"></span><b>${e.name}</b>` : `<span class="pin__icon">${e.icon}</span><b>${e.name}</b>`;
    if (person) b.querySelector(".pin__mug").appendChild(portrait(id));
    return b;
  };

  const threads = () => {
    const svg = q(".mboard__threads"), base = q(".mboard__cork").getBoundingClientRect();
    const head = (id) => {
      const n = box.querySelector(`.pin[data-id="${id}"]`);
      if (!n) return null;
      const r = n.getBoundingClientRect();
      return [r.left - base.left + r.width / 2, r.top - base.top + 8];
    };
    svg.innerHTML = LINKS.filter((l) => S.links.includes(l.id)).map((l) => {
      const a = head(l.pair[0]), b = head(l.pair[1]);
      if (!a || !b) return "";
      return `<path d="M${a} Q ${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 40} ${b}"/>`;
    }).join("");
  };

  const render = () => {
    const focused = document.activeElement?.closest(".pin")?.dataset.id;
    const people = q(".mboard__people"), clues = q(".mboard__clues");
    people.replaceChildren(...Object.keys(PEOPLE).map((id, i) => card(id, i, true)));
    clues.replaceChildren(...S.evidence.map((id, i) => card(id, i + 3)));
    if (focused) q(`.pin[data-id="${CSS.escape(focused)}"]`)?.focus();
    const done = LINKS.filter((l) => S.links.includes(l.id));
    q(".mboard__notes").innerHTML = done.map((l, i) => `<div class="sticky" style="rotate:${tilt(i + 2) / 2}deg"><small>${EVIDENCE[l.pair[0]]?.icon ?? "👤"} ＋ ${EVIDENCE[l.pair[1]]?.icon ?? "👤"}</small>${l.text}</div>`).join("")
      || `<div class="sticky sticky--empty">No threads yet. Start with what the body says.</div>`;
    q(".mboard__count").textContent = `${done.length}/${LINKS.length} threads`;
    requestAnimationFrame(threads);
  };

  // The one deduction that opens a door nobody wanted opened.
  const reveal = (link) => {
    const r = document.createElement("dialog");
    r.className = "reveal game-overlay";
    r.setAttribute("aria-label", "New deduction");
    r.innerHTML = `<div class="reveal__page">${link.reveal}</div><button class="btn btn--red" autofocus>${link.button}</button>`;
    box.appendChild(r);
    r.showModal();
    sfx.thunder?.();
    gsap.from(r.querySelector(".reveal__page"), { y: 80, rotation: -8, opacity: 0, duration: 0.8, ease: "expo.out" });
    gsap.from(r.querySelectorAll("p"), { opacity: 0, stagger: 0.7, delay: 0.5 });
    r.querySelector("button").addEventListener("click", () => r.close());
    r.addEventListener("close", () => r.remove());
  };

  const tie = (a, b) => {
    const link = findLink(a, b);
    if (!link) {
      sfx.wrong();
      lens.textContent = "The thread slips off. Those two don’t explain each other.";
      for (const id of [a, b]) gsap.fromTo(box.querySelector(`.pin[data-id="${id}"]`), { x: -7 }, { x: 0, duration: 0.5, ease: "elastic.out(1.4,0.25)" });
      return;
    }
    if (S.links.includes(link.id)) { lens.textContent = link.text; return; }
    S.links.push(link.id);
    sfx.found();
    lens.textContent = `Thread holds: ${link.text}`;
    const fresh = link.gives && give(link.gives);
    render();
    requestAnimationFrame(() => {
      const path = q(".mboard__threads").lastElementChild;
      if (path) gsap.fromTo(path, { strokeDasharray: path.getTotalLength(), strokeDashoffset: path.getTotalLength() }, { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" });
    });
    if (fresh && link.reveal) reveal(link);
  };

  const repaintPins = () => box.querySelectorAll(".pin").forEach((n) => {
    const selected = n.dataset.id === picked;
    n.classList.toggle("on", selected);
    n.setAttribute("aria-pressed", String(selected));
  });
  box.addEventListener("close", () => { window.removeEventListener("resize", threads); box.remove(); });
  box.addEventListener("keydown", (e) => {
    const pin = e.target.closest(".pin");
    const direction = ["ArrowLeft", "ArrowUp"].includes(e.key) ? -1
      : ["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : 0;
    if (!direction || !pin || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const pins = [...box.querySelectorAll(".pin")];
    pins[(pins.indexOf(pin) + direction + pins.length) % pins.length].focus();
  });
  box.addEventListener("click", (e) => {
    if (e.target.closest("[data-x]")) return box.close();
    const pin = e.target.closest(".pin");
    if (!pin) return;
    const id = pin.dataset.id;
    sfx.pop();
    if (picked && picked !== id) {
      const a = picked;
      picked = null;
      repaintPins();
      return tie(a, id);
    }
    picked = picked === id ? null : id;
    repaintPins();
    lens.textContent = picked ? (PEOPLE[id]?.note ?? EVIDENCE[id].desc) : "Pick a pin to study it.";
  });
  window.addEventListener("resize", threads);
  render();
  box.showModal();
  setTimeout(() => { if (box.open) threads(); }, 420);
  gsap.from(box, { opacity: 0, duration: 0.3 });
  sfx.paper();
  if (!has("fir")) lens.textContent = "Nothing from the chargesheet yet.";
}
