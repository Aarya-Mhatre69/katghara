// Case 02 scenes: the immersion, the client, the video, the sister, and its own court beats.
/* global gsap */
import * as ui from "../engine/ui.js";
import { sfx } from "../engine/audio.js";
import { CASE } from "../case/current.js";
import { S, give, has } from "../state.js";
import { courtroom } from "./court.js";
import { point } from "./versions.js";

// A drum slung at the hip, drawn in front of whoever plays it.
function dhol(st, x) {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.innerHTML = `<g transform="translate(${x} 640) rotate(-8)"><rect x="-70" y="-42" width="140" height="84" rx="20" fill="#8a3a22"/><ellipse cx="-70" cy="0" rx="18" ry="42" fill="#f3dcb4"/><ellipse cx="70" cy="0" rx="18" ry="42" fill="#f3dcb4"/><path d="M-56 -40 L-20 40 L14 -40 L48 40" stroke="#ffd23f" stroke-width="5" fill="none"/></g>`;
  st.world.querySelector(".front").appendChild(g);
  return g;
}

export async function prologue(st) {
  ui.hideHud();
  ui.bars(true);

  // the worst second first
  const c = courtroom(st);
  st.cam.cut(c.judge.shot(2.4));
  await ui.say(c.judge, "Identify the dead man, Mr. Rane.", "serious");
  st.cam.cut(c.jolly.shot(2.4));
  c.jolly.mood("sad");
  st.cam.to(c.jolly.shot(3.1, 0, -10), 4, "power1.in");
  sfx.impact();
  await ui.narrate("HIS CLIENT IS [LOOKING AT HIM].", { tone: "red" });
  await ui.card("Twenty-one days earlier", "VISARJAN", "17 September. The last night of the festival.");

  st.scene("creek", { weather: "dust", music: "night" });
  const meena = st.add("meena", 640, 830, { mood: "happy" });
  dhol(st, 690);
  st.cam.cut({ x: 500, y: 380, z: 1.4 });
  st.cam.to({ x: 800, y: 500, z: 1.1 }, 4, "power1.inOut");
  await ui.narrate("NAVGHAR CREEK. [11:58 PM].");
  const pai = st.add("pai", 1000, 830, { flip: true, mood: "worried" });
  st.cam.to({ x: 820, y: 540, z: 1.55 }, 0.8);
  await ui.say(pai, "Your brother’s balance. He has gone to the village. Please stop coming to the site.", "worried");
  await ui.say(meena, "He would tell me. He would tell me before he told you.", "angry");
  await ui.say(pai, "Take it. For your own good, take it.", "serious");
  meena.pose("raise", 0.2);
  await ui.pause(0.5);
  meena.pose("point", 0.1);
  sfx.impact();
  ui.flash("#ffb347", 0.6);
  st.cam.shake(24);
  pai.mood("shock").jolt();
  await ui.narrate("TWO HUNDRED PHONES [SEE IT].", { tone: "red" });
  meena.pose("rest");
  pai.pose("think");
  await ui.say(meena, "Where is Kiran? You write everyone down. Where is he?", "cry");
  await ui.say(pai, "Ask me after I am gone.", "sad");
  st.freeze(true);
  await ui.narrate("TWO DAYS LATER, THE CREEK GIVES BACK [A BODY].", { tone: "cyan" });
  st.freeze(false);
  await ui.card("COURTROOM SIMULATOR · CASE 02", "VISARJAN", "What goes into the water is not always what comes out.");

  st.scene("office", { weather: "dust", music: "office" });
  const jolly = st.add("jolly", 620, 830, { scale: 1.05, mood: "smug", outfit: "casual" });
  const gopal = st.add("gopal", 1010, 830, { flip: true, mood: "serious" });
  ui.hud({ label: "JOLLY’S CHAMBER (STILL RENTED)", when: "20 SEPTEMBER · 10:00", meters: "" });
  st.cam.cut({ x: 810, y: 500, z: 1.3 });
  await ui.say(gopal, "Your new client has no money, Jolly. She pays in drum lessons.", "serious");
  await ui.say(jolly, "Gopalji, I have always wanted to make more noise.", "smug");
  await ui.say(gopal, "Two hundred people saw her hit him.");
  await ui.say(jolly, "Then we will not argue with two hundred people. We will ask what they saw next.", "serious");
  CASE.given.forEach(give);
  ui.bars(false);
}

