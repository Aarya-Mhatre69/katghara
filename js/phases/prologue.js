// Cold open (what the city thinks happened) and the client's mother at the door.
/* global gsap */
import * as ui from "../engine/ui.js";
import { sfx } from "../engine/audio.js";
import { CASE } from "../case/case01.js";
import { give } from "../state.js";
import { AMBUSH } from "../case/versions.js";
import { courtroom } from "./court.js";

// Three weeks of story, seen from its worst second.
async function coldOpen(st) {
  const c = courtroom(st);
  st.cam.cut(c.jolly.shot(2.6));
  c.jolly.mood("shock");
  await ui.say(c.app, AMBUSH.ask, "smug");
  st.cam.cut({ ...c.judge.shot(2.4), r: 4 });
  await ui.say(c.judge, AMBUSH.order, "serious");
  st.cam.cut(c.jolly.shot(2.2));
  st.cam.to(c.jolly.shot(3.1, 0, -10), 4, "power1.in");
  c.jolly.mood("sad");
  sfx.impact();
  await ui.narrate("HE HAS [NO ANSWER].", { tone: "red" });
  await ui.card("Twenty-five days earlier", "NAVGHAR", "9 July. It is raining.");
}

export async function prologue(st) {
  ui.hideHud();
  ui.bars(true);
  await coldOpen(st);
  st.scene("lane", { weather: "rain", rain: true, music: "night" });
  st.cam.cut({ x: 500, y: 320, z: 1.5 });
  st.cam.to({ x: 800, y: 470, z: 1.05 }, 5, "power1.inOut");
  await ui.narrate("NAVGHAR. 9 JULY. [11:05 PM].");

  const sunny = st.add("sunny", 560, 815, { mood: "worried" });
  const sethi = st.add("sethi", 860, 815, { mood: "angry" });
  st.cam.to({ x: 710, y: 540, z: 1.55 }, 0.8);
  sunny.pose("plead");
  await ui.say(sethi, "Ten minutes! Your advert says TEN minutes. This is sixteen.", "angry");
  await ui.say(sunny, "Sir, the lane was flooded, sir. Please don’t give one star, my ID will get blocked.", "worried");
  sethi.pose("raise", 0.2);
  await ui.pause(0.45);
  sethi.pose("pointLeft", 0.12);
  sfx.impact();
  ui.flash("#fff", 0.35);
  st.cam.punch(sunny.shot(2.3), 0.3);
  st.cam.shake(22);
  sunny.mood("shock").jolt();
  await ui.narrate("ONE [SLAP]. ONE [STAR]. ONE JOB, GONE.", { tone: "red" });

  sethi.pose("rest");
  sunny.mood("angry");
  sunny.pose("rest");
  st.cam.to(sunny.shot(2.5, 0, 10), 0.6);
  await ui.say(sunny, "“Aaj usko chhodunga nahi.” (voice note, 11:12 PM)", "angry");

  st.lightning();
  st.remove("sunny");
  st.remove("sethi");
  st.cam.cut({ x: 800, y: 540, z: 1.25, r: -3 });
  await ui.narrate("[11:44 PM]", { tone: "yellow" });

  // The crash, told in silhouettes of light: we never see who does what.
  const beam = document.createElementNS("http://www.w3.org/2000/svg", "g");
  beam.innerHTML = `<path d="M0 0 L520 -110 L520 110Z" fill="#fff3b0" opacity=".3"/><circle r="26" fill="#fff7c8"/>`;
  st.world.querySelector(".people").appendChild(beam);
  sfx.whoosh();
  await gsap.fromTo(beam, { x: -500, y: 720 }, { x: 760, y: 720, duration: 0.9, ease: "power3.in" });
  sfx.impact();
  ui.flash("#fff", 0.9);
  st.cam.shake(36, 0.6);
  beam.remove();
  st.freeze(true);
  await ui.narrate("A MAN IS [DEAD].", { tone: "red" });
  await ui.narrate("THE CITY ALREADY KNOWS WHO [DID IT].", { tone: "cyan" });
  st.freeze(false);
  sfx.rain(false);

  await ui.card("COURTROOM SIMULATOR · CASE 01", "KATGHARA", "Everyone who steps into the box is hiding something.");

  // ---- the office ----
  st.scene("office", { weather: "dust", music: "office" });
  const jolly = st.add("jolly", 620, 830, { scale: 1.05, mood: "smug", outfit: "casual" });
  const gopal = st.add("gopal", 1010, 830, { flip: true, mood: "serious" });
  ui.hud({ label: "JOLLY’S CHAMBER (RENTED)", when: "10 JULY · 09:30", meters: "" });
  st.cam.cut({ x: 690, y: 300, z: 1.9 });
  await ui.narrate("[ADV. JAIVEER ‘JOLLY’ RANE.] LL.B., THIRD ATTEMPT.", { tone: "yellow" });
  st.cam.to({ x: 810, y: 500, z: 1.3 }, 1.2);
  gopal.pose("open");
  await ui.say(gopal, "Four months’ rent, Jolly. Four. And thirty-two vada pav on account.");
  jolly.pose("plead");
  await ui.say(jolly, "Gopalji, a great lawyer is judged by his cases, not his accounts.", "smug");
  await ui.say(gopal, "What cases?", "serious");
  jolly.mood("worried").pose("think");
  await ui.say(jolly, "…You had to go straight to the weak point.");

  sfx.buzz();
  gopal.pose("rest");
  jolly.pose("rest");
  st.remove("gopal");
  const lata = st.add("lata", 1040, 830, { flip: true, mood: "cry" });
  gsap.from(lata.q(".flip"), { opacity: 0, duration: 0.5 });
  st.cam.to(lata.shot(1.8), 0.9);
  await ui.say(lata, "Vakil saab? They took my Sunil at six in the morning. They are saying murder.");
  await ui.say(lata, "Three lawyers said no. The dead man built half of Navghar.");
  st.cam.to(jolly.shot(2), 0.7);
  await ui.say(jolly, "Three lawyers are sensible people.", "serious");
  st.cam.to(lata.shot(2.2), 0.5);
  lata.pose("plead");
  await ui.say(lata, "I have seven thousand rupees. And these two bangles.", "sad");

  st.cam.to({ x: 830, y: 500, z: 1.4 }, 0.6);
  jolly.mood("serious");
  const fee = await ui.choose("What does Jolly take?", [
    { id: "cash", label: "Take the ₹7,000", sub: "Gopal has to eat too." },
    { id: "bangles", label: "Take cash and bangles", sub: "Business is business." },
    { id: "free", label: "“Pay me when he’s home.”", sub: "The landlord will not enjoy this." },
  ]);
  if (fee === "free") {
    lata.mood("happy");
    await ui.say(jolly, "Keep them. Pay me when he is sitting in your house, eating.", "happy");
    await ui.say(lata, "Then he is coming home. You said it.", "happy");
  } else if (fee === "bangles") {
    lata.mood("sad");
    await ui.say(jolly, "Both. Courts don’t run on blessings.", "smug");
    await ui.narrate("SHE TAKES THEM OFF [SLOWLY].", { small: true });
  } else {
    await ui.say(jolly, "Seven is fine. Keep the bangles. Weddings happen.", "happy");
  }
  lata.pose("rest");
  await ui.say(lata, "The police gave this. They call it the chargesheet.", "worried");
  await ui.card(CASE.number, CASE.state, CASE.charge);
  ["fir", "pm", "panchnama", "stmt", "voicenote"].forEach(give);
  ui.bars(false);
}
