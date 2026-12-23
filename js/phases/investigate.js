// The city: a few visits, more places than visits.
/* global gsap */
import * as ui from "../engine/ui.js";
import { sfx } from "../engine/audio.js";
import { startHunt } from "../engine/hunt.js";
import { openBoard } from "../engine/board.js";
import { CASE, LOCATIONS, EVIDENCE, PACK } from "../case/current.js";
import { offers } from "./case02.js";
import { S, give, has } from "../state.js";

const meters = () => `<div class="meter-block"><small>VISITS LEFT</small><div class="pips">${"<i></i>".repeat(S.visits)}${'<i class="off"></i>'.repeat(CASE.visits - S.visits)}</div></div>`;
const unlocked = (l) => !l.needs || l.needs.some(has);

function pickLocation(st) {
  st.scene("map", { music: "office" });
  st.cam.cut({ x: 800, y: 470, z: 1.15 });
  st.cam.to({ x: 800, y: 450, z: 1 }, 1.4, "power2.out");
  ui.hud({ label: "INVESTIGATION", when: `${CASE.day + (CASE.visits - S.visits) * 3} ${CASE.month}`, meters: meters() });
  const p = ui.panel("city");
  p.innerHTML = `<div class="city__head"><h2>Where to, vakil saab?</h2><p>${S.visits ? "Each visit burns a few days." : "No days left. The hearing is here."}</p></div>
    <div class="city__grid">${LOCATIONS.map((l) => {
      const done = S.visited.includes(l.id), lock = !unlocked(l);
      return `<button class="place ${done ? "done" : ""}" data-id="${l.id}" ${done || lock || !S.visits ? "disabled" : ""}>
        <span>${lock ? "🔒" : done ? "✔" : "📍"}</span><b>${l.name}</b><small>${lock ? l.lockedSub : l.sub}</small></button>`;
    }).join("")}</div>
    <div class="city__foot"><button class="btn btn--red" data-file>🧵 Mystery board (${S.evidence.length} pins)</button><button class="btn" data-go>Go to the lock-up →</button></div>`;
  return new Promise((resolve) => {
    p.addEventListener("click", async (e) => {
      if (e.target.closest("[data-file]")) return openBoard();
      if (e.target.closest("[data-go]")) {
        if (S.visits > 0) {
          const c = await ui.choose(`You still have ${S.visits} visit${S.visits > 1 ? "s" : ""}. Stop investigating?`, [{ id: "no", label: "Keep looking" }, { id: "yes", label: "Stop. I’ve seen enough." }]);
          if (c === "no") return;
        }
        return resolve(null);
      }
      const b = e.target.closest(".place");
      if (b && !b.disabled) { sfx.click(); resolve(b.dataset.id); }
    });
  }).then((v) => { ui.closePanel(); return v; });
}

async function callRiya(st_) {
  st_.scene("office", { weather: "dust", music: "night" });
  const jolly = st_.add("jolly", 640, 830, { mood: "serious", outfit: "casual" });
  const riya = st_.add("riya", 1030, 830, { flip: true, mood: "sad" });
  riya.el.classList.add("hologram");
  st_.cam.cut({ x: 830, y: 500, z: 1.5 });
  await ui.say(jolly, "Miss Sethi, I defend the boy. You can hang up. I would.");
  await ui.say(riya, "Everyone’s been very sure it was him. Nobody has asked me anything.", "sad");
  await ui.say(jolly, "Your father wore a fitness band. Were you its emergency contact?", "serious");
  riya.mood("shock");
  await ui.say(riya, "How do you know that?");
  await ui.say(riya, "…There’s a message. I was asleep. I saw it two days later and I didn’t open it again.", "cry");
  if (give("fall")) await ui.gain("fall");
  await ui.say(riya, "If it wasn’t the boy… then who was at home with Papa?", "worried");
  await ui.say(jolly, "I think you already know who.", "sad");
}