export async function firstMeeting(st) {
  st.scene("lockup", { weather: "dust", music: "night" });
  const jolly = st.add("jolly", 560, 830, { mood: "serious" });
  const meena = st.add("meena", 1040, 830, { flip: true, mood: "angry" });
  st.cam.cut({ x: 800, y: 500, z: 1.3 });
  ui.hud({ label: "LOCK-UP No. 1", when: "20 SEPTEMBER · 15:00", meters: "" });
  await ui.say(meena, "I hit him. Write that down. I will not say I didn’t.", "angry");
  const asked = new Set();
  while (asked.size < 2) {
    st.cam.to({ x: 800, y: 500, z: 1.3 }, 0.5);
    const q = await ui.choose("Ask her", [
      { id: "push", label: "“Did you push him in?”", disabled: asked.has("push") },
      { id: "brother", label: "“Tell me about your brother.”", disabled: asked.has("brother") },
      { id: "dead", label: "“Did you want him dead?”", disabled: asked.has("dead") },
    ]);
    asked.add(q);
    st.cam.to(meena.shot(2.2), 0.6);
    if (q === "push") await ui.say(meena, "He walked off up the steps holding his head. Up, saab. Not into the water.", "serious");
    else if (q === "brother") {
      meena.mood("happy");
      await ui.say(meena, "Kiran. Mason. Sends money on the tenth. He got my drum tattooed on his wrist, the idiot, under where a watch goes.", "happy");
      await ui.say(meena, "His phone has been off since the fifteenth.", "worried");
    } else await ui.say(meena, "I wanted him to look at me and say where Kiran is.", "cry");
  }
  st.cam.to(jolly.shot(2), 0.6);
  await ui.say(jolly, "One thing at a time. First we get you out. Then we find him.", "serious");
  await ui.narrate("YOU HAVE [FOUR VISITS] BEFORE THE HEARING.", { tone: "yellow" });
}

const FRAMES = [
  { title: "FRAME [00:03]", line: "“Look, she raises the stick. Then she shoves him straight in.”", at: 3, details: [
    { id: "a", label: "The stick is raised", at: "stick", why: "It is. Nobody disputes the blow." },
    { id: "b", label: "He is on the second step", at: "feet", why: "His feet are on the step. That is where she found him." },
    { id: "c", label: "She shoves him in", at: "water", wrong: true, why: "No frame shows a shove. Only the caption the police typed." },
  ] },
  { title: "FRAME [00:09]", line: "“And here he is gone. Under the water.”", at: 9, details: [
    { id: "a", label: "The drum is still playing", at: "stick", why: "It is. Which is why nobody heard anything else." },
    { id: "b", label: "He went under", at: "water", wrong: true, why: "The water is flat. No splash, no ripple, no man." },
    { id: "c", label: "His watch is on his right hand", at: "feet", why: "True. He wears it on the right. Remember that." },
  ] },
  { title: "THE BODY, [19 SEPT]", line: "“Same man. Same shirt. Same watch.”", at: 0, details: [
    { id: "a", label: "The same blue shirt", at: "stick", why: "It is the same shirt." },
    { id: "b", label: "The watch is on the left", at: "feet", wrong: true, why: "In the video it is on his right wrist. Somebody buckled it on the wrong hand." },
    { id: "c", label: "The body is in the mangroves", at: "water", why: "That is where it was found." },
  ] },
];
const SPOTS = { stick: [640, 420], feet: [1000, 740], water: [1300, 620] };

export async function video(st) {
  S.caught = 0;
  ui.hideHud();
  ui.bars(true);
  await ui.card("The night before the hearing", "TWELVE SECONDS", "Three pictures. Each one is being made to say something it does not.");
  for (const f of FRAMES) {
    st.scene("creek", { weather: "dust", music: "tension" });
    const meena = st.add("meena", 640, 830, { mood: "angry" });
    const pai = f.at === 3 ? st.add("pai", 1000, 830, { flip: true, mood: "shock" }) : f.at === 0 ? st.add("pai", 1000, 830, { flip: true, mood: "sad" }) : null;
    meena.pose(f.at === 3 ? "raise" : "rest", 0);
    pai?.pose("think", 0);
    st.cam.cut({ x: 850, y: 540, z: 1.2 });
    ui.hud({ label: "CROWD VIDEO", when: f.at ? `00:0${f.at}` : "19 SEPT", meters: "" });
    await ui.narrate(f.title, { tone: "yellow" });
    await ui.narrate(f.line, { small: true });
    st.freeze(true);
    const pick = await point(st, f, SPOTS);
    const truth = f.details.find((d) => d.wrong);
    if (pick.wrong) {
      S.caught++;
      await ui.stamp("PAKDA", "yellow", truth.label);
    } else {
      sfx.wrong();
      await ui.narrate(pick.why, { small: true });
      await ui.stamp("IT WAS THIS", "red", truth.label);
    }
    await ui.narrate(truth.why, { small: true });
    st.freeze(false);
  }
  if (S.caught) ui.toast(`You walk into court with reasonable doubt +${S.caught * 2}`);
  ui.bars(false);
}

