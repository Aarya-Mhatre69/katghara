// The threads you can tie on the mystery board. Pure data and logic, no DOM.
export const PEOPLE = {
  jolly: { name: "Jolly", note: "You. Third attempt at LLB. One page you never talk about." },
  sunny: { name: "Sunny", note: "Your client. 21. Says he was asleep." },
  sethi: { name: "Harish Sethi", note: "The dead man. Builder. Slaps delivery boys." },
  nandini: { name: "Nandini", note: "His widow. The informant. Keeps her dupatta very high." },
  yadav: { name: "Yadav", note: "The watchman. The only eyewitness." },
};

export const LINKS = [
  { id: "table", pair: ["marble", "table"], text: "His head met her table, not the road." },
  { id: "walked", pair: ["fall", "cctv"], text: "He was dying before any bike came." },
  { id: "brick", pair: ["brick", "hip"], text: "Nobody was ever struck with that brick." },
  { id: "waited", pair: ["delay", "neck"], text: "She waited 22 minutes. She was afraid he would get up." },
  { id: "witness", pair: ["signout", "band"], text: "She took away the one witness that cannot lie." },
  { id: "bought", pair: ["deposit", "yadav"], text: "The eyewitness was bought before lunch." },
  { id: "hid", pair: ["garage", "shard"], text: "Sunny did hit him, and hid it. Your client is not clean." },
  { id: "again", pair: ["neck", "photo"], text: "Fingers on her throat. This was not the first time.", gives: "oldfile", reveal: `<small>FROM THE TRUNK UNDER GOPAL’S STALL · 2018</small>
        <h4>Nandini Sethi <em>vs.</em> Harish Sethi</h4>
        <p>Complaint of cruelty. Marks on the throat. Medical report: <s>Exhibit P-4</s> <u>not produced on record</u>.</p>
        <p>Accused acquitted.</p>
        <p class="reveal__counsel">Counsel for the accused: <b>J. Rane</b></p>
        <p class="reveal__hand">The missing page is in your own handwriting file. You were hungry. He paid in advance.</p>`, button: "I remember now." },
  { id: "self", pair: ["oldfile", "jolly"], text: "She asked the law for help once. You are why it said no." },
];

export const findLink = (a, b) => LINKS.find((l) => l.pair.includes(a) && l.pair.includes(b) && a !== b);
