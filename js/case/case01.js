// Case 01 data: evidence, paper file, locations, testimony. No DOM in this file.

export const CASE = {
  id: "case01",
  number: "Sessions Case No. 214",
  title: "The 11:47 Tareekh",
  state: "State vs. Sunil ‘Sunny’ Kamble",
  charge: "Murder — BNS s.103(1)",
  visits: 4,
  highlighter: 10,
  label: "Case 01: The 11:47 Tareekh",
  pitch: "You are Jolly Rane: rent overdue, one delivery boy to save.",
  hooks: ["The boy hid a dent.", "The widow hid a bruise.", "The watchman hid ₹50,000.", "What did your lawyer hide?"],
  day: 12,
  month: "JULY",
  hearing: "3 AUGUST",
  given: ["fir", "pm", "panchnama", "stmt", "voicenote"],
};

export const EVIDENCE = {
  // papers handed to you with the chargesheet
  fir: { icon: "📄", name: "FIR", tag: "chargesheet", desc: "Lodged 01:20 AM by the widow. Names a ‘delivery boy’ who had a fight with her husband." },
  pm: { icon: "🩺", name: "Post-mortem report", tag: "chargesheet", desc: "Cause of death: bleeding inside the skull after a blow to the back of the head." },
  panchnama: { icon: "📋", name: "Spot panchnama", tag: "chargesheet", desc: "The police record of the lane, written at 2 AM in the rain." },
  stmt: { icon: "🗣️", name: "Watchman’s statement", tag: "chargesheet", desc: "Ramlal Yadav says he saw the boy ride at Sethi and strike him." },
  voicenote: { icon: "🎙️", name: "Sunny’s voice note", tag: "prosecution", desc: "23:12 — “Aaj usko chhodunga nahi.” (I won’t let him go tonight.)" },

  // clues marked in the file
  marble: { icon: "⚪", name: "White stone granules", tag: "clue", desc: "Post-mortem: white polished-stone grains in the scalp wound. A brick is red clay. A road is black tar." },
  brick: { icon: "🧱", name: "A clean brick", tag: "clue", desc: "Panchnama: brick found 6 metres from the body. No blood, no hair." },
  delay: { icon: "⏱️", name: "22 missing minutes", tag: "clue", desc: "She saw him lying there at 23:47. The ambulance was called at 00:09." },
  band: { icon: "⌚", name: "A fitness band", tag: "clue", desc: "Hospital inventory lists ‘1 black fitness band’. The police panchnama does not." },
  hip: { icon: "🦴", name: "Low hip bruise", tag: "clue", desc: "A single bruise 62 cm above the heel, no broken bone. A slow knock, not a ramming." },

  // the thread that leads back to you
  photo: { icon: "🖼️", name: "Family photograph", tag: "found", desc: "May 2018, forty degrees. Mrs. Sethi wears a blouse buttoned to the chin and a shawl over her throat." },
  oldfile: { icon: "🗄️", name: "Your old case file", tag: "found", desc: "Nandini Sethi vs. Harish Sethi, 2018. Acquitted, because one medical page never reached the court. Counsel for the husband: J. Rane." },

  // found on the ground
  shard: { icon: "🟠", name: "Amber indicator shard", tag: "found", desc: "From the gutter near the body. The bike did touch him." },
  cctv: { icon: "📹", name: "Chemist’s CCTV", tag: "found", desc: "23:43 — Sethi walks out clutching the back of his head, weaving. 23:44 — a bike arrives with its headlight OFF." },
  table: { icon: "🪨", name: "Chipped marble table", tag: "found", desc: "Flat 401: a white marble table under a new tablecloth. One corner is freshly chipped." },
  neck: { icon: "🧣", name: "Casualty nurse’s note", tag: "found", desc: "00:40 — the wife had fresh finger marks on her throat. She refused examination." },
  signout: { icon: "✍️", name: "Band sign-out slip", tag: "found", desc: "Signed by Nandini Sethi at 07:15 the next morning. The police were never told." },
  fall: { icon: "🚨", name: "Fall alert, 23:38", tag: "found", desc: "Daughter Riya’s phone: ‘Harish may have taken a hard fall.’ Six minutes before the bike. Location: flat 401." },
  garage: { icon: "🔧", name: "Garage job card", tag: "found", desc: "Sunny had a broken left indicator replaced at 8 AM. It can hurt you as much as help." },
  deposit: { icon: "💵", name: "₹50,000 deposit slip", tag: "found", desc: "Watchman Yadav, cash, 10:05 the morning after. His salary is ₹9,000." },
};