export async function confrontation(st) {
  st.scene("lockup", { weather: "dust", music: "night" });
  const jolly = st.add("jolly", 560, 830, { mood: "serious" });
  const meena = st.add("meena", 1040, 830, { flip: true, mood: "worried" });
  st.cam.cut({ x: 800, y: 500, z: 1.4 });
  ui.hud({ label: "LOCK-UP No. 1", when: "7 OCTOBER · EVE OF HEARING", meters: "" });
  await ui.say(meena, "If they keep me inside, nobody will ask about Kiran. Promise me you will ask.", "worried");
  if (has("kiran")) {
    st.cam.to(jolly.shot(2.4), 1.4);
    jolly.mood("sad");
    await ui.narrate("YOU KNOW WHERE [KIRAN] IS.", { tone: "red" });
    await ui.say(jolly, "I will ask. I promise you I will ask.", "sad");
  } else {
    await ui.say(jolly, "I promise. A man does not vanish from a muster roll without somebody’s pen.", "serious");
  }
}

// Jolly is offered a flat to stop looking.
async function shettyOffer(st, jolly, shetty) {
  st.cam.to(shetty.shot(2), 0.7);
  await ui.say(shetty, "Vakil saab. A man your age, still paying rent to a tea stall.", "smug");
  await ui.say(shetty, "The girl hit him once. Argue that once was not enough to kill. Leave the body to the police.");
  await ui.say(shetty, "Flat 302. Your name, this afternoon.");
  const c = await ui.choose("A key on a new brass ring", [
    { id: "no", label: "Leave it on the table", sub: "Gopal must never hear about this." },
    { id: "yes", label: "Take the key", sub: "You will argue reasonable doubt. Nothing else.", tone: "danger" },
  ]);
  if (c === "yes") {
    S.deal = true;
    await ui.say(jolly, "One blow. Very reasonable.", "sad");
    await ui.narrate("THE KEY IS [HEAVY].", { tone: "red" });
  } else {
    shetty.mood("angry");
    await ui.say(jolly, "A builder who gives away a flat is hiding something bigger than a flat.", "serious");
    await ui.say(shetty, "Slabs are heavy, vakil saab. Walk carefully.", "angry");
  }
}
export const offers = { case02: shettyOffer };

export const trialHooks = {
  case02: {
    async opening(c) {
      await ui.say(c.judge, "Sessions Case 388. State versus Meena Shirke. Mr. Rane, you again.", "serious");
      c.st.cam.to(c.app.shot(1.9), 0.6);
      await ui.say(c.app, "Two hundred witnesses, one video, one body. I have rarely had it so easy.", "smug");
      c.st.cam.to(c.jolly.shot(1.9), 0.6);
      await ui.say(c.jolly, "Then my learned friend will not mind if we check which body.", "smug");
    },
    // Only if Jolly knows the name: when does she hear it?
    async end(c) {
      if (!has("kiran") || S.deal) return;
      const meena = c.st.add("meena", 1340, 790, { slot: "mid", flip: true, mood: "worried" });
      c.st.cam.to(meena.shot(2.2), 0.8);
      sfx.music("night");
      await ui.narrate("THE COURT RISES FOR [TEN MINUTES].", { tone: "yellow" });
      const pick = await ui.choose("She does not know yet", [
        { id: "first", label: "Tell her now, in the corridor", sub: "You may lose your surprise. She keeps her dignity." },
        { id: "court", label: "Save it for the closing", sub: "The bench will never forget it. Neither will she.", tone: "danger" },
      ]);
      S.told = pick;
      if (pick === "first") {
        c.st.cam.to(c.jolly.shot(2.2), 0.8);
        await ui.say(c.jolly, "Meena. Sit down. The man they found has your drum on his wrist.", "sad");
        meena.mood("cry").jolt();
        await ui.say(meena, "…Left hand?", "cry");
        await ui.say(c.jolly, "Left hand.", "sad");
        await ui.say(meena, "Then go in there and say his name properly.", "serious");
      }
      c.st.remove("meena");
    },
  },
};

export const closingText = {
  case02: {
    argue: {
      doubt: ["My client struck a man once. You have all watched it, several times.", "He did not fall. The State must prove she killed. It has proved she was angry."],
      alive: ["The man my client is accused of killing bought a bus ticket afterwards.", "Devdas Pai is alive, Your Honour. I cannot hand him to you. The police could have."],
      truth: ["The man in the creek had a drum on his wrist. His name is Kiran Shirke, mason, aged twenty-five.", "He died under a slab, and was dressed as somebody worth a police case. His sister sits in your dock."],
    },
  },
};
