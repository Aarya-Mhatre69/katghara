// Case 02 data: Visarjan. An original story. No DOM in this file.

export const CASE = {
  id: "case02",
  number: "Sessions Case No. 388",
  title: "Visarjan",
  state: "State vs. Meena Shirke",
  charge: "Murder — BNS s.103(1)",
  visits: 4,
  highlighter: 10,
  label: "Case 02: Visarjan",
  pitch: "A drummer struck a man in front of two hundred people. He was found in the creek.",
  hooks: ["Two hundred people saw her hit him.", "His wife knew the watch.", "His glasses are missing.", "So who is in the creek?"],
  day: 19,
  month: "SEPTEMBER",
  hearing: "8 OCTOBER",
  given: ["fir", "pm", "panchnama", "stmt", "video"],
};

export const EVIDENCE = {
  fir: { icon: "📄", name: "FIR", tag: "chargesheet", desc: "Meena Shirke, 22, struck Devdas Pai with a drumstick at the immersion and pushed him into the creek." },
  pm: { icon: "🩺", name: "Post-mortem report", tag: "chargesheet", desc: "Body recovered 19 September. Face not recognisable." },
  panchnama: { icon: "📋", name: "Creek panchnama", tag: "chargesheet", desc: "Blue shirt, steel watch, one chappal." },
  stmt: { icon: "🗣️", name: "Wife’s identification", tag: "chargesheet", desc: "Rupa Pai knew her husband by his shirt and watch." },
  video: { icon: "📱", name: "Crowd video", tag: "prosecution", desc: "Twelve seconds. One blow of a tipru across Pai’s forehead. He stays on his feet." },

  lungs: { icon: "🫁", name: "Dry lungs", tag: "clue", desc: "No creek water in the lungs. He was dead before he was wet." },
  days: { icon: "📅", name: "Four days dead", tag: "clue", desc: "Dead four to five days when found. Pai was drumming-distance alive two nights before." },
  chest: { icon: "🦴", name: "Crushed chest", tag: "clue", desc: "Ribs broken on both sides, grey dust in the skin. No stick does that." },
  ink: { icon: "🥁", name: "Ink under the strap", tag: "clue", desc: "A tiny drum tattooed on the left wrist, hidden by the watch." },
  watch: { icon: "⌚", name: "A new hole in the strap", tag: "clue", desc: "The watch is fastened on a hole punched later, rough and fresh. It was made to fit another wrist." },

  muster: { icon: "📒", name: "Site muster roll", tag: "found", desc: "K. Shirke, mason. Struck off 15 September, ‘gone to village’. No balance paid, no tools taken." },
  slab: { icon: "🧱", name: "Broken slab, fifth floor", tag: "found", desc: "A slab came down on the night of the 15th. Fresh plaster over it. Never reported." },
  glasses: { icon: "👓", name: "Missing spectacles", tag: "found", desc: "Pai’s reading glasses and blood-pressure strips are not in the house. Dead men do not pack." },
  policy: { icon: "💰", name: "₹80 lakh insurance claim", tag: "found", desc: "Filed by Rupa Pai the morning after she identified the body." },
  stitches: { icon: "🪡", name: "Nursing-home register", tag: "found", desc: "17 September, 01:10. ‘D. Kamath’, split forehead, five stitches, paid cash. An hour after the blow." },
  bus: { icon: "🚌", name: "Bus ticket to Karwar", tag: "found", desc: "Seat 14, 04:15, 17 September. D. Kamath, head bandaged, carrying a red account book." },
  tattoo: { icon: "📸", name: "Kiran’s photograph", tag: "found", desc: "Meena’s brother, grinning, a tiny drum tattooed on his left wrist. Missing since the 15th." },
  kiran: { icon: "🕯️", name: "Kiran Shirke", tag: "found", desc: "The body in the creek is your client’s brother. She does not know." },
};

