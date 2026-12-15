// The ambush, and the same minute told three ways. No DOM in this file.

// Asked once in the cold open and again, for real, in the middle of the trial.
export const AMBUSH = {
  ask: "Tell the court, Mr. Rane. Where is page four?",
  order: "Answer her, Mr. Rane.",
};

// Each telling has three things you can point at; exactly one of them cannot be true.
const YADAV = {
  id: "yadav", who: "yadav", title: "THE WATCHMAN’S [23:44]",
  line: "The boy came with his light blazing, saab. Sahib stood right there. Then the brick.",
  details: [
    { id: "light", label: "The headlight is on", at: "light", wrong: true, why: "The chemist’s camera shows a dark bike. There was no light." },
    { id: "brick", label: "The boy has a brick", at: "brick", why: "He did have one. Holding it is not using it." },
    { id: "sethi", label: "Sethi is in the lane", at: "sethi", why: "He was in the lane. Nobody disputes that." },
  ],
};
const SUNNY = {
  id: "sunny", who: "sunny", title: "THE BOY’S [23:44]",
  line: "Light off, saab. He walked into me. The brick never left my bag.",
  details: [
    { id: "light", label: "The headlight is off", at: "light", why: "That part is true. He switched it off himself." },
    { id: "brick", label: "The brick stays in the bag", at: "brick", wrong: true, why: "The panchnama found it six metres from the body. It left the bag." },
    { id: "sethi", label: "Sethi walks into him", at: "sethi", why: "He did. A man with a cracked skull does not walk straight." },
  ],
};
const STATE = {
  id: "state", who: "app", title: "THE STATE’S [23:44]",
  line: "A healthy man steps out to take a call. The accused rides at him in the dark. That is all.",
  details: [
    { id: "light", label: "The bike is dark", at: "light", why: "True, and it will hurt you." },
    { id: "brick", label: "The boy brought a brick", at: "brick", why: "He brought one. That is not in doubt." },
    { id: "sethi", label: "Sethi is perfectly healthy", at: "sethi", wrong: true, why: "He was already holding his head before the bike reached him." },
  ],
};
const NANDINI = {
  id: "nandini", who: "nandini", title: "THE WIDOW’S [23:44]",
  line: "He went down smiling, to take a call. I watched from the stairs. Then he did not get up.",
  details: [
    { id: "smile", label: "He goes down smiling", at: "sethi", wrong: true, why: "At 23:38 his wrist had already recorded a hard fall, inside the flat." },
    { id: "window", label: "She watches from the stairs", at: "window", why: "She did watch. For a very long time." },
    { id: "bike", label: "A bike is in the lane", at: "light", why: "The bike was there. Everyone agrees on the bike." },
  ],
};

// Sunny can only tell it if he has admitted he was there.
export const tellings = (truth) => [YADAV, truth ? SUNNY : STATE, NANDINI];