// Lines in the file. `clue` lines yield evidence when highlighted.
export const DOCS = [
  {
    id: "fir", title: "First Information Report", stamp: "NAVGHAR P.S.", lines: [
      { t: "FIR No. 331/2026 · u/s 103(1) BNS · Informant: Nandini Harish Sethi, wife." },
      { t: "“At about 11 PM a delivery boy misbehaved with my husband and my husband corrected him.”", miss: "‘Corrected.’ A slap, dressed up. Ugly, but not new to us." },
      { t: "“My husband stepped out to take a phone call. He was in a cheerful mood.”", miss: "Maybe, maybe not. I’d need something to set against it." },
      { t: "“At 11:47 I saw him lying in the lane from our stairwell window.”", clue: "delay" },
      { t: "“I informed the ambulance immediately. The call is at 12:09 AM.”", clue: "delay" },
      { t: "Accused arrested from his home at 06:30 AM." },
    ],
  },
  {
    id: "pm", title: "Post-mortem Report", stamp: "CIVIL HOSPITAL", lines: [
      { t: "Deceased: male, 58 years. Blood alcohol 82 mg per 100 ml.", miss: "He had been drinking. Every family’s uncle has been drinking." },
      { t: "Linear fracture of the occipital bone with extradural haemorrhage." },
      { t: "White polished-stone granules recovered from the scalp wound.", clue: "marble" },
      { t: "Contusion, right hip, 62 cm above the heel. Pelvis intact.", clue: "hip" },
      { t: "Opinion: death due to head injury, consistent with a blow by a hard blunt object.", miss: "That’s her opinion. I’ll ask her about it in the box." },
      { t: "Personal effects handed to hospital: wallet, ring, 1 black fitness band.", clue: "band" },
    ],
  },
  {
    id: "panchnama", title: "Spot Panchnama", stamp: "02:05 AM", lines: [
      { t: "Lane beside Sethi Heights. Heavy rain. One streetlight, not working." },
      { t: "Blood mark near the gutter, mostly washed away.", miss: "Rain. Rain eats half of every case in July." },
      { t: "One red brick found 6 metres from the body. No blood or hair seen on it.", clue: "brick" },
      { t: "Articles seized from the body: wallet, gold ring. Nothing else.", clue: "band" },
      { t: "Lobby camera of the society reported ‘not working’ by the watchman.", miss: "Convenient. But a dead camera shows nothing to anyone." },
      { t: "Panch witnesses: two residents of the society." },
    ],
  },
  {
    id: "stmt", title: "Statement of Ramlal Yadav", stamp: "BNSS s.180", lines: [
      { t: "“I am night watchman at Sethi Heights since four years.”" },
      { t: "“I was awake the whole night.”", miss: "Every watchman’s favourite sentence." },
      { t: "“Sahib came out at 11:44, walking straight, perfectly fine.”", miss: "Very sure about how straight. Keep that for cross." },
      { t: "“The boy came with full headlight. It fell on sahib’s face.”", miss: "If some camera saw that bike, we can test this." },
      { t: "“He struck sahib on the head with a brick and ran.”", miss: "Then the brick should have a story to tell. Check the other papers." },
      { t: "“I have no enmity and no reason to lie.”" },
    ],
  },
];