export const DOCS = [
  {
    id: "fir", title: "First Information Report", stamp: "CREEK ROAD P.S.", lines: [
      { t: "FIR No. 517/2026 · u/s 103(1) BNS · Informant: Bhola Nishad, site foreman." },
      { t: "“The drummer girl shouted at Pai saheb and hit his head with her stick.”", miss: "The whole creek saw that. Denying it gets me nowhere." },
      { t: "“Then she pushed him into the water and he did not come up.”", miss: "A push nobody filmed, told by one man. Keep him for cross." },
      { t: "Accused arrested 19 September after the body was identified." },
    ],
  },
  {
    id: "pm", title: "Post-mortem Report", stamp: "CIVIL HOSPITAL", lines: [
      { t: "Male, about 25 to 55 years. Face not recognisable.", miss: "Twenty-five to fifty-five. That is not an age, that is a shrug." },
      { t: "Time since death: four to five days before recovery.", clue: "days" },
      { t: "No water or creek matter found in the lungs or airway.", clue: "lungs" },
      { t: "Multiple fractured ribs on both sides. Grey powder embedded in the skin.", clue: "chest" },
      { t: "Left wrist: small drum-shaped tattoo beneath the watch strap.", clue: "ink" },
      { t: "Opinion reserved pending chemical analysis.", miss: "Reserved. The doctor is not as sure as the police." },
    ],
  },
  {
    id: "panchnama", title: "Creek Panchnama", stamp: "19 SEPT", lines: [
      { t: "Body caught in mangroves 300 metres below the immersion ghat." },
      { t: "Blue checked shirt, grey trousers, one rubber chappal." },
      { t: "Steel watch, strap fastened on a roughly punched extra hole.", clue: "watch" },
      { t: "No spectacles, no wallet, no phone.", miss: "The creek takes what it likes. I need more than an absence here." },
    ],
  },
  {
    id: "stmt", title: "Statement of Rupa Pai", stamp: "BNSS s.180", lines: [
      { t: "“It is my husband. It is his shirt and his watch.”", miss: "She names the things and not one mark on the man." },
      { t: "“He went to the immersion to give some money to a worker’s family.”", miss: "Whose family? Keep that question." },
      { t: "“I did not wish to look at the face.”", miss: "Understandable. Convenient. Both." },
    ],
  },
];

export const LOCATIONS = [
  {
    id: "site", name: "Shetty Skyline", sub: "The builder’s site", set: "site", x: 300, y: 420, npc: { key: "shetty", x: 640, y: 830, mood: "smug" },
    spots: [
      { id: "muster", x: 330, y: 690, label: "Muster roll in the shed", gives: "muster", lines: ["Shirke, K. A line through his name on the 15th.", "‘Gone to village.’ His trowel is still hanging here."] },
      { id: "slab", x: 1150, y: 410, label: "Fresh plaster, fifth floor", gives: "slab", lines: ["One floor has been plastered and painted. Only one.", "Under it, a slab broken like a biscuit."] },
      { id: "shetty", x: 640, y: 470, label: "Talk to Mr. Shetty", offer: true },
    ],
  },
  {
    id: "home", name: "Pai residence", sub: "The widow", set: "flat", x: 520, y: 230, npc: { key: "rupa", x: 1100, y: 760, flip: true, mood: "serious" },
    spots: [
      { id: "shelf", x: 320, y: 300, label: "His bedside shelf", gives: "glasses", lines: ["A clean rectangle in the dust where a spectacle case sat.", "The tablet strips are gone too."] },
      { id: "papers", x: 640, y: 665, label: "Envelope on the table", gives: "policy", lines: ["An insurance claim, already stamped.", "Eighty lakh. She filled it in very neat handwriting for a grieving woman."] },
    ],
  },
  {
    id: "clinic", name: "Sai Nursing Home", sub: "Open all night", set: "hospital", x: 1180, y: 250, npc: { key: "doctor", x: 830, y: 800, mood: "neutral" },
    spots: [
      { id: "register", x: 520, y: 520, label: "Night register", gives: "stitches", lines: ["‘Fell on the steps’, he said. Five stitches.", "He paid cash and asked for the time of the first bus."] },
    ],
  },
  {
    id: "stand", name: "Creek road", sub: "The night bus stand", set: "creek", x: 1270, y: 620,
    spots: [
      { id: "booking", x: 1180, y: 700, label: "Booking clerk’s counterfoils", gives: "bus", lines: ["‘Bandage, red book, kept looking behind him.’", "One seat to Karwar. Name: D. Kamath."] },
      { id: "steps", x: 420, y: 790, label: "The immersion steps", lines: ["Twelve steps down to the water.", "Push a man in here and two hundred people would hear the splash."] },
    ],
  },
  {
    id: "chawl", name: "Meena’s room", sub: "Her mother’s trunk", set: "chawl", x: 250, y: 640, npc: { key: "lata", x: 780, y: 830, flip: true, mood: "sad" },
    spots: [
      { id: "trunk", x: 560, y: 610, label: "A framed photograph", gives: "tattoo", lines: ["‘My Kiran. He sends money on the tenth. This month, nothing.’", "On his wrist, a tiny drum. The same as his sister’s."] },
    ],
  },
];

