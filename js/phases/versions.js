// The same minute, three ways: watch each telling and point at what moved.
/* global gsap */
import * as ui from "../engine/ui.js";
import { sfx } from "../engine/audio.js";
import { tellings } from "../case/versions.js";
import { S } from "../state.js";

const AT = { light: [520, 735], brick: [640, 640], sethi: [960, 560], window: [420, 228] };

function stage(st, t) {
  st.scene("lane", { weather: "rain", rain: true, music: "tension" });
  const lit = t.id === "yadav";
  const sunny = st.add("sunny", 620, 830, { mood: t.id === "sunny" ? "panic" : "angry" });
  const sethi = st.add("sethi", 960, 830, { flip: true, mood: t.id === "nandini" ? "happy" : t.id === "sunny" ? "panic" : "serious" });
  if (t.id === "yadav") sunny.pose("raise", 0);
  if (t.id === "sunny") sethi.pose("think", 0);
  const teller = t.who === "sunny" ? sunny : st.add(t.who, 1300, 850, { flip: true, scale: 0.95, mood: "serious" });
  const props = document.createElementNS("http://www.w3.org/2000/svg", "g");
  props.innerHTML = `${lit ? '<path d="M520 735 L1100 640 L1100 850Z" fill="#fff3b0" opacity=".34"/>' : ""}
    <circle cx="520" cy="735" r="24" fill="${lit ? "#fff7c8" : "#1a1624"}" stroke="#c9b79a" stroke-width="4"/>
    ${t.id === "sunny" ? '<path d="M610 610 h60 l8 62 h-76z" fill="#3b2a44" stroke="#c9b79a" stroke-width="3"/>' : '<rect x="610" y="626" width="62" height="30" rx="3" fill="#b4503a" transform="rotate(-18 640 640)"/>'}`;
  st.world.querySelector(".front").appendChild(props);
  st.cam.cut({ x: 800, y: 500, z: 1.28, r: -2 });
  st.cam.to({ x: 800, y: 500, z: 1.1 }, 3, "power1.out");
  return teller;
}

export function point(st, t, spots = AT) {
  const layer = ui.el("div", "moved");
  layer.innerHTML = `<p>What moved? Point at the one thing that cannot be true.</p>` +
    t.details.map((d) => `<button data-id="${d.id}"><i></i><span>${d.label}</span></button>`).join("");
  ui.$("#app").appendChild(layer);
  const place = () => {
    for (const d of t.details) {
      const at = st.cam.toScreen(...spots[d.at]);
      const b = layer.querySelector(`[data-id="${d.id}"]`);
      b.style.left = `${Math.max(80, Math.min(innerWidth - 80, at.x))}px`;
      b.style.top = `${Math.max(110, Math.min(innerHeight - 140, at.y))}px`;
    }
  };
  st.cam.listeners.add(place);
  place();
  gsap.from(layer.querySelectorAll("button"), { scale: 0.4, opacity: 0, stagger: 0.12, duration: 0.35, ease: "back.out(2)" });
  return new Promise((resolve) => {
    layer.addEventListener("click", (e) => {
      e.stopPropagation();
      const b = e.target.closest("button");
      if (!b) return;
      st.cam.listeners.delete(place);
      layer.remove();
      resolve(t.details.find((d) => d.id === b.dataset.id));
    });
  });
}

export async function versions(st) {
  S.caught = 0;
  ui.hideHud();
  ui.bars(true);
  await ui.card("The night before the hearing", "ONE MINUTE", "Three people will tell you 11:44. Each of them moves something.");
  for (const t of tellings(S.truth)) {
    const teller = stage(st, t);
    ui.hud({ label: "THE SAME MINUTE", when: "23:44", meters: "" });
    await ui.narrate(t.title, { tone: "yellow" });
    await ui.say(teller, t.line);
    st.freeze(true);
    const pick = await point(st, t);
    const truth = t.details.find((d) => d.wrong);
    if (pick.wrong) {
      S.caught++;
      await ui.stamp("IT MOVED", "yellow", truth.label);
      await ui.narrate(truth.why, { small: true });
    } else {
      sfx.wrong();
      await ui.narrate(pick.why, { small: true });
      await ui.stamp("IT WAS THIS", "red", truth.label);
      await ui.narrate(truth.why, { small: true });
    }
    st.freeze(false);
  }
  sfx.rain(false);
  await ui.narrate("THREE STORIES. EACH ONE NEEDS SOMEBODY ELSE TO BE [LYING].", { tone: "cyan" });
  if (S.caught) ui.toast(`You walk into court with reasonable doubt +${S.caught * 2}`);
  ui.bars(false);
}