export const LOCATIONS = [
  {
    id: "lane", name: "The lane", sub: "Where he fell", set: "lane", x: 300, y: 420,
    spots: [
      { id: "shard", x: 790, y: 752, label: "Something in the gutter", gives: "shard", lines: ["Amber plastic. An indicator cover.", "Sunny, Sunny. You said you were in bed."] },
      { id: "cctv", x: 1280, y: 450, label: "Chemist’s shop camera", gives: "cctv", lines: ["Chemist uncle: ‘Police never asked. Police never ask.’", "Look at Sethi — holding the BACK of his head before any bike arrives.", "And the bike comes dark. No headlight."] },
      { id: "brickspot", x: 450, y: 745, label: "Where the brick lay", lines: ["Six long steps from the blood.", "A man swings a brick and then carries it gently over here? Hm."] },
    ],
  },
  {
    id: "flat", npc: { key: "nandini", x: 1100, y: 760, flip: true, mood: "serious" }, name: "Flat 401", sub: "The widow", set: "flat", x: 520, y: 230,
    spots: [
      { id: "table", x: 640, y: 665, label: "Lift the new tablecloth", gives: "table", lines: ["White marble. One corner freshly chipped.", "Nobody buys a tablecloth on the day of a funeral."] },
      { id: "photo", x: 320, y: 260, label: "Family photograph", gives: "photo", lines: ["Father, mother, daughter. Everyone smiles except the daughter.", "May 2018, says the frame. Why is madam wrapped to the chin in May?"] },
      { id: "widow", x: 1100, y: 520, label: "Talk to Mrs. Sethi", offer: true },
    ],
  },
  {
    id: "hospital", npc: { key: "doctor", x: 830, y: 800, mood: "neutral" }, name: "Civil Hospital", sub: "Casualty ward", set: "hospital", x: 1180, y: 250,
    spots: [
      { id: "register", x: 520, y: 520, label: "Night nurse’s register", gives: "neck", lines: ["Sister Mary: ‘The wife kept her dupatta very high.’", "‘Finger marks. Fresh. I wrote it down. Nobody read it.’"] },
      { id: "locker", x: 1090, y: 470, label: "Property locker log", gives: "signout", lines: ["One fitness band. Signed out 07:15.", "By the grieving widow. Before breakfast."] },
    ],
  },
  {
    id: "garage", name: "Salim’s Garage", sub: "Bike doctor", set: "garage", x: 1270, y: 620,
    spots: [
      { id: "jobcard", x: 1020, y: 500, label: "Today’s job cards", gives: "garage", lines: ["Left indicator. Replaced 8 AM. Customer: Sunny.", "So he hit something — and then tried to un-hit it."] },
      { id: "bike", x: 560, y: 650, label: "Sunny’s bike", lines: ["Headlight works fine. So it was switched off.", "No dent on the front. A ramming leaves a dent."] },
    ],
  },
  {
    id: "watchman", npc: { key: "yadav", x: 780, y: 830, flip: true, mood: "worried" }, name: "Watchman’s room", sub: "Yadav kaka", set: "chawl", x: 250, y: 640,
    spots: [
      { id: "tv", x: 1060, y: 500, label: "That brand-new television", lines: ["Still has the sticker. 43 inches.", "On ₹9,000 a month. Kaka is a financial genius."] },
      { id: "slip", x: 560, y: 610, label: "Paper under the steel glass", gives: "deposit", lines: ["Bank deposit slip. ₹50,000. Cash.", "Dated the morning after. Kaka, kaka, kaka."] },
    ],
  },
  {
    id: "daughter", call: true, name: "Riya Sethi", sub: "Video call, Pune", set: null, x: 830, y: 140,
    needs: ["band", "signout"], lockedSub: "You don’t know why to call her — yet",
  },
];

