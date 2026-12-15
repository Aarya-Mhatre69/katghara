// The trial: cross-examine three witnesses. Press, or present proof.
/* global gsap */
import * as ui from "../engine/ui.js";
import { sfx } from "../engine/audio.js";
import { voice } from "../engine/voice.js";
import { WITNESSES, CASE, PACK } from "../case/current.js";
import { trialHooks } from "./case02.js";
import { S, has, ctx } from "../state.js";
import { AMBUSH } from "../case/versions.js";

export function courtroom(st) {
  st.scene("court", { weather: "dust", music: "court" });
  const judge = st.add("judge", 800, 560, { scale: 0.92, slot: "judge" });
  const jolly = st.add("jolly", 280, 810, { slot: "mid", mood: "serious" });
  const app = st.add("app", 590, 840, { scale: 0.92, slot: "mid", mood: "serious" });
  st.gallery();
  const wide = { x: 800, y: 470, z: 1 };
  st.cam.cut(wide);
  const bang = async (n = 2) => {
    sfx.gavel(n);
    for (let i = 0; i < n; i++) {
      await gsap.to(st.world.querySelector(".gavel"), { rotation: -40, svgOrigin: "940 300", duration: 0.1 });
      await gsap.to(st.world.querySelector(".gavel"), { rotation: 0, svgOrigin: "940 300", duration: 0.08 });
      st.cam.shake(8, 0.18);
    }
  };
  return { judge, jolly, app, wide, bang };
}

async function losePatienceBy(c, n, line) {
  S.patience = Math.max(0, S.patience - n);
  ui.courtMeters();
  ui.bumpHud();
  sfx.wrong();
  c.st.cam.punch(c.judge.shot(2.1), 0.35);
  await ui.say(c.judge, line, "angry");
  c.judge.mood("neutral");
}

async function objection(c, w, witness) {
  const o = w.objection;
  c.st.cam.punch(c.app.shot(2.3), 0.3);
  c.app.pose("point", 0.2).mood("angry");
  await ui.stamp("OBJECTION!", "red", "Prosecution");
  await ui.say(c.app, o.line);
  c.st.cam.to(c.jolly.shot(2), 0.35);
  // Right answer is not always on top.
  const list = o.choices.map((x, i) => ({ id: String(i), label: x.t })).sort(() => Math.random() - 0.5);
  const pick = await ui.choose("Answer before the judge rules", list, { timer: 14 });
  c.app.pose("rest").mood("serious");
  if (pick != null && o.choices[+pick].right) {
    S.doubt += 5;
    ui.courtMeters();
    await ui.say(c.jolly, o.choices[+pick].t.replace(/[“”]/g, ""), "smug");
    await ui.say(c.judge, "Overruled. Continue, Mr. Rane.", "serious");
  } else {
    await losePatienceBy(c, 1, pick == null ? "Nothing to say? Sustained." : "Sustained. This is a courtroom, not a tea stall.");
  }
  witness.mood("serious");
}

