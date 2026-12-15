// Cast, drawn and rigged in SVG: lanky three-quarter figures, soft cel shade, no outlines.
// Feet are at (0,0), about 500 units tall, facing right unless flipped.
/* global gsap */
import { sfx } from "../engine/audio.js";

const LINE = "#2b1512";

export const CAST = {
  // The player. Curly black hair, thin frames, black shirt with rolled sleeves.
  jolly: { name: "Jolly", color: "#ffd23f", sex: "m", voice: 0.95, pitch: 1.0, rate: 1.05, skin: "#b9774f", hair: "#17100f", style: "curly", coat: "#1c1a22", shirt: "#1c1a22", pants: "#121016", glasses: "thin", stubble: true, band: true, casual: { band: false, rolled: true, coat: "#24232c", shirt: "#24232c" } },
  sunny: { name: "Sunny", color: "#ff8a3d", sex: "m", voice: 1.2, pitch: 1.35, rate: 1.08, skin: "#a96640", hair: "#1a1012", style: "spiky", coat: "#e8622a", shirt: "#33313d", pants: "#2e3f5c", hood: true, build: 0.93 },
  lata: { name: "Lata", color: "#f092c0", sex: "f", voice: 1.35, pitch: 0.85, rate: 0.92, skin: "#a8694a", hair: "#3a3038", style: "bun", coat: "#8a3f74", shirt: "#e8a63a", pants: "#8a3f74", saree: true, bindi: true, build: 0.93 },
  nandini: { name: "Nandini", color: "#8fd3ff", sex: "f", voice: 1.25, pitch: 1.05, rate: 0.93, skin: "#d29a70", hair: "#1c1216", style: "long", coat: "#ece6da", shirt: "#c9bfd6", pants: "#e4dccd", saree: true, scarf: true, build: 0.97 },
  riya: { name: "Riya", color: "#b6f0c8", sex: "f", voice: 1.4, pitch: 1.4, rate: 1.0, skin: "#cd9168", hair: "#2a1720", style: "bob", coat: "#2f7d72", shirt: "#f2e6d2", pants: "#2b2c48", build: 0.94 },
  yadav: { name: "Yadav", color: "#9be38a", sex: "m", voice: 0.75, pitch: 0.75, rate: 0.95, skin: "#955c3c", hair: "#c9c2bd", style: "side", coat: "#5b7254", shirt: "#d5d9bd", pants: "#414f3f", moustache: true, cap: true, build: 1.02 },
  doctor: { name: "Dr. Kulkarni", color: "#7fe3ff", sex: "f", voice: 1.15, pitch: 1.15, rate: 1.04, skin: "#c28a62", hair: "#2c1c20", style: "bob", coat: "#eef3f2", shirt: "#3f9e96", pants: "#35465a", glasses: "round" },
  app: { name: "APP Contractor", color: "#ff5d6e", sex: "f", voice: 1.05, pitch: 0.75, rate: 1.06, skin: "#cf9a72", hair: "#4a251c", style: "bun", coat: "#221c2c", shirt: "#f4ecdd", pants: "#221c2c", band: true, glasses: "round" },
  judge: { name: "Judge Deshpande", color: "#c9b2ff", sex: "m", voice: 0.65, pitch: 0.55, rate: 0.9, skin: "#b57d57", hair: "#ded8dc", style: "bald", coat: "#17121c", shirt: "#f4ecdd", pants: "#17121c", band: true, glasses: "round", moustache: true, build: 1.05 },
  sethi: { name: "Sethi", color: "#d9c27a", sex: "m", voice: 0.7, pitch: 0.65, rate: 1.08, skin: "#bd8862", hair: "#514852", style: "side", coat: "#7d2b36", shirt: "#f1ddba", pants: "#453c48", moustache: true, build: 1.09 },
  meena: { name: "Meena", color: "#ffb02e", sex: "f", voice: 1.3, pitch: 1.2, rate: 1.04, skin: "#a86842", hair: "#140d10", style: "long", coat: "#c9462f", shirt: "#ffcf6a", pants: "#3a2440", bindi: true, build: 0.95 },
  pai: { name: "Devdas Pai", color: "#b9d6c0", sex: "m", voice: 0.9, pitch: 0.9, rate: 0.98, skin: "#c08a64", hair: "#8d8488", style: "side", coat: "#dfe7ea", shirt: "#dfe7ea", pants: "#4a4f63", glasses: "round", moustache: true, build: 0.96 },
  rupa: { name: "Rupa Pai", color: "#f6b8d0", sex: "f", voice: 1.2, pitch: 1.1, rate: 0.95, skin: "#c99470", hair: "#22151a", style: "bun", coat: "#dcd3c2", shirt: "#8d7b9c", pants: "#dcd3c2", saree: true, build: 0.97 },
  bhola: { name: "Bhola", color: "#ffd9a0", sex: "m", voice: 0.75, pitch: 0.7, rate: 1.0, skin: "#8f5836", hair: "#1d1214", style: "side", coat: "#c98f2e", shirt: "#d9d2bd", pants: "#3d3a36", moustache: true, cap: true, build: 1.1 },
  shetty: { name: "Shetty", color: "#ffd86b", sex: "m", voice: 0.65, pitch: 0.6, rate: 0.95, skin: "#b57a52", hair: "#d8d0d2", style: "bald", coat: "#f1ead8", shirt: "#f1ead8", pants: "#e6ddc8", moustache: true, build: 1.12 },
  gopal: { name: "Gopal", color: "#ffb15c", sex: "m", voice: 0.85, pitch: 0.85, rate: 1.0, skin: "#9b5f3c", hair: "#241719", style: "side", coat: "#e6dcc6", shirt: "#e6dcc6", pants: "#5b4636", moustache: true, apron: true, build: 1.04 },
};