// Each statement: what is said, what a Press draws out, and what breaks it.
export const WITNESSES = [
  {
    id: "yadav", who: "yadav", name: "Ramlal Yadav", role: "PW-1 · Night watchman",
    opening: ["Your Honour, I saw everything. With these two eyes only."],
    statements: [
      { t: "I was on duty the whole night. Wide awake.", press: "Jolly: Even at 2 AM?\nYadav: At 2 AM I am the most awake, sir. Ask my chair." },
      { t: "At 11:44 sahib came out walking straight. Perfectly fine.", press: "Jolly: Straight like a scale?\nYadav: Straight like a flagpole.", breaks: ["cctv", "fall"], value: 12, caught: ["The camera shows sahib weaving, one hand on the back of his head.", "Was the flagpole also holding its head, kaka?"], reply: "Woh… camera angle, sir. Camera makes people crooked." },
      { t: "The boy’s headlight was full on. It lit up sahib’s face.", press: "Jolly: So you saw both faces clearly?\nYadav: Like daytime.", breaks: ["cctv"], value: 8, caught: ["No headlight. Not dim. Off.", "The streetlight was dead, too. So what daytime, kaka?"], reply: "Maybe… the light was in my memory, sir." },
      { t: "Then he hit sahib on the head with the brick.", press: "Jolly: You saw the brick touch the head?\nYadav: Saw and heard. Dhadaam.", breaks: ["brick", "marble", "shard"], value: 12, caught: ["The wound holds white stone. The brick is red and clean.", "Your ‘dhadaam’ left no blood, no hair, no dust."], reply: "Then some other dhadaam, sir. It was raining dhadaams." },
      { t: "I have no reason to lie. Nobody has given me anything.", press: "Jolly: Not even tea?\nYadav: Tea I take. Tea is not anything.", breaks: ["deposit"], value: 10, caught: ["₹50,000 in cash, the very next morning.", "That is five and a half months of being wide awake."], reply: "Madam said it was for… for Diwali.\n(It is July.)" },
    ],
    objection: {
      line: "Objection! My learned friend is mocking the witness.",
      choices: [
        { t: "“The question goes to the credibility of an eyewitness, Your Honour.”", right: true },
        { t: "“He started it, Your Honour.”" },
        { t: "“Watchmen are not witnesses under law.”" },
      ],
    },
  },
  {
    id: "doctor", who: "doctor", name: "Dr. Anita Kulkarni", role: "PW-4 · Medical officer",
    opening: ["I conducted the post-mortem. I will say what the body says, nothing more."],
    statements: [
      { t: "The cause of death was bleeding inside the skull from a blow to the back of the head.", press: "Jolly: One blow?\nDr: One. Just one head injury." },
      { t: "The injury is consistent with a blow by a brick.", press: "Jolly: ‘Consistent’. Not ‘caused’?\nDr: Consistent. A hard object with an edge.", breaks: ["marble", "table", "brick"], value: 10, caught: ["You yourself found white polished stone in the wound, Doctor.", "Show me a white, polished brick."], reply: "…It could equally be the edge of a stone surface. A step. A counter. A table." },
      { t: "With such an injury he would have dropped where he was struck.", press: "Jolly: Always? Every single head?\nDr: …Usually.", breaks: ["cctv", "fall"], value: 12, caught: ["Then how is he walking and holding his head BEFORE the bike reaches him?", "Is there such a thing as a man who is injured and does not yet know he is dying?"], reply: "Yes. A lucid interval. With this kind of bleed a person may walk and talk for many minutes." },
      { t: "The hip shows he was also struck with force by a vehicle.", press: "Jolly: How much force?\nDr: Enough to bruise.", breaks: ["hip"], value: 6, caught: ["One bruise. No fracture. Is that a ramming, or a knock?"], reply: "A low-speed knock. I would not call it a ramming." },
    ],
    objection: {
      line: "Objection! Counsel is asking the doctor to speculate.",
      choices: [
        { t: "“An expert’s opinion is exactly what she is here to give.”", right: true },
        { t: "“Speculation is allowed after lunch.”" },
        { t: "“Then strike the whole post-mortem.”" },
      ],
    },
  },
  {
    id: "nandini", who: "nandini", name: "Nandini Sethi", role: "PW-7 · Widow and informant",
    opening: ["I have lost my husband. Please ask what you must, and finish."],
    statements: [
      { t: "He went downstairs cheerful, to take a phone call.", press: "Jolly: Who called him?\nNandini: …I did not ask.", breaks: ["fall", "cctv", "table"], value: 12, caught: ["At 23:38 his wrist told your daughter he had taken a hard fall. Inside flat 401.", "He was not cheerful, Mrs. Sethi. He was hurt."], reply: "Riya… Riya got that?" },
      { t: "The moment I saw him lying there, I called for help.", press: "Jolly: The very moment?\nNandini: A wife does not look at the clock.", breaks: ["delay"], value: 8, caught: ["11:47 you saw him. 12:09 you called.", "Twenty-two minutes. In the rain."], reply: "I was… I was looking for my phone." },
      { t: "Ours was a peaceful home.", press: "Jolly: No quarrel that night?\nNandini: Every home has voices.", breaks: ["neck", "table"], value: 6, caught: ["A nurse wrote down fingers on your throat at 00:40.", "Whose fingers, Mrs. Sethi?"], reply: "(Her hand goes to her dupatta and stays there.)" },
      { t: "I have not seen his fitness band since that evening.", press: "Jolly: He wore it always?\nNandini: Even while bathing.", breaks: ["signout"], value: 6, caught: ["Your signature. 07:15. One black fitness band.", "You didn’t lose it. You collected it."], reply: "I didn’t want my daughter’s father to be… to be read like a machine." },
    ],
    objection: {
      line: "Objection! The witness is a grieving widow, not an accused!",
      choices: [
        { t: "“A boy faces life in prison, Your Honour. His grief has a mother too.”", right: true },
        { t: "“Widows lie all the time.”" },
        { t: "“Then let her grieve in the accused box.”" },
      ],
    },
  },
];