// The prosecutor lost the widow's case in 2018, and remembers who was on the other side.
async function ambush(c) {
  const st = c.st;
  sfx.music("tension");
  st.cam.punch(c.app.shot(2.3), 0.4);
  c.app.mood("serious");
  await ui.say(c.app, "Before my next witness, Your Honour. A question for my learned friend.");
  await ui.say(c.app, "In 2018 Mrs. Sethi complained against her husband. The husband was acquitted. Who appeared for him?", "smug");
  st.cam.to(c.jolly.shot(2.5), 0.6);
  c.jolly.mood("shock").jolt();
  sfx.murmur();
  if (!has("oldfile")) await ui.narrate("YOU DO NOT REMEMBER HER FACE. YOU REMEMBER [THE FEE].", { tone: "red" });
  await ui.say(c.app, AMBUSH.ask, "smug");
  st.cam.to(c.judge.shot(2.2), 0.4);
  await ui.say(c.judge, AMBUSH.order, "serious");
  const pick = await ui.choose("The whole court is waiting", [
    { id: "own", label: "“I appeared for him. It is on record.”", sub: "Small truth, said first." },
    { id: "deny", label: "“I appear for a hundred people a year.”", sub: "Brush it off." },
    { id: "attack", label: "“And who lost that case, madam?”", sub: "Turn it on her. The judge will not like it.", tone: "danger" },
  ], { timer: 18 });
  S.ambush = pick || "deny";
  st.cam.to(c.jolly.shot(2), 0.4);
  if (S.ambush === "own") {
    await ui.say(c.jolly, "I appeared for him, Your Honour. It is on the record, and so is the result.", "serious");
    S.doubt += 3;
  } else if (S.ambush === "attack") {
    c.jolly.pose("point", 0.2);
    await ui.say(c.jolly, "I appeared for him. And who lost that case, madam?", "angry");
    c.app.mood("angry").jolt();
    c.jolly.pose("rest");
    S.doubt += 4;
    await losePatienceBy(c, 1, "You will not cross-examine the prosecutor, Mr. Rane.");
  } else {
    await ui.say(c.jolly, "I appear for a hundred people a year, Your Honour.", "smug");
    await ui.stamp("VAKALATNAMA", "red", "your signature, 2018");
    await losePatienceBy(c, 2, "A hundred people, and you forget the one in front of you? Careful.");
  }
  st.cam.to(c.app.shot(2.4), 0.8);
  c.app.mood("sad");
  await ui.say(c.app, "I was the prosecutor, Mr. Rane. I told that woman the law would hold. It did not.", "sad");
  await ui.say(c.app, "I am not losing her twice. If your boy did not kill Harish Sethi, she did. So your boy did.", "serious");
  await ui.narrate("SHE IS NOT AFTER THE BOY. SHE IS [GUARDING THE WIDOW].", { tone: "yellow" });
  c.app.mood("serious");
  c.jolly.mood("serious");
  ui.courtMeters();
  sfx.music("court");
}

async function crossExamine(c, w, witness) {
  const st = c.st;
  const front = (i = 0) => ({ ...witness.shot(1.75, -60, 40), ...[{ ry: 0 }, { ry: -10, r: 1 }, { rx: 8 }, { ry: 10 }, { r: -2 }][i % 5] });
  st.cam.to(front(), 0.9);
  await ui.card(w.role, w.name, "Cross-examination");
  ui.slate(w.name, w.role);
  for (const line of w.opening) await ui.say(witness, line);
  let i = 0, objected = false;
  const broken = (n) => S.broken.includes(`${w.id}:${n}`);

  for (;;) {
    if (S.patience <= 0) {
      await ui.say(c.judge, "Enough, Mr. Rane. This witness is discharged.", "angry");
      S.patience = 1;
      ui.courtMeters();
      return;
    }
    const s = w.statements[i];
    st.cam.to(front(i), 0.6);
    Object.assign(ctx, { witness: w.id, statement: i });
    const act = await testimony(witness, w, s, i, broken(i));
    if (act === "prev") i = (i + w.statements.length - 1) % w.statements.length;
    else if (act === "next") i = (i + 1) % w.statements.length;
    else if (act === "sit") return;
    else if (act === "press") {
      st.cam.punch(c.jolly.shot(2.1), 0.3);
      const actors = { jolly: c.jolly, w: witness };
      await ui.script(actors, s.press.replace(/^Dr:/gm, "Kulkarni:"));
    } else if (act === "present") {
      const id = await ui.caseFile({ present: true, title: `Against: “${s.t}”` });
      if (!id) continue;
      if (broken(i)) { ui.toast("You’ve already broken that one."); continue; }
      st.cam.punch(c.jolly.shot(2.3), 0.3);
      c.jolly.pose("point", 0.2).mood("angry");
      if (!s.breaks?.includes(id)) {
        await ui.say(c.jolly, "Then how do you explain THIS?");
        await losePatienceBy(c, 1, "I see no contradiction there. Do not waste the court’s time.");
        c.jolly.pose("rest").mood("serious");
        continue;
      }
      await ui.cutin("jolly", w.who);
      await ui.stamp("PAKDA!", "yellow", "caught in the box");
      sfx.music("tension");
      sfx.murmur();
      S.broken.push(`${w.id}:${i}`);
      st.cam.cut({ ...c.jolly.shot(2.4, 40, 30), r: -5, rx: 10 });
      await ui.say(c.jolly, s.caught[0]);
      st.cam.punch({ ...witness.shot(2.5, -30, 30), r: 6, rx: -9 }, 0.35);
      ui.aberrate();
      st.cam.shake(14);
      witness.mood("panic").jolt();
      if (s.caught[1]) await ui.say(c.jolly, s.caught[1]);
      await ui.say(witness, s.reply, w.weeps ? "cry" : "panic");
      S.doubt += s.value;
      ui.courtMeters();
      ui.bumpHud();
      ui.toast(`Reasonable doubt +${s.value}`);
      c.jolly.pose("rest").mood("smug");
      sfx.music("court");
      if (!objected) { objected = true; await objection(c, w, witness); }
      witness.mood("worried");
    }
  }
}

