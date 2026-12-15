// Closing argument on a red-string board, then the bench decides.
/* global gsap */
import * as ui from "../engine/ui.js";
import { sfx } from "../engine/audio.js";
import { EVIDENCE, THEORIES, ENDINGS, TRUTH, WITNESSES, LINKS, CASE, PACK } from "../case/current.js";
import { closingText } from "./case02.js";
import { availableTheories, odds, endingFor, rank, MAX_PINS } from "../case/rules.js";
import { S, addEnding, foundEndings } from "../state.js";
import { courtroom } from "./court.js";

function board() {
  return new Promise((resolve) => {
    const p = ui.panel("board");
    const keys = availableTheories(S);
    let theory = keys.length === 1 ? keys[0] : null;
    const pins = [];
    p.innerHTML = `<h2>Closing argument</h2>
      <p class="board__hint">${S.deal ? "The envelope has already chosen your theory." : "Choose your story of that night. Pin up to three exhibits that prove it."}</p>
      <div class="theories">${keys.map((k) => `<button class="theory" data-t="${k}"><b>${THEORIES[k].name}</b><small>${THEORIES[k].sub}</small></button>`).join("")}</div>
      <div class="cork"><svg class="strings"></svg><div class="cork__hub">YOUR THEORY</div><div class="cork__slots">${Array.from({ length: MAX_PINS }, (_, i) => `<button class="slot" data-s="${i}" aria-label="Exhibit slot ${i + 1}">+ exhibit</button>`).join("")}</div></div>
      <div class="board__foot"><button class="btn btn--red" data-go disabled>Address the court →</button></div>`;

    const strings = () => {
      const svg = p.querySelector(".strings"), box = p.querySelector(".cork").getBoundingClientRect();
      const mid = (n) => { const r = n.getBoundingClientRect(); return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2]; };
      const [hx, hy] = mid(p.querySelector(".cork__hub"));
      svg.innerHTML = [...p.querySelectorAll(".slot.full")].map((s) => {
        const [x, y] = mid(s);
        return `<path d="M${hx} ${hy} Q ${(hx + x) / 2} ${(hy + y) / 2 + 26} ${x} ${y}"/>`;
      }).join("");
    };
    const render = () => {
      p.querySelectorAll(".theory").forEach((b) => b.classList.toggle("on", b.dataset.t === theory));
      p.querySelector(".cork__hub").textContent = theory ? THEORIES[theory].name : "YOUR THEORY";
      p.querySelectorAll(".slot").forEach((s, i) => {
        const id = pins[i];
        s.classList.toggle("full", !!id);
        s.innerHTML = id ? `<span>${EVIDENCE[id].icon}</span><b>${EVIDENCE[id].name}</b>` : "+ exhibit";
      });
      p.querySelector("[data-go]").disabled = !theory;
      requestAnimationFrame(strings);
    };
    p.addEventListener("click", async (e) => {
      const t = e.target.closest(".theory");
      if (t) { theory = t.dataset.t; sfx.click(); return render(); }
      const s = e.target.closest(".slot");
      if (s) {
        const i = +s.dataset.s;
        if (pins[i]) { pins.splice(i, 1); sfx.paper(); return render(); }
        const id = await ui.caseFile({ present: true, title: "Pin an exhibit" });
        if (id && !pins.includes(id)) { pins.push(id); sfx.pop(); }
        return render();
      }
      if (e.target.closest("[data-go]")) { ui.closePanel(); resolve({ theory, pins }); }
    });
    render();
    setTimeout(strings, 450);
  });
}

const ARGUE = {
  alibi: ["My client was at home. The only man who says otherwise has been paid to say it.", "Without the watchman there is no lane, no brick and no boy."],
  accident: ["Yes, a bike struck him. In the dark, in the rain, in a lane with no light.", "Negligence, Your Honour. Negligence is not murder. A brick that touched nobody is not a weapon."],
  truth: ["My client is not innocent. He rode dark, he hit a man, he ran and he hid it. Punish him for that.", "But Harish Sethi was already dying when he stepped into that lane. That death did not begin with my client."],
  widow: ["Ask who stood closest to him. Ask who waited twenty-two minutes.", "The murderer is not in the dock, Your Honour. The murderer lodged the FIR."],
};