const MOUTHS = {
  flat: "M -14 1 Q 0 3 14 -1",
  smile: "M -16 -3 Q 0 12 17 -6",
  frown: "M -14 6 Q 0 -6 14 5",
  smirk: "M -12 2 Q 4 7 18 -7",
  open: "M -13 -2 Q 0 -5 13 -3 Q 8 14 0 14 Q -8 14 -13 -2 Z",
  o: "M 0 -7 C 10 -7 10 11 0 11 C -10 11 -10 -7 0 -7 Z",
  shout: "M -18 -6 Q 0 -11 18 -7 Q 12 24 0 24 Q -13 24 -18 -6 Z",
  grit: "M -16 -3 L 16 -4 L 14 7 L -14 8 Z",
};
const MOODS = {
  neutral: { brow: [0, 0], y: 0, mouth: "flat", eyes: 1 },
  happy: { brow: [-4, 4], y: -3, mouth: "smile", eyes: 1 },
  smug: { brow: [8, 14], y: -2, mouth: "smirk", eyes: 0.7 },
  worried: { brow: [-16, 16], y: -3, mouth: "frown", eyes: 1 },
  panic: { brow: [-20, 20], y: -8, mouth: "o", eyes: 1.25, sweat: true },
  angry: { brow: [18, -18], y: 4, mouth: "grit", eyes: 0.9 },
  serious: { brow: [8, -8], y: 2, mouth: "flat", eyes: 0.85 },
  sad: { brow: [-14, 14], y: 0, mouth: "frown", eyes: 0.8 },
  shock: { brow: [0, 0], y: -11, mouth: "shout", eyes: 1.3 },
  cry: { brow: [-18, 18], y: -3, mouth: "frown", eyes: 0.2, tears: true },
};
const POSES = {
  rest: { L: 0, R: 0 },
  point: { L: 0, R: -92 },
  pointLeft: { L: 92, R: 0 },
  raise: { L: 0, R: -146 },
  open: { L: 38, R: -40 },
  plead: { L: -22, R: 22 },
  think: { L: 0, R: 30 },
  shrug: { L: 58, R: -58 },
  crossed: { L: 0, R: 0, crossed: true },
};

const shade = (d, o = 0.22) => `<path d="${d}" fill="#2a0d18" opacity="${o}"/>`;
const curls = (list, fill) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join("");