async function widowTalk(st, jolly, widow) {
  st.cam.to(widow.shot(2), 0.7);
  await ui.say(widow, "You are defending that boy. You have some nerve, coming here.", "angry");
  await ui.say(widow, "You don’t remember me, do you? No. Why would you.", "sad");
  await ui.say(jolly, "Nerve is all I can afford, madam.", "smug");
  await ui.say(widow, "A long trial helps nobody. Let him say it was a road accident. Small sentence, quick end.", "serious");
  widow.look(-1, 0.6);
  await ui.say(widow, "And there is this. For your… expenses. Ten lakh.");
  st.cam.to({ x: 900, y: 500, z: 1.4 }, 0.5);
  sfx.paper();
  jolly.mood("shock");
  const c = await ui.choose("Ten lakh rupees, on a marble table", [
    { id: "no", label: "Push it back", sub: "Gopal must never hear about this." },
    { id: "yes", label: "Pick it up", sub: "You will argue ‘road accident’. Nothing else.", tone: "danger" },
  ]);
  if (c === "yes") {
    S.deal = true;
    jolly.mood("sad");
    await ui.say(jolly, "A road accident. Very sensible.", "sad");
    await ui.narrate("THE ENVELOPE IS [HEAVY].", { tone: "red" });
  } else {
    widow.mood("shock");
    await ui.say(jolly, "People offer ten lakh for quick endings when the long one frightens them.", "serious");
    await ui.say(widow, "Get out.", "angry");
  }
}

async function visit(st, loc) {
  S.visits--;
  S.visited.push(loc.id);
  if (loc.call) { ui.hud({ label: loc.name, meters: meters() }); return callRiya(st); }

  const rain = loc.set === "lane" || loc.set === "creek";
  st.scene(loc.set, { weather: rain ? "rain" : "dust", rain, music: "night" });
  const jolly = st.add("jolly", rain ? 640 : 210, 840, { mood: "serious", outfit: "casual" });
  const npc = loc.npc && st.add(loc.npc.key, loc.npc.x, loc.npc.y, loc.npc);
  ui.hud({ label: loc.name.toUpperCase(), meters: meters() });
  st.cam.cut({ x: 800, y: 420, z: 1.25 });
  await st.cam.to({ x: 800, y: 470, z: 1 }, 1.1, "power2.out");

  const layer = ui.el("div", "hotspots");
  layer.innerHTML = loc.spots.map((s) => `<button class="hotspot" data-id="${s.id}"><i></i><span>${s.label}</span></button>`).join("") + `<button class="btn leave">← Leave</button>`;
  ui.$("#app").appendChild(layer);
  const place = () => {
    for (const s of loc.spots) {
      const at = st.cam.toScreen(s.x, s.y);
      const b = layer.querySelector(`[data-id="${s.id}"]`);
      b.style.left = `${Math.max(26, Math.min(innerWidth - 26, at.x))}px`;
      b.style.top = `${Math.max(90, Math.min(innerHeight - 90, at.y))}px`;
    }
  };
  st.cam.listeners.add(place);
  place();
  const hunt = startHunt(layer);

  const done = new Set();
  await new Promise((resolve) => {
    let busy = false;
    layer.addEventListener("click", async (e) => {
      e.stopPropagation();
      if (e.target.closest(".leave")) return resolve();
      const b = e.target.closest(".hotspot");
      if (!b || busy) return;
      busy = true;
      const returnFocus = b.matches(":focus-visible");
      layer.hidden = true;
      const spot = loc.spots.find((s) => s.id === b.dataset.id);
      sfx.pop();
      st.cam.to({ x: spot.x, y: spot.y, z: 2.1 }, 0.8);
      jolly.look(1, 0.3);
      if (spot.offer) {
        if (done.has(spot.id)) await ui.say(npc, "I have nothing more to say to you.", "angry");
        else await (offers[PACK.id] || widowTalk)(st, jolly, npc);
      } else {
        for (const line of spot.lines) await ui.narrate(line, { small: true });
        if (spot.gives && give(spot.gives)) await ui.gain(spot.gives);
      }
      done.add(spot.id);
      b.classList.add("seen");
      await st.cam.to({ x: 800, y: 470, z: 1 }, 0.6);
      layer.hidden = false;
      if (returnFocus) b.focus();
      hunt.update();
      busy = false;
    });
  });
  hunt.stop();
  st.cam.listeners.delete(place);
  layer.remove();
}

export async function investigate(st) {
  for (;;) {
    const id = await pickLocation(st);
    if (!id) break;
    await visit(st, LOCATIONS.find((l) => l.id === id));
  }
  ui.toast(`${S.evidence.filter((id) => EVIDENCE[id].tag === "found").length} things found in the city.`);
}