async function meter(chance) {
  const m = ui.el("div", "odds", `<small>THE BENCH IS LEANING…</small><div class="odds__track"><i class="odds__needle"></i></div><div class="odds__ends"><span>State</span><b>0%</b><span>Defence</span></div>`);
  ui.$("#app").appendChild(m);
  const o = { v: 0 };
  const needle = m.querySelector(".odds__needle"), pct = m.querySelector("b");
  await gsap.to(o, {
    v: chance, duration: 2.6, ease: "elastic.out(1,0.45)",
    onUpdate: () => { needle.style.left = `${Math.max(0, Math.min(100, o.v))}%`; pct.textContent = `${Math.round(o.v)}%`; if (Math.random() < 0.12) sfx.tick(); },
  });
  pct.textContent = `${chance}% your way`;
  await ui.next();
  m.remove();
}

async function truthReplay(st) {
  sfx.music("night");
  ui.hideHud();
  ui.bars(true);
  await ui.card("Not evidence. Not on record.", "WHAT REALLY HAPPENED");
  for (const beat of TRUTH) {
    const wet = beat.set === "lane" || beat.set === "creek";
    st.scene(beat.set, { weather: wet ? "rain" : "dust", rain: wet });
    if (beat.cast) {
      for (const [key, x, o] of beat.cast) st.add(key, x, 820, o);
    } else if (beat.at === "2018") {
      st.add("jolly", 560, 830, { mood: "smug" }).pose("think", 0);
      st.add("nandini", 1000, 830, { flip: true, mood: "cry" });
    } else if (beat.at === "23:38") {
      const a = st.add("sethi", 620, 830, { mood: "angry" });
      st.add("nandini", 800, 830, { flip: true, mood: "panic" });
      a.pose("point", 0);
    } else if (beat.at === "23:41") st.add("sethi", 760, 815, { mood: "sad" }).pose("think", 0);
    else if (beat.at === "23:44") {
      st.add("sunny", 560, 815, { mood: "angry" }).look(0.4, -1);
      st.add("sethi", 900, 815, { mood: "panic", flip: true }).pose("think", 0);
    } else {
      st.add("nandini", 1000, 815, { flip: true, mood: beat.at === "00:09" ? "cry" : "serious" });
    }
    st.freeze(true);
    st.cam.cut({ x: 760, y: 520, z: 1.35 });
    st.cam.to({ x: 760, y: 520, z: 1.55 }, 6, "none");
    ui.hud({ label: beat.label || (beat.at === "2018" ? "EIGHT YEARS EARLIER" : "THE NIGHT OF 9 JULY"), when: beat.at, meters: "" });
    await ui.narrate(beat.text, { small: true });
    st.freeze(false);
    sfx.rain(false);
  }
  ui.bars(false);
}