export const WITNESSES = [
  {
    id: "rupa", who: "rupa", name: "Rupa Pai", role: "PW-1 · Widow", weeps: true,
    opening: ["I have lit his pyre already. What more do you want from me?"],
    statements: [
      { t: "I knew my husband the moment I saw him.", press: "Jolly: By what?\nRupa: A wife knows.", breaks: ["ink", "tattoo"], value: 12, caught: ["The man on that table had a drum tattooed on his wrist.", "Did your husband have a drum tattooed on his wrist, Mrs. Pai?"], reply: "I… I did not look at the wrist." },
      { t: "That is his watch. He never took it off.", press: "Jolly: It fitted him well?\nRupa: Like his own skin.", breaks: ["watch"], value: 8, caught: ["A new hole, punched with something blunt.", "Who made your husband’s watch fit, after twenty years?"], reply: "He… had lost weight." },
      { t: "He left the house with nothing but his phone and that envelope.", press: "Jolly: No spectacles?\nRupa: Why would he need them at night?", breaks: ["glasses"], value: 10, caught: ["His glasses and his tablets are not in your house.", "Did the creek also take the tablet strips from his shelf?"], reply: "I gave them away. It hurt to see them." },
      { t: "I want nothing from his death.", press: "Jolly: Nothing at all?\nRupa: Only justice.", breaks: ["policy"], value: 8, caught: ["Eighty lakh, claimed the very next morning."], reply: "He told me to file it." },
    ],
    objection: {
      line: "Objection! The widow is being asked to relive the identification.",
      choices: [
        { t: "“Identification is the whole case, Your Honour. If it fails, so does the charge.”", right: true },
        { t: "“She seems to be living it quite well.”" },
        { t: "“Then let us skip identification.”" },
      ],
    },
  },
  {
    id: "bhola", who: "bhola", name: "Bhola Nishad", role: "PW-3 · Site foreman",
    opening: ["I saw the whole thing, saheb. I am a simple man."],
    statements: [
      { t: "She hit him, and then she pushed him into the creek.", press: "Jolly: You saw him go under?\nBhola: With a big splash.", breaks: ["stitches", "lungs", "bus"], value: 14, caught: ["An hour later he was getting five stitches.", "Do men who drown usually ask about bus timings?"], reply: "Then… he must have climbed out and fallen in again." },
      { t: "Pai saheb was dead that night itself.", press: "Jolly: You are certain of the night?\nBhola: The night of bappa. Who forgets?", breaks: ["days", "stitches"], value: 10, caught: ["The body had been dead two days before that night even began."], reply: "Doctors make mistakes, saheb." },
      { t: "The Shirke boy took his wages and went to his village on the 14th.", press: "Jolly: You saw him to the bus?\nBhola: With my own hands.", breaks: ["muster", "tattoo"], value: 8, caught: ["Your own register strikes him off on the 15th, with his wages unpaid.", "You sent him home a day before you wrote him down as working?"], reply: "Dates, saheb. I am weak in dates." },
      { t: "There has been no accident at our site. Not a single one.", press: "Jolly: Not even a small one?\nBhola: Not even a nail.", breaks: ["slab", "chest"], value: 12, caught: ["A whole slab under new plaster. Grey dust in a dead man’s skin."], reply: "(He looks to the back of the court, where Shetty sits.)" },
    ],
    objection: {
      line: "Objection! The building site is not on trial!",
      choices: [
        { t: "“The witness’s motive is, Your Honour. It lives at that site.”", right: true },
        { t: "“It should be. Have you seen the plaster?”" },
        { t: "“Withdrawn. Sorry, Mr. Shetty.”" },
      ],
    },
  },
  {
    id: "doctor", who: "doctor", name: "Dr. Anita Kulkarni", role: "PW-5 · Medical officer",
    opening: ["I will tell you what the body says. It does not tell me its name."],
    statements: [
      { t: "I received the body as that of Devdas Pai.", press: "Jolly: Received as. Not established as?\nDr: I wrote what the police wrote.", breaks: ["ink", "watch"], value: 8, caught: ["You yourself recorded a tattoo no one has matched to Pai."], reply: "No DNA sample has been compared. That is correct." },
      { t: "A blow to the head can be fatal.", press: "Jolly: Was there a fatal head wound?\nDr: I did not say that.", breaks: ["chest", "slab"], value: 12, caught: ["The ribs are broken on both sides. The skull is whole.", "Is that a drumstick, Doctor, or a ceiling?"], reply: "A very heavy weight, falling or pressing. Not a stick." },
      { t: "He could have died in the water.", press: "Jolly: Could have?\nDr: It is a creek.", breaks: ["lungs"], value: 10, caught: ["Not a spoonful of creek in his lungs."], reply: "Then he was dead before immersion. Yes." },
    ],
    objection: {
      line: "Objection! Counsel is making the doctor identify a stranger.",
      choices: [
        { t: "“I am asking who she did not identify, Your Honour.”", right: true },
        { t: "“Somebody has to.”" },
        { t: "“Then let the police guess again.”" },
      ],
    },
  },
];