function hair(c) {
  const f = `fill="${c.hair}"`;
  const shine = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="5" stroke-linecap="round"/>`;
  switch (c.style) {
    case "curly": return {
      back: curls([[-38, -34, 26], [-44, -8, 17], [-36, 8, 12]], c.hair),
      front: curls([[-34, -52, 27], [-8, -70, 30], [22, -72, 29], [44, -56, 23], [-44, -34, 21], [8, -52, 24], [36, -46, 12], [56, -44, 11], [-18, -44, 17], [2, -90, 15], [30, -90, 13], [-30, -76, 17]], c.hair)
        + shine("M-30 -76 q14 -16 30 -10 M8 -88 q16 -6 26 6 M-48 -46 q2 -12 14 -16 M24 -62 q14 -2 20 10")
        + `<path d="M-20 -58 q10 -14 22 -4 M10 -44 q8 -12 20 -6 M-46 -20 q10 2 8 14 M38 -66 q12 4 10 18" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="4" stroke-linecap="round"/>`,
    };
    case "spiky": return { back: "", front: `<path ${f} d="M-46 -6 L-58 -46 L-38 -50 L-44 -84 L-16 -68 L-4 -102 L14 -76 L40 -96 L42 -68 L68 -72 L52 -48 L66 -30 L48 -36 C28 -58 -6 -54 -26 -40 C-36 -30 -38 -16 -46 -6Z"/>` };
    case "bun": return { back: `<circle ${f} cx="-50" cy="-52" r="26"/><path ${f} d="M-52 24 C-68 -88 60 -100 56 -26 L-20 30Z"/>`, front: `<path ${f} d="M-48 0 C-56 -76 46 -94 55 -28 C32 -52 10 -54 -4 -66 C-12 -40 -38 -30 -48 0Z"/>` + shine("M-20 -62 q20 -16 44 -4") };
    case "long": return { back: `<path ${f} d="M-44 -36 C-78 20 -52 90 -76 150 C-40 172 10 164 30 146 C0 90 30 30 26 -40Z"/>`, front: `<path ${f} d="M-48 8 C-66 -82 52 -102 57 -18 C36 -40 20 -48 8 -66 C-8 -40 -40 -34 -48 8Z"/>` + shine("M-26 -60 q22 -20 48 -4") };
    case "bob": return { back: `<path ${f} d="M-46 -40 C-74 0 -62 50 -56 66 L-4 60 L-10 -40Z"/>`, front: `<path ${f} d="M-50 -2 C-64 -88 56 -100 57 -20 C40 -44 0 -30 -12 -58 C-18 -36 -40 -26 -50 -2Z"/>` + shine("M-24 -62 q22 -18 46 -2") };
    case "side": return { back: "", front: `<path ${f} d="M-46 6 C-64 -76 -14 -92 14 -80 C48 -86 64 -52 54 -22 C44 -52 34 -56 18 -56 C-8 -44 -30 -52 -34 -38 C-44 -24 -40 -8 -46 6Z"/>` };
    default: return { back: "", front: `<path ${f} d="M-46 10 C-60 -6 -58 -36 -40 -44 C-36 -28 -40 -10 -36 2Z"/><path ${f} d="M46 -46 C58 -40 58 -24 52 -14 C50 -28 46 -36 42 -40Z"/>` };
  }
}

const stroke = (d, color, w) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

function arm(c, side) {
  const s = side === "L" ? -1 : 1;
  const el = [66 * s, -268], ha = [60 * s, -196];
  const upper = `M${46 * s} -342 Q ${62 * s} -318 ${el[0]} ${el[1]}`;
  const lower = `M${el[0]} ${el[1]} Q ${68 * s} -232 ${ha[0]} ${ha[1]}`;
  const forearm = c.rolled
    ? stroke(lower, c.skin, 19) + stroke(`M${el[0]} ${el[1] - 4} L${el[0] + s} ${el[1] + 8}`, c.coat, 30)
    : stroke(lower, c.coat, 23) + stroke(`M${ha[0] + s} ${ha[1] - 9} L${ha[0]} ${ha[1] - 2}`, c.shirt, 21);
  return `<g class="arm arm${side}">${stroke(upper, c.coat, 29)}${forearm}
    <path d="M${ha[0] - 9} ${ha[1] - 2} q-4 20 3 30 q7 8 14 0 q7 -10 2 -30z" fill="${c.skin}"/>
    <path d="M${ha[0] - 8 * s} ${ha[1] + 4} q${-8 * s} 8 ${-3 * s} 18" stroke="${c.skin}" stroke-width="7" stroke-linecap="round" fill="none"/>
    ${side === "L" ? stroke(upper, "rgba(25,6,20,.28)", 14) : ""}</g>`;
}

function crossed(c) {
  const fore = c.rolled ? c.skin : c.coat;
  return `<g class="crossed" style="display:none">
    ${stroke("M-46 -342 Q -70 -308 -62 -270", c.coat, 30)}${stroke("M46 -342 Q 74 -308 64 -270", c.coat, 30)}
    ${stroke("M-60 -268 Q -14 -262 34 -292", fore, 20)}${stroke("M62 -268 Q 14 -250 -36 -282", fore, 22)}
    ${stroke("M-62 -270 L -46 -267", c.coat, 31)}${stroke("M64 -270 L 48 -263", c.coat, 31)}
    ${stroke("M-60 -256 Q 0 -240 62 -256", "rgba(20,4,16,.3)", 6)}
    <path d="M28 -300 q16 -6 24 2 q-6 12 -20 12z" fill="${c.skin}"/>
  </g>`;
}

function body(c) {
  const torso = "M-44 -354 C-66 -344 -54 -292 -40 -262 L-38 -206 L40 -206 L42 -262 C56 -292 68 -344 46 -354 C24 -366 -22 -366 -44 -354Z";
  let out = `<path fill="${c.coat}" d="${torso}"/>${shade("M-44 -354 C-66 -344 -54 -292 -40 -262 L-38 -206 L-8 -206 C-24 -260 -36 -310 -20 -362Z", 0.3)}`;
  if (c.saree) out += `<path fill="${c.shirt}" d="M-52 -346 C-20 -306 22 -250 44 -222 L40 -204 L4 -204 C-14 -262 -44 -300 -60 -318Z"/>`;
  else {
    out += `<path fill="${c.skin}" d="M-14 -362 L4 -310 L24 -362Z"/>${shade("M-14 -362 L4 -338 L24 -362Z", 0.2)}`;
    if (c.shirt !== c.coat) out += `<path fill="${c.shirt}" d="M-14 -362 L4 -298 L24 -362 L16 -364 L4 -336 L-6 -364Z"/>`;
    out += `<path fill="${c.coat}" d="M-18 -366 L4 -306 L-28 -346Z M28 -366 L4 -306 L36 -344Z"/><path d="M-18 -366 L4 -306 L28 -366 M4 -306 L4 -208" stroke="#000" stroke-opacity=".45" stroke-width="3" fill="none"/>`;
    out += [-290, -266, -242].map((y) => `<circle cx="10" cy="${y}" r="2.6" fill="#8b8496"/>`).join("");
  }
  if (c.band) out += `<path fill="#fbf7ee" d="M-4 -360 L-16 -306 L-1 -304 L4 -342 L9 -304 L24 -306 L12 -360Z"/>`;
  if (c.hood) out += `<path fill="${c.coat}" d="M-42 -354 Q4 -312 48 -354 Q30 -378 4 -372 Q-22 -378 -42 -354Z"/><path d="M-8 -336 v48 M18 -336 v48" stroke="#fff" stroke-width="3" fill="none"/><path fill="#ffe6a3" d="M8 -292 L-10 -262 L2 -262 L-4 -236 L22 -272 L9 -272 L18 -292Z"/>`;
  if (c.apron) out += `<path fill="#a9402f" d="M-34 -300 H38 L48 -170 H-46Z"/>`;
  if (c.scarf) out += `<path fill="#a99fc9" d="M-36 -368 Q4 -330 44 -368 L50 -344 Q4 -296 -44 -344Z"/>`;
  return out;
}

function legs(c) {
  const shoes = `<path fill="#140c12" d="M-44 -16 C-48 -2 -40 2 -26 2 L-2 2 C-4 -8 -14 -16 -22 -18Z M18 -18 C24 -16 42 -10 56 -6 C64 -3 62 2 52 2 L20 2Z"/>`;
  if (c.saree) return shoes + `<path fill="${c.pants}" d="M-40 -214 C-52 -140 -58 -70 -64 -8 Q0 8 66 -8 C56 -80 50 -150 42 -214Z"/>${shade("M-40 -214 C-52 -140 -58 -70 -64 -8 L-20 -2 C-30 -80 -18 -150 -6 -214Z", 0.2)}<path stroke="#000" stroke-opacity=".18" stroke-width="4" fill="none" d="M8 -200 L14 -6 M28 -190 L44 -10"/><path fill="${c.shirt}" opacity=".9" d="M-64 -20 Q0 -4 66 -20 L66 -8 Q0 8 -64 -8Z"/>`;
  return shoes + `<path fill="${c.pants}" d="M-40 -214 L-42 -120 L-38 -12 L-14 -12 L0 -110 L8 -150 L20 -90 L24 -12 L46 -12 L42 -120 L40 -214Z"/>${shade("M-40 -214 L-42 -120 L-38 -12 L-26 -12 L-22 -120 L-14 -214Z", 0.35)}<path d="M-2 -206 L2 -150 M-26 -110 L-22 -20" stroke="#fff" stroke-opacity=".08" stroke-width="3" fill="none"/>`;
}

function face(c) {
  const h = hair(c);
  const eye = (x, rx) => `<g class="eye" data-x="${x}"><path d="M${x - rx} -11 Q${x} -24 ${x + rx} -13 Q${x} -1 ${x - rx} -11Z" fill="#fff6ea"/><g class="pupil"><circle cx="${x + 2}" cy="-12" r="5.6" fill="#2a1410"/><circle cx="${x + 4}" cy="-14" r="1.8" fill="#fff"/></g><path d="M${x - rx - 1} -12 Q${x} -26 ${x + rx + 1} -14" fill="none" stroke="${LINE}" stroke-width="3.6" stroke-linecap="round"/></g><path class="lid" d="M${x - rx} -11 Q${x} -4 ${x + rx} -13" fill="none" stroke="${LINE}" stroke-width="3.6" stroke-linecap="round" opacity="0"/>`;
  const brow = (x, w, cls) => `<g class="${cls}"><path d="M${x - w} -29 Q${x} -38 ${x + w} -31" fill="none" stroke="${c.style === "bald" ? "#cfc8cd" : c.hair}" stroke-width="7" stroke-linecap="round"/></g>`;
  return `<g class="head" transform="translate(0 -424)"><g class="tilt">
    ${h.back}
    <path fill="${c.skin}" d="M-42 -28 C-42 -76 50 -80 52 -30 L51 4 C50 26 44 40 34 52 L18 65 C8 68 -4 62 -18 50 C-34 38 -42 16 -42 -28Z"/>
    ${shade("M-42 -28 C-42 -50 -30 -62 -18 -66 C-30 -30 -22 20 8 66 C0 64 -8 58 -18 50 C-34 38 -42 16 -42 -28Z", 0.18)}
    <ellipse cx="-34" cy="0" rx="12" ry="17" fill="${c.skin}"/><path d="M-37 -8 q10 4 3 16" fill="none" stroke="#2a0d18" stroke-opacity=".35" stroke-width="3"/>
    <ellipse cx="2" cy="14" rx="14" ry="8" fill="#e0503c" opacity=".22"/><ellipse cx="42" cy="12" rx="8" ry="7" fill="#e0503c" opacity=".2"/>
    ${c.stubble ? `<path fill="#1d0d0d" opacity=".34" d="M2 50 C12 46 32 46 40 40 C36 56 24 68 14 66 C8 64 4 58 2 50Z M6 30 Q20 24 36 29 Q22 31 6 34Z"/>` : ""}
    ${eye(2, 11)}${eye(33, 8.5)}
    ${brow(1, 14, "browL")}${brow(34, 10, "browR")}
    <path d="M17 -16 L40 16 Q44 23 34 24 L22 23" fill="${c.skin}" stroke="#2a0d18" stroke-opacity=".3" stroke-width="3" stroke-linejoin="round"/>
    <path d="M22 23 L34 24 Q40 23 40 18 L30 19Z" fill="#c0452f" opacity=".35"/>
    <g transform="translate(19 40) scale(.82)"><path class="mouth" d="${MOUTHS.flat}" fill="#6a1f2a" stroke="${LINE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>
    ${c.moustache ? `<path fill="${c.cap || c.style === "bald" ? "#d6cfd0" : c.hair}" d="M20 27 C28 22 44 25 50 38 C40 33 30 36 22 33 C14 38 2 37 -6 40 C0 28 12 23 20 27Z"/>` : ""}
    ${h.front}
    ${c.cap ? `<path fill="${c.coat}" d="M-50 -44 C-54 -96 50 -108 58 -50 Q6 -66 -50 -44Z"/><path fill="#26332a" d="M-52 -46 Q4 -68 62 -50 L72 -40 Q10 -50 -52 -36Z"/><circle cx="14" cy="-74" r="7" fill="#e8b14a"/>` : ""}
    ${c.bindi ? `<circle cx="20" cy="-40" r="4.6" fill="#d9263b"/>` : ""}
    ${c.glasses === "thin" ? `<g fill="none" stroke="#0d0a0e" stroke-width="3.6" stroke-linejoin="round"><path d="M-14 -24 H15 Q17 -2 2 -2 Q-13 -1 -14 -24Z M23 -25 H45 Q46 -4 34 -4 Q23 -3 23 -25Z M15 -21 Q19 -24 23 -21 M-14 -20 L-32 -10"/></g><path d="M-9 -20 L-2 -7 M27 -21 L32 -9" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>` : ""}
    ${c.glasses === "round" ? `<g fill="#bfe6ff" fill-opacity=".14" stroke="${LINE}" stroke-width="3.6"><circle cx="1" cy="-13" r="15"/><circle cx="34" cy="-13" r="12"/><path d="M16 -15 H22 M-14 -15 L-32 -8" fill="none"/></g>` : ""}
    <path class="sweat" d="M54 -52 C64 -38 66 -28 58 -25 C50 -23 48 -34 54 -52Z" fill="#8fdcff" opacity="0"/>
    <g class="tears" opacity="0" fill="#8fdcff"><path d="M-2 -2 q-7 22 1 28 q9 -6 -1 -28Z"/><path d="M36 -4 q-6 20 1 25 q7 -5 -1 -25Z"/></g>
  </g></g>`;
}

const NS = "http://www.w3.org/2000/svg";

export class Actor {
  constructor(key, { outfit } = {}) {
    this.key = key;
    this.c = { ...CAST[key], ...(outfit === "casual" ? CAST[key].casual : null) };
    this.name = this.c.name;
    this.el = document.createElementNS(NS, "g");
    this.el.setAttribute("class", `actor actor--${key}`);
    this.el.innerHTML = `<ellipse cx="6" cy="3" rx="86" ry="15" fill="#1a0710" opacity=".38"/>
      <g class="lit"><g class="flip"><g class="breath">${legs(this.c)}<g class="upper">
      <path fill="${this.c.skin}" d="M-12 -390 L-14 -350 Q4 -340 22 -350 L20 -390Z"/>${shade("M-12 -390 L20 -390 L21 -374 Q4 -362 -13 -374Z", 0.3)}
      ${body(this.c)}${arm(this.c, "L")}${arm(this.c, "R")}${crossed(this.c)}${face(this.c)}</g></g></g></g>`;
    this.q = (s) => this.el.querySelector(s);
    this.mood_ = "neutral";
    this.alive = false;
  }

  place(x, y, scale = 1, flip = false) {
    const s = scale * (this.c.build || 1);
    this.el.setAttribute("transform", `translate(${x} ${y}) scale(${s})`);
    this.q(".flip").setAttribute("transform", flip ? "scale(-1 1)" : "");
    this.flipped = flip;
    this.pos = { x, y, s };
    return this;
  }

  // Camera shot framed on this actor.
  shot(z = 1.9, dx = 0, dy = 0) {
    return { x: this.pos.x + dx, y: this.pos.y - 372 * this.pos.s + dy, z };
  }

  wake() {
    if (this.alive) return this;
    this.alive = true;
    gsap.to(this.q(".upper"), { y: -4, duration: 1.6 + Math.random() * 0.5, yoyo: true, repeat: -1, ease: "sine.inOut" });
    const blink = () => {
      if (!this.el.isConnected) { this.alive = false; return; }
      if ((MOODS[this.mood_].eyes ?? 1) >= 0.5) {
        this.eyes(false);
        gsap.delayedCall(0.12, () => this.eyes(true));
      }
      gsap.delayedCall(2 + Math.random() * 3.5, blink);
    };
    gsap.delayedCall(1 + Math.random() * 2, blink);
    return this;
  }

  eyes(open) {
    this.el.querySelectorAll(".eye").forEach((e) => e.setAttribute("opacity", open ? 1 : 0));
    this.el.querySelectorAll(".lid").forEach((e) => e.setAttribute("opacity", open ? 0 : 1));
  }

  mood(name) {
    const m = MOODS[name] || MOODS.neutral;
    this.mood_ = MOODS[name] ? name : "neutral";
    gsap.to(this.q(".browL"), { rotation: m.brow[0], y: m.y, svgOrigin: "1 -32", duration: 0.25, ease: "back.out(2)" });
    gsap.to(this.q(".browR"), { rotation: m.brow[1], y: m.y, svgOrigin: "34 -33", duration: 0.25, ease: "back.out(2)" });
    this.el.querySelectorAll(".eye").forEach((e) => gsap.to(e, { scale: Math.max(0.5, m.eyes), svgOrigin: `${e.dataset.x} -12`, duration: 0.2 }));
    this.eyes(m.eyes >= 0.5);
    this.q(".mouth").setAttribute("d", MOUTHS[m.mouth]);
    this.q(".sweat").setAttribute("opacity", m.sweat ? 1 : 0);
    this.q(".tears").setAttribute("opacity", m.tears ? 1 : 0);
    return this;
  }

  look(x = 0, y = 0) {
    this.el.querySelectorAll(".pupil").forEach((p) => gsap.to(p, { x: x * 3, y: y * 3, duration: 0.2 }));
    return this;
  }

  pose(name, dur = 0.45) {
    const p = POSES[name] || POSES.rest;
    const cross = !!p.crossed;
    this.q(".crossed").style.display = cross ? "" : "none";
    this.q(".armL").style.display = this.q(".armR").style.display = cross ? "none" : "";
    gsap.to(this.q(".armL"), { rotation: p.L, svgOrigin: "-46 -342", duration: dur, ease: "back.out(1.7)" });
    gsap.to(this.q(".armR"), { rotation: p.R, svgOrigin: "46 -342", duration: dur, ease: "back.out(1.7)" });
    return this;
  }

  talk(seconds, { blips = true } = {}) {
    this.stopTalk();
    const mouth = this.q(".mouth");
    const shapes = ["open", "flat", "o", "open", "smile"];
    let left = Math.ceil(seconds / 0.11), i = 0;
    this.talking = setInterval(() => {
      if (left-- <= 0) return this.stopTalk();
      mouth.setAttribute("d", MOUTHS[shapes[(i++ + Math.floor(Math.random() * 2)) % shapes.length]]);
      if (blips && i % 2) sfx.blip(this.c.voice);
    }, 110);
    gsap.fromTo(this.q(".tilt"), { rotation: 0 }, { rotation: 3, svgOrigin: "0 50", duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" });
    return this;
  }

  stopTalk() {
    clearInterval(this.talking);
    this.talking = null;
    this.q(".mouth").setAttribute("d", MOUTHS[MOODS[this.mood_].mouth]);
  }

  nod(d = 8) {
    gsap.fromTo(this.q(".tilt"), { y: 0 }, { y: d, duration: 0.16, yoyo: true, repeat: 1 });
  }

  jolt() {
    gsap.fromTo(this.q(".breath"), { scaleY: 0.92, scaleX: 1.07, svgOrigin: "0 0" }, { scaleY: 1, scaleX: 1, duration: 0.7, ease: "elastic.out(1.2,0.35)" });
    return this;
  }
}

// A tight strip of someone's eyes, for the standoff cut-in.
export function eyesStrip(key, mood, flip = false) {
  const a = new Actor(key);
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", flip ? "-188 -466 340 58" : "-152 -466 340 58"); // wide and centred on the eyes
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  svg.appendChild(a.el);
  a.place(0, 0, 1 / (a.c.build || 1), flip).mood(mood);
  return svg;
}

// Head and shoulders, for photographs pinned on boards.
export function portrait(key, mood = "neutral") {
  const a = new Actor(key, { outfit: "casual" });
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "-84 -545 176 225");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  a.el.querySelector(".lit").removeAttribute("class");
  svg.appendChild(a.el);
  a.place(0, 0, 1 / (a.c.build || 1)).mood(mood);
  return svg;
}