export async function closing(st) {
  let theory = "alibi", accepted = false;
  if (!S.bunty) {
    st.scene("office", { weather: "dust", music: "tension" });
    st.add("jolly", 800, 830, { mood: "serious" }).pose("crossed", 0);
    st.cam.cut({ x: 800, y: 500, z: 1.4 });
    ui.hud({ label: "LUNCH RECESS", when: `${CASE.hearing} · 14:00`, meters: "" });
    const argue = closingText[PACK.id]?.argue || ARGUE;
    const choice = await board();
    theory = choice.theory;

    const c = courtroom(st);
    ui.hud({ label: "ASJ COURT No. 4", when: "FINAL ARGUMENTS" });
    ui.courtMeters();
    ui.bars(true);
    st.cam.to(c.jolly.shot(1.8), 1);
    c.jolly.pose("open");
    await ui.say(c.jolly, argue[theory][0]);
    for (const id of choice.pins) {
      st.cam.punch(c.jolly.shot(2.1 + Math.random() * 0.4, Math.random() * 60 - 30), 0.3);
      c.jolly.pose("raise", 0.2);
      await ui.stamp(EVIDENCE[id].name, THEORIES[theory].support[id] ? "yellow" : "grey", THEORIES[theory].support[id] ? "exhibit" : "…and its relevance?");
      c.jolly.pose("open", 0.3);
    }
    st.cam.to(c.jolly.shot(2.3), 0.8);
    await ui.say(c.jolly, argue[theory][1], "serious");
    c.jolly.pose("rest");
    st.cam.to(c.judge.shot(2.2), 1.2);
    sfx.music("tension");
    await ui.say(c.judge, "I have heard both sides. I have also seen the time. Order will follow.", "serious");
    const chance = odds(S, theory, choice.pins);
    await meter(chance);
    accepted = Math.random() * 100 < chance;
    await c.bang(3);
    st.cam.punch(c.judge.shot(2.6), 0.4);
    await ui.say(c.judge, accepted ? "The court finds the defence’s account credible." : "The court is not persuaded by the defence.", accepted ? "neutral" : "angry");
    ui.bars(false);
  }

  const key = endingFor(S, theory, accepted);
  addEnding(key);
  const e = ENDINGS[key];
  st.scene("court", { music: null });
  if (e.tone === "win") { sfx.win(); ui.flash("#ffd23f", 0.8); } else if (e.tone === "lose") sfx.sad(); else sfx.gavel(1);
  await ui.stamp(e.name, e.tone === "win" ? "yellow" : e.tone === "lose" ? "red" : "grey", "judgment");
  await report(st, key);
}

async function report(st, key) {
  const LIES = WITNESSES.flatMap((w) => w.statements.filter((s) => s.breaks)).length;
  const e = ENDINGS[key];
  const r = rank(S, key);
  const found = foundEndings();
  ui.hideHud();
  const p = ui.panel("report");
  p.innerHTML = `<div class="report__icon">${e.icon}</div>
    <div class="report__kicker">${e.name.toUpperCase()}</div>
    <h2>${e.head}</h2><p class="report__text">${e.text}</p>
    <div class="report__stats">
      <div><b>${r.points}</b><small>SCORE</small></div>
      <div><b>${r.title}</b><small>RANK</small></div>
      <div><b>${S.evidence.length}/${Object.keys(EVIDENCE).length}</b><small>EXHIBITS</small></div>
      <div><b>${S.broken.length}/${LIES}</b><small>LIES BROKEN</small></div>
      <div><b>${S.hints || 0}</b><small>CAT HINTS</small></div>
      <div><b>${S.links?.length || 0}/${LINKS.length}</b><small>THREADS</small></div>
    </div>
    <div class="endings">${Object.entries(ENDINGS).map(([k, v]) => `<span class="${found.includes(k) ? "on" : ""} ${k === key ? "now" : ""}" title="${found.includes(k) ? v.name : "Not found yet"}">${found.includes(k) ? `${v.icon} ${v.name}` : "🔒 ???"}</span>`).join("")}</div>
    <div class="report__acts">
      <button class="btn btn--ghost" data-a="truth">What really happened (spoilers)</button>
      <button class="btn btn--ghost" data-a="trial">Retry from the trial</button>
      <button class="btn" data-a="menu">Main menu</button>
    </div>`;
  const act = await new Promise((resolve) => {
    p.addEventListener("click", (ev) => { const b = ev.target.closest("[data-a]"); if (b) resolve(b.dataset.a); });
  });
  ui.closePanel();
  if (act === "truth") { await truthReplay(st); st.scene("court"); return report(st, key); }
  location.hash = act === "trial" ? "trial" : "";
  location.reload();
}
