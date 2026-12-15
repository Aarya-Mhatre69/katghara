// Two visits to the lock-up: first the story Sunny tells, then the one he owes you.
import * as ui from "../engine/ui.js";
import { sfx } from "../engine/audio.js";
import { S } from "../state.js";

function lockup(st) {
  st.scene("lockup", { weather: "dust", music: "night" });
  const jolly = st.add("jolly", 560, 830, { mood: "serious" });
  const sunny = st.add("sunny", 1040, 830, { flip: true, mood: "sad" });
  st.cam.cut({ x: 800, y: 500, z: 1.3 });
  return { jolly, sunny };
}

export async function firstMeeting(st) {
  const { jolly, sunny } = lockup(st);
  ui.hud({ label: "LOCK-UP No. 2", when: "10 JULY · 14:00", meters: "" });
  await ui.say(sunny, "I didn’t kill anyone, saab.", "cry");

  const asked = new Set();
  while (asked.size < 2) {
    st.cam.to({ x: 800, y: 500, z: 1.3 }, 0.5);
    const q = await ui.choose("Ask him", [
      { id: "where", label: "“Where were you at 11:44?”", disabled: asked.has("where") },
      { id: "note", label: "“Explain this voice note.”", disabled: asked.has("note") },
      { id: "trust", label: "“Are you lying to me?”", disabled: asked.has("trust") },
    ]);
    asked.add(q);
    st.cam.to(sunny.shot(2.2), 0.6);
    if (q === "where") {
      sunny.look(-0.8, 0.7);
      await ui.say(sunny, "Home. After the slap I went straight home and slept. Ask Aai.", "worried");
      await ui.say(jolly, "(He said that to the floor.)", "serious");
    } else if (q === "note") {
      await ui.say(sunny, "Anger, saab. Everyone says such things. My ID was blocked. Eighteen thousand a month, gone.", "angry");
    } else {
      sunny.jolt();
      await ui.say(sunny, "Why would I lie to my own lawyer?", "panic");
      await ui.say(jolly, "Because everyone does. It’s the one free thing in the court compound.", "smug");
    }
    sunny.look(0, 0);
  }

  sunny.mood("worried");
  st.cam.to({ x: 800, y: 500, z: 1.5 }, 0.6);
  await ui.say(sunny, "Saab, my friend Bunty will say I was with him all night. He’s ready. He’s good at it.");
  const c = await ui.choose("Bunty will swear to anything", [
    { id: "no", label: "“No manufactured witnesses.”", sub: "A lie in the box is a lie you own." },
    { id: "keep", label: "“Keep him on standby.”", sub: "An alibi you can call in court. Risky.", tone: "danger" },
  ]);
  S.buntyReady = c === "keep";
  await ui.say(jolly, c === "keep" ? "Tell him to remember one story and only one." : "Tell Bunty to go sell his talent to a politician.", c === "keep" ? "smug" : "serious");
  await ui.narrate("YOU HAVE [FOUR VISITS] BEFORE THE HEARING.", { tone: "yellow" });
}

export async function confrontation(st) {
  const { jolly, sunny } = lockup(st);
  ui.hud({ label: "LOCK-UP No. 2", when: "2 AUGUST · EVE OF HEARING", meters: "" });
  await ui.say(jolly, "Tomorrow we go in. One more time, Sunny. Where were you at 11:44?", "serious");
  await ui.say(sunny, "Home, saab. Same as before.", "worried");

  const proof = {
    shard: ["This was in the gutter. Your indicator has a twin somewhere.", "I… lots of bikes have orange lights."],
    cctv: ["The chemist’s camera. 11:44. Your bike, your jacket, your company name glowing.", ""],
    garage: ["Eight in the morning, Salim’s garage. New indicator. Who fixes a bike before breakfast?", ""],
  };
  let tries = 3;
  while (tries > 0) {
    st.cam.to({ x: 800, y: 500, z: 1.3 }, 0.4);
    const c = await ui.choose(`Make him tell you (${tries} ${tries === 1 ? "try" : "tries"} left)`, [
      { id: "show", label: "Put something on the table", sub: "Choose from the case file" },
      { id: "stop", label: "Leave it. Trust the client.", sub: "You will not know what really happened." },
    ]);
    if (c === "stop") break;
    const id = await ui.caseFile({ present: true, title: "Show Sunny…" });
    if (!id) continue;
    if (!proof[id]) {
      tries--;
      sfx.wrong();
      await ui.say(sunny, "What has that got to do with me, saab?", "serious");
      continue;
    }
    st.cam.punch(sunny.shot(2.5), 0.4);
    await ui.say(jolly, proof[id][0], "angry");
    st.cam.shake(10);
    sunny.mood("panic").jolt();
    S.truth = true;
    break;
  }

  if (!S.truth) {
    await ui.say(jolly, "Fine. You were asleep. God help us both if a camera says otherwise.", "sad");
    return;
  }
  sfx.music("tension");
  await ui.say(sunny, "…I went back.", "cry");
  await ui.say(sunny, "I took a brick. For his car. Only the glass, saab, I swear on Aai.");
  await ui.say(sunny, "I put my light off so nobody would see. I was looking up at his window.");
  await ui.say(sunny, "He came from nowhere. Walking like a drunk, holding his head. I hit him here, on the side.");
  await ui.say(sunny, "He fell. I ran. In the morning I changed the indicator.", "cry");
  st.cam.to(jolly.shot(2.1), 0.8);
  await ui.say(jolly, "Holding his head. BEFORE you touched him?", "shock");
  await ui.say(sunny, "Both hands, saab.", "sad");
  await ui.narrate("HE IS [GUILTY]. JUST NOT OF [THIS].", { tone: "yellow" });
}