export const dealTheory = "doubt";
// Holding this is what makes the true story arguable.
export const truthEvidence = "kiran";
export const THEORIES = {
  doubt: { name: "“One blow killed nobody.”", sub: "Admit the drumstick. Say nothing about who is in the creek.", threshold: 52, support: { video: 8, lungs: 12, days: 12, chest: 8, stitches: 10 } },
  alive: { name: "“Devdas Pai is alive.”", sub: "Say the dead man is running. You cannot produce him.", threshold: 70, support: { stitches: 14, bus: 14, glasses: 10, policy: 8, watch: 8 } },
  truth: { name: "“This is Kiran Shirke.”", sub: "Name the man in the creek, and who put him there.", threshold: 68, needsTruth: true, support: { kiran: 14, slab: 12, muster: 10, chest: 10, stitches: 6, days: 4, lungs: 4 } },
};

export const LINKS = [
  { id: "dry", pair: ["lungs", "days"], text: "He was dead before the drums began." },
  { id: "fall", pair: ["chest", "slab"], text: "A slab did this. Not a girl with a stick." },
  { id: "struck", pair: ["muster", "slab"], text: "The site lost a man and wrote that he went home." },
  { id: "walked", pair: ["stitches", "video"], text: "Her blow was stitched. He walked away from it." },
  { id: "flight", pair: ["glasses", "bus"], text: "Pai packed, then left. He is alive." },
  { id: "dressed", pair: ["watch", "policy"], text: "Somebody dressed a body as a rich man." },
  {
    id: "name", pair: ["ink", "tattoo"], text: "The drum on the dead man’s wrist is Kiran’s.", gives: "kiran",
    reveal: `<small>TWO WRISTS</small>
      <h4>The man in the creek <em>is</em> Kiran Shirke</h4>
      <p>Crushed on the 15th. Kept somewhere two days. Dressed in an accountant’s shirt and watch.</p>
      <p>Then the accountant vanished, with the book that shows who paid to keep it quiet.</p>
      <p class="reveal__counsel">Accused: <b>Meena Shirke</b></p>
      <p class="reveal__hand">She is being tried for a death, and nobody has told her it is her brother’s.</p>`,
    button: "Oh, no.",
  },
  { id: "sister", pair: ["kiran", "meena"], text: "Whatever the verdict, someone has to tell her." },
];

export const PEOPLE = {
  jolly: { name: "Jolly", note: "You. Still behind on rent." },
  meena: { name: "Meena", note: "Your client. Drummer. Hit Pai once, in front of everyone." },
  pai: { name: "Devdas Pai", note: "Shetty’s accountant. Officially dead." },
  rupa: { name: "Rupa Pai", note: "Identified the body by a shirt and a watch." },
  bhola: { name: "Bhola", note: "Foreman. The only man who saw a push." },
  shetty: { name: "Shetty", note: "Builder. Every flat sold before Diwali." },
};