function testimony(witness, w, s, i, isBroken) {
  return new Promise((resolve) => {
    const p = ui.panel("testimony");
    p.innerHTML = `<div class="testimony__who" style="--who:${witness.c.color}">${w.name} · statement ${i + 1}/${w.statements.length}</div>
      <p class="${isBroken ? "broken" : ""}">“${s.t}”</p>
      <div class="testimony__acts">
        <button class="btn btn--ghost" data-a="prev" aria-label="Previous statement">◀</button>
        <button class="btn btn--ghost" data-a="press">Press</button>
        <button class="btn btn--red" data-a="present">Present proof</button>
        <button class="btn btn--ghost" data-a="next" aria-label="Next statement">▶</button>
        <button class="btn btn--ghost" data-a="sit">No further questions</button>
      </div>`;
    if (voice.say(s.t, { ...witness.c, key: witness.key }, () => witness.stopTalk(), witness.mood_)) witness.talk(20, { blips: false });
    else witness.talk(1.2);
    p.addEventListener("click", (e) => {
      const b = e.target.closest("[data-a]");
      if (!b) return;
      sfx.click();
      voice.stop();
      witness.stopTalk();
      ui.closePanel();
      resolve(b.dataset.a);
    });
  });
}

// How you end with the widow decides who she is in the judgment.
async function nandiniChoice(c, witness) {
  const n = S.broken.filter((b) => b.startsWith("nandini:")).length;
  if (n < 2) return;
  c.st.cam.to(witness.shot(2.2), 0.8);
  witness.mood("cry");
  sfx.music("night");
  await ui.narrate("SHE IS [OPEN]. ONE LAST QUESTION.", { tone: "yellow" });
  const hasNeck = has("neck") || has("table");
  const pick = await ui.choose("How do you finish her?", [
    { id: "door", label: "“Were you afraid of him that night?”", sub: hasNeck ? "Give her a door to walk through." : "You have nothing showing he hurt her.", disabled: !hasNeck },
    { id: "throat", label: "“You killed your husband, didn’t you?”", sub: "Go for the throat.", tone: "danger" },
    { id: "none", label: "“Nothing further.”", sub: "Leave it unasked." },
  ]);
  if (pick === "door") {
    S.nandini = "door";
    await ui.say(c.jolly, "Mrs. Sethi. Were you afraid of him that night?", "sad");
    await ui.say(witness, "…Twenty-six years.");
    await ui.say(witness, "He had my throat. I only wanted him to let go. I pushed, and he let go.");
    await ui.say(witness, "Then he got up and shouted and walked out, and I thought: let him walk. Let him not come back.");
    await ui.say(witness, "And then he didn’t.");
    S.doubt += 8;
    if (has("oldfile")) await ownBox(c, witness);
  } else if (pick === "throat") {
    S.nandini = "throat";
    c.jolly.mood("angry").pose("point", 0.2);
    await ui.stamp("MURDERER?", "red");
    witness.mood("angry").jolt();
    await ui.say(witness, "I want a lawyer.");
    c.jolly.pose("rest");
    S.doubt += 4;
  } else {
    await ui.say(c.jolly, "Nothing further.", "serious");
  }
  ui.courtMeters();
  sfx.murmur();
}