// How much each pinned exhibit helps each closing theory.
export const THEORIES = {
  alibi: { name: "“He was never there.”", sub: "Sunny was at home. The watchman is mistaken or bought.", threshold: 90, support: { deposit: 8, brick: 4 } },
  accident: { name: "“A road accident. Nothing more.”", sub: "Admit the bike, deny the intent. Ask for negligence, not murder.", threshold: 52, support: { hip: 14, brick: 12, shard: 8, cctv: 10, deposit: 4 } },
  truth: { name: "“He struck a dying man, and ran.”", sub: "The fatal injury came from upstairs. Own what Sunny did do.", threshold: 66, needsTruth: true, support: { oldfile: 6, fall: 14, marble: 12, cctv: 12, table: 8, neck: 8, hip: 8, brick: 6, shard: 4, delay: 4 } },
  widow: { name: "“The widow killed him.”", sub: "Sunny is a scapegoat. Name the real murderer.", threshold: 84, support: { fall: 14, delay: 10, table: 10, marble: 8, neck: 8, signout: 8, deposit: 8, band: 4 } },
};

export const ENDINGS = {
  katghara: { icon: "🪵", name: "Katghara", tone: "win", head: "The last one into the box was you.", text: "Sunny gets two years for negligence. Mrs. Sethi acted to save her own life, and the court says so aloud. Then it reads page P-4, eight years late. Your sanad is suspended for one year. You fry vadas under your own office. On Sundays, a woman in a cream saree buys two and pays for them." },
  insaaf: { icon: "⚖️", name: "Insaaf", tone: "win", head: "Not a murderer. Not innocent either.", text: "Acquitted of murder. Guilty of death by negligent riding: two years. The court records that Mrs. Sethi acted to save her own life, and orders an inquiry only into the night that followed. Sunny’s mother cries, then asks about visiting hours." },
  half: { icon: "🌓", name: "Half Justice", tone: "mid", head: "The boy is saved. The woman is finished.", text: "Sunny gets two years for negligence. Mrs. Sethi is arrested in the courtroom. The fingers on her throat are never discussed again. Riya Sethi stops answering calls." },
  cleanwin: { icon: "🧼", name: "Clean Acquittal, Dirty Hands", tone: "mid", head: "Sunny walks free. Completely.", text: "Nandini Sethi is charged with murder. The bike, the dark headlight and the running away are forgotten by everyone except Sunny, who has stopped sleeping." },
  easy: { icon: "🛵", name: "The Easy Tareekh", tone: "mid", head: "Call it an accident, go home early.", text: "Murder fails. Sunny is convicted for the whole death: negligent riding and hiding evidence, five years. He serves time for an injury he did not cause. Somewhere, a tablecloth stays on a marble table." },
  sold: { icon: "💼", name: "Sold Brief", tone: "lose", head: "Rent paid. Twelve months in advance.", text: "You argued the case the envelope wanted. Sunny signed wherever you pointed, because you were his lawyer. Gopal says your new chair looks very comfortable." },
  struckoff: { icon: "🚫", name: "Struck Off", tone: "lose", head: "The false witness lasted four minutes.", text: "The CCTV put the bike in the lane while Bunty swore it was parked at home. Sunny is convicted of murder. The Bar Council takes your sanad. Gopal offers you work frying vadas." },
  convicted: { icon: "⛓️", name: "Life", tone: "lose", head: "The bench did not believe you.", text: "Guilty under section 103(1). Imprisonment for life. Lata Kamble keeps holding your file, as if it might still have something in it." },
};

export const TRUTH = [
  { at: "2018", set: "office", text: "A woman asked a court for help. A hungry young lawyer kept one page in his bag." },
  { at: "23:38", set: "flat", text: "His hand on her throat. Her hands on his chest. One push. One marble corner." },
  { at: "23:41", set: "lane", text: "He walks out on his own feet, not knowing he is already dying." },
  { at: "23:44", set: "lane", text: "A dark bike, a boy looking up at a window with a brick in his hand." },
  { at: "23:47", set: "lane", text: "She sees him from the stairs. And waits." },
  { at: "00:09", set: "lane", text: "Twenty-two minutes later, she dials." },
];