export const ENDINGS = {
  sach: { icon: "🥁", name: "Her Brother’s Name", tone: "win", head: "She heard it from you first.", text: "Meena is acquitted of murder and fined for the blow. Shetty and his foreman are arrested at the fifth-floor slab. Pai is brought back from Karwar with a red book. On the next immersion night she plays for Kiran, and nobody asks her to stop." },
  spectacle: { icon: "📣", name: "Named in Open Court", tone: "mid", head: "True, and cruel.", text: "Meena walks free. Shetty is arrested. She learned that her brother was dead while you were making your best point, and she has not spoken to you since." },
  ghost: { icon: "👻", name: "The Living Dead", tone: "mid", head: "Pai is alive. Who was burned?", text: "Pai is picked up in Karwar and the charge collapses. Meena thanks you and asks if you could help find her brother next." },
  doubt: { icon: "🌫️", name: "Benefit of Doubt", tone: "mid", head: "Acquitted. Unanswered.", text: "The death is not proved against her. The file records an unknown male. In a village on the coast, a mother keeps waiting for the tenth of the month." },
  sold: { icon: "💼", name: "Plaster", tone: "lose", head: "Shetty Skyline, flat 302, is in your name.", text: "You asked no questions about the body and nobody else did. The slab stays painted. Gopal says the new flat has good light." },
  convicted: { icon: "⛓️", name: "Life", tone: "lose", head: "Convicted of killing a living man.", text: "Guilty under section 103(1). Somewhere in Karwar an accountant reads about it, finishes his tea, and does not come forward." },
};

export function endingFor(state, theory, accepted) {
  if (state.deal) return "sold";
  if (!accepted) return "convicted";
  if (theory === "truth") return state.told === "first" ? "sach" : "spectacle";
  return theory === "alive" ? "ghost" : "doubt";
}
export const rankBase = { sach: 70, spectacle: 45, ghost: 40, doubt: 30, sold: 5, convicted: 5 };

export const hints = {
  prologue: "Meow. You saw her hit him. Did you see him fall?",
  meeting: "Sisters notice wrists. Listen to every small thing she says about him.",
  confront: "Think about who she is asking you to find, and where you last saw that wrist.",
  docs: {
    days: "Meow. When did this man die? Read the doctor’s clock, not the foreman’s.",
    lungs: "A drowned man drinks the creek. Did this one?",
    chest: "Count the ribs. Then look at the size of a drumstick.",
    ink: "Something was hiding under that watch.",
    watch: "Read how the watch was fastened.",
  },
  trial: {
    rupa: [
      "Meow. I know my humans by their hands. What would she recognise without seeing a face?",
      "A thing you wear every day gets used to you. Look for the wear.",
      "If you packed for one night, what would still be on your bedside table?",
      "Forget what she says she wants. What did she ask for in writing?",
    ],
    bhola: [
      "A splash is a sound. What would prove the rest of his story?",
      "He remembers the festival. Who else kept time that night?",
      "Two claims in one breath, lawyer. When did the boy leave, and did he get paid?",
      "Even I leave paw prints in wet cement. What marks would an accident leave?",
    ],
    doctor: [
      "Did she examine the man’s name, or did someone hand it to her?",
      "Can be, she says. Where did she actually find the damage?",
      "A creek is a place. What would tell her how he died?",
    ],
  },
  places: {
    tattoo: "Her mother keeps photographs. Go to their room.",
    stitches: "A split forehead needs stitches. Who was open all night?",
    muster: "Builders write down who comes and who stops coming.",
    slab: "New paint on one floor only. Visit the site.",
    bus: "A man who runs at night needs a ticket. Try the creek road.",
    glasses: "What would a living man take from his own house?",
    policy: "Grief with paperwork. Visit the widow.",
  },
};

export const TRUTH = [
  { at: "15 SEPT", label: "THE SITE", set: "site", cast: [["bhola", 640, { mood: "panic" }], ["shetty", 940, { flip: true, mood: "serious" }]], text: "A slab gives way. A mason is under it. A foreman makes one phone call, and not to a doctor." },
  { at: "16 SEPT", label: "THE ACCOUNTANT", set: "site", cast: [["pai", 760, { mood: "worried" }]], text: "Pai is told to write the boy home. He writes it, and keeps a second book, and understands he is next." },
  { at: "17 SEPT", label: "THE GHAT", set: "creek", cast: [["pai", 640, { mood: "sad" }], ["meena", 940, { flip: true, mood: "angry" }]], text: "He carries her brother’s wages to her. He cannot say why. She hits him for the way he will not look at her." },
  { at: "19 SEPT", label: "THE MANGROVES", set: "creek", cast: [["rupa", 780, { mood: "serious" }]], text: "A shirt, a watch, a punched strap. A wife says yes, so that her husband can stay dead and alive." },
];