// Only if Jolly has found his own old page: the lawyer's turn in the box.
async function ownBox(c, witness) {
  await ui.say(witness, "I told a court once, Mr. Rane. Eight years ago. Do you remember what happened to my page?", "cry");
  c.st.cam.punch(c.jolly.shot(2.4), 0.5);
  c.jolly.mood("sad");
  const pick = await ui.choose("Her eyes are on you. So is the court’s.", [
    { id: "confess", label: "Put page P-4 on the record", sub: "Say it was you. It may cost your licence.", tone: "danger" },
    { id: "hide", label: "Stay silent", sub: "The page can go back in the trunk." },
  ]);
  if (pick !== "confess") {
    await ui.say(c.jolly, "Nothing further.", "serious");
    return;
  }
  S.confessed = true;
  sfx.music("night");
  c.jolly.pose("open", 0.8);
  await ui.say(c.jolly, "Your Honour, I remember. I had that page. I defended her husband, and I kept it in my bag.", "sad");
  await ui.say(c.judge, "Mr. Rane. You understand what you are saying, and where you are standing?", "shock");
  await ui.say(c.jolly, "In the katghara, Your Honour. About eight years late.", "serious");
  sfx.murmur();
  await ui.narrate("THE COURTROOM STOPS [BREATHING].", { tone: "red" });
  c.jolly.pose("rest", 0.5);
  S.doubt += 12;
}

// Case 01's own beats inside the trial.
const HOOKS = {
  async opening(c) {
    const st = c.st;
    await ui.say(c.judge, "Sessions Case 214. State versus Sunil Kamble. Is the defence awake?", "serious");
    st.cam.to(c.jolly.shot(1.9), 0.6);
    await ui.say(c.jolly, "Awake, ready and only slightly under-prepared, Your Honour.", "smug");
    st.cam.to(c.app.shot(1.9), 0.6);
    await ui.say(c.app, "A young man is humiliated. He swears revenge on record. Half an hour later the man who slapped him is dead.");
    await ui.say(c.app, "The State does not need to be clever, Your Honour. It only needs to count the minutes.", "smug");
  },
  before: (c, w) => (w.id === "nandini" ? ambush(c) : null),
  after: (c, w, witness) => (w.id === "nandini" ? nandiniChoice(c, witness) : null),
  async end(c) {
    const st = c.st;
    if (S.buntyReady && !S.deal) {
      st.cam.to(c.jolly.shot(1.8), 0.7);
      const call = await ui.choose("Bunty is waiting outside in a borrowed shirt", [
        { id: "no", label: "“Defence calls no witness.”" },
        { id: "yes", label: "Call Bunty: DW-1", sub: "“He was with me all night.”", tone: "danger" },
      ]);
      if (call === "yes") {
        S.bunty = true;
        st.cam.to(c.app.shot(2.2), 0.5);
        await ui.say(c.app, "Bunty, you were with the accused at 11:44? Good. Then who is this, on the chemist’s camera?", "smug");
        await ui.stamp("PERJURY", "red", "the alibi collapses");
        c.jolly.mood("shock").jolt();
        await c.bang(3);
        await ui.say(c.judge, "Mr. Rane. Did you KNOW what this boy was going to say?", "angry");
      }
    }
  },
};

export async function trial(st) {
  const hooks = trialHooks[PACK.id] || HOOKS;
  Object.assign(S, { patience: 5, doubt: (S.caught || 0) * 2, broken: [], nandini: null, bunty: false, confessed: false, ambush: null, told: null });
  const c = { st, ...courtroom(st) };
  ui.hud({ label: "ASJ COURT No. 4", when: `${CASE.hearing} · HEARING DAY` });
  ui.courtMeters();
  ui.bars(true);
  st.cam.cut({ x: 800, y: 260, z: 1.8 });
  await st.cam.to(c.wide, 2, "power2.inOut");
  await c.bang(3);
  await hooks.opening(c);
  ui.bars(false);
  await ui.narrate("BREAK THEIR STORY. [PRESS] OR [PRESENT].", { tone: "yellow" });

  for (const w of WITNESSES) {
    await hooks.before?.(c, w);
    const witness = st.add(w.who, 1340, 790, { slot: "mid", flip: true, mood: "serious" });
    gsap.from(witness.q(".flip"), { opacity: 0, duration: 0.4 });
    await crossExamine(c, w, witness);
    await hooks.after?.(c, w, witness);
    ui.closePanel();
    await c.bang(1);
    st.remove(w.who);
    sfx.music("court");
  }
  await hooks.end?.(c);
}
