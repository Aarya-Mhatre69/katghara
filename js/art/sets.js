// Painted SVG sets, 1600x900, in parallax layers. Warm light, soft edges, no black outlines.
const EDGE = `stroke="#2a0f14" stroke-opacity=".22" stroke-width="3" stroke-linejoin="round"`;
// Every block gets a lit top edge and a shaded foot, which reads as painted volume.
const rect = (x, y, w, h, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" ${EDGE} ${extra}/>`
  + (w > 40 && h > 24 && fill !== "none" ? `<rect x="${x + 3}" y="${y + 2}" width="${w - 6}" height="5" fill="#fff3d0" opacity=".2"/><rect x="${x + 2}" y="${y + h - 9}" width="${w - 4}" height="8" fill="#1c0612" opacity=".16"/>` : "");
const layer = (depth, inner, cls = "") => `<g data-depth="${depth}" class="${cls}">${inner}</g>`;
const bg = (depth, inner) => layer(depth, inner, "bg");
const text = (x, y, t, size, fill, extra = "") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Anton,sans-serif" font-size="${size}" fill="${fill}" ${extra}>${t}</text>`;
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const vert = (id, ...stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
const glow = (id, color, o = 0.8) => `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="${o}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
const orb = (x, y, rx, ry, id, extra = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})" ${extra}/>`;

// Brush mottling, so large flat walls do not read as vector fills.
function mottle(s, n, x, y, w, h, color, o = 0.07) {
  seed = s;
  let out = "";
  for (let i = 0; i < n; i++) {
    const cx = x + rnd() * w, cy = y + rnd() * h;
    out += `<ellipse cx="${cx}" cy="${cy}" rx="${20 + rnd() * 90}" ry="${6 + rnd() * 22}" fill="${color}" opacity="${o * (0.4 + rnd())}" transform="rotate(${rnd() * 24 - 12} ${cx} ${cy})"/>`;
  }
  return out;
}

function skyline(s, h, color, lit, base = 700) {
  seed = s;
  let out = "";
  for (let x = -400; x < 2000; ) {
    const w = 80 + rnd() * 120, top = base - 60 - h * (0.45 + rnd() * 0.55);
    out += `<rect x="${x}" y="${top}" width="${w}" height="${base - top}" fill="${color}"/><rect x="${x + w - 12}" y="${top}" width="12" height="${base - top}" fill="#000" opacity=".12"/>`;
    for (let wy = top + 20; wy < base - 90; wy += 34)
      for (let wx = x + 12; wx < x + w - 20; wx += 28)
        if (rnd() > 0.78) out += `<rect x="${wx}" y="${wy}" width="10" height="16" fill="${lit}" opacity="${0.35 + rnd() * 0.55}"/>`;
    x += w + 5;
  }
  return out;
}

function leaves(s, x, y, rx, ry, n, colors) {
  seed = s;
  let out = "";
  for (let i = 0; i < n; i++) {
    const a = rnd() * 6.28, r = Math.sqrt(rnd());
    const lx = x + Math.cos(a) * rx * r, ly = y + Math.sin(a) * ry * r;
    out += `<path d="M${lx} ${ly} q14 -16 34 -6 q-12 18 -34 6z" fill="${colors[Math.floor(rnd() * colors.length)]}" transform="rotate(${rnd() * 360} ${lx} ${ly})"/>`;
  }
  return out;
}

const books = (x, y, n) => {
  seed = x + y;
  const cols = ["#a8392f", "#2f7a74", "#d9973a", "#5a3f6e", "#7d8a48", "#c25a32"];
  let out = "", cx = x;
  for (let i = 0; i < n; i++) {
    const w = 18 + rnd() * 14, h = 66 + rnd() * 28, f = cols[Math.floor(rnd() * cols.length)];
    out += `<rect x="${cx}" y="${y - h}" width="${w}" height="${h}" rx="2" fill="${f}"/><rect x="${cx + 3}" y="${y - h + 12}" width="${w - 6}" height="4" fill="#ffe9b0" opacity=".6"/>`;
    cx += w + 2;
  }
  return out;
};

// Terracotta tile awning, straight from a chai-stall roof.
const tiles = (x, y, w, rows) => {
  let out = "";
  for (let r = 0; r < rows; r++)
    for (let i = 0; i < w / 46; i++) out += `<path d="M${x + i * 46 + (r % 2) * 23} ${y + r * 34} h44 v30 q-22 18 -44 0z" fill="${r % 2 ? "#a52f22" : "#bd3b28"}"/><path d="M${x + i * 46 + (r % 2) * 23 + 9} ${y + r * 34} v30" stroke="#ff8a5c" stroke-opacity=".5" stroke-width="6"/>`;
  return out;
};

const fan = (x) => `<g class="fan"><path d="M${x} -60 V34" stroke="#3a221c" stroke-width="10"/><g class="blades" data-x="${x}"><ellipse cx="${x}" cy="46" rx="190" ry="14" fill="#4a2c22" opacity=".92"/></g><circle cx="${x}" cy="44" r="20" fill="#a9763f"/></g>`;

const tableFront = (x, y, w, top, leg) => `${rect(x + 30, y + 30, 26, 150, leg)}${rect(x + w - 56, y + 30, 26, 150, leg)}${rect(x, y, w, 36, top)}`;

export const SETS = {
  // Title: a tall black-framed window, city haze, a cream wall and a wooden bench.
  window: () => `
    <defs>${vert("wsky", [0, "#cfdde0"], [0.65, "#f4dcb4"], [1, "#e9b584"])}${vert("wwall", [0, "#c8a878"], [0.45, "#e8d3a8"], [1, "#b99870"])}${glow("wsun", "#fff2c8", 0.9)}</defs>
    <rect x="-900" y="-700" width="3400" height="2300" fill="url(#wwall)"/>
    ${bg(0.3, `<rect x="-100" y="-100" width="860" height="860" fill="url(#wsky)"/>${orb(150, 170, 300, 260, "wsun")}
      <g opacity=".55">${skyline(91, 300, "#9fa9ad", "#fff6d8", 640)}</g>
      ${rect(255, 250, 74, 420, "#d9c9ab")}${rect(340, 320, 56, 350, "#c9b597")}${rect(120, 420, 90, 260, "#cdae88")}
      ${[270, 300].map((x) => Array.from({ length: 16 }, (_, i) => `<rect x="${x}" y="${266 + i * 24}" width="12" height="12" fill="#7c8d96" opacity=".6"/>`).join("")).join("")}
      ${leaves(5, 260, 690, 420, 70, 150, ["#8d9a6a", "#a8ab73", "#77885f"])}`)}
    <path d="M760 -700 H2500 V1600 H-900 V690 H760Z" fill="url(#wwall)"/>
    ${mottle(3, 90, 800, 0, 760, 880, "#8a5a36")}
    <rect x="740" y="-100" width="52" height="820" fill="#2f4a46"/>
    <g fill="#151013">${[-10, 210, 470, 725].map((x) => `<rect x="${x}" y="-100" width="30" height="800"/>`).join("")}
      <rect x="-60" y="660" width="830" height="34"/><path d="M-60 40 H760 L760 66 L-60 30Z"/>
      <path d="M60 180 h150 v22 h-128 v440 h-22z M290 250 h150 v22 h-128 v380 h-22z" opacity=".9"/></g>
    <rect x="-900" y="694" width="1700" height="26" fill="#7d8a80"/>
    <rect x="-900" y="720" width="1700" height="880" fill="#a68a68"/>${mottle(9, 60, -100, 730, 860, 170, "#5c3d28", 0.14)}
    <rect x="-900" y="850" width="3400" height="750" fill="#5a3f30" opacity=".55"/>
    ${rect(1000, 690, 700, 22, "#7a3f26")}${[1020, 1340].map((x) => `<rect x="${x}" y="712" width="12" height="190" fill="#1d1518"/>`).join("")}
    ${rect(1060, 772, 480, 34, "#b86a42")}${[1085, 1180, 1500].map((x) => `<rect x="${x}" y="806" width="14" height="120" fill="#1d1518"/>`).join("")}
    <path d="M60 -80 L560 -80 L1500 900 L760 900Z" fill="#fff0c4" opacity=".14"/>`,

  // Title poster: a spotlight, the name, one thread. Jolly stands in front of all of it.
  poster: () => `
    <defs>${glow("spot", "#f0913f", 0.85)}${vert("ink", [0, "#1a0a10"], [1, "#2b0d16"])}</defs>
    <rect x="-900" y="-700" width="3400" height="2600" fill="url(#ink)"/>
    ${orb(800, 470, 720, 620, "spot")}
    <circle cx="800" cy="470" r="330" fill="#d9572f" opacity=".55"/>
    ${text(800, 440, "KATGHARA", 300, "#f8e7c4", 'class="poster-name" textLength="1180" lengthAdjust="spacingAndGlyphs" style="font-family:Rozha One,serif"')}
    <path class="poster-thread" d="M-500 640 C 100 520 420 760 800 620 S 1480 300 2100 380" fill="none" stroke="#e8263f" stroke-width="4"/>`,

  creek: () => `
    <defs>${vert("cksky", [0, "#120c2e"], [0.6, "#3a2260"], [1, "#e0703a"])}${vert("ckwater", [0, "#24365e"], [1, "#070a18"])}${glow("diya", "#ffb347", 0.8)}</defs>
    <rect x="-900" y="-700" width="3400" height="2300" fill="url(#cksky)"/>
    <circle cx="1220" cy="150" r="52" fill="#f6efd8"/>
    ${bg(0.4, skyline(53, 260, "#1a1438", "#ffd27a"))}
    <rect x="-900" y="520" width="3400" height="300" fill="url(#ckwater)"/>
    ${Array.from({ length: 26 }, (_, i) => `<ellipse cx="${-100 + i * 72}" cy="${560 + (i * 47) % 130}" rx="34" ry="5" fill="#ff9a4a" opacity=".45"/>`).join("")}
    ${[180, 640, 1180, 1500].map((x, i) => `${orb(x, 590 + (i % 2) * 60, 90, 70, "diya")}<circle cx="${x}" cy="${590 + (i % 2) * 60}" r="7" fill="#ffe3a3"/>`).join("")}
    <path d="M-900 760 H2500 V1600 H-900Z" fill="#5a3426"/>
    <path d="M-900 760 H2500 M-900 800 H2500 M-900 860 H2500" stroke="#c98a5a" stroke-width="6" opacity=".6"/>
    ${[-20, 1540].map((x) => `<rect x="${x}" y="300" width="14" height="470" fill="#2a1526"/>`).join("")}
    <path d="M-20 310 Q 780 440 1547 310" fill="none" stroke="#2a1526" stroke-width="4"/>
    ${Array.from({ length: 15 }, (_, i) => `<circle cx="${60 + i * 104}" cy="${338 + Math.sin((i / 14) * Math.PI) * 58}" r="9" fill="${i % 2 ? "#ffd23f" : "#ff5d6e"}"/>`).join("")}`,

  site: () => `
    <defs>${vert("stsky", [0, "#f2a35c"], [1, "#f7d9a0"])}</defs>
    <rect x="-900" y="-700" width="3400" height="2300" fill="url(#stsky)"/>
    ${bg(0.35, skyline(61, 240, "#b0684a", "#fff2c0"))}
    ${rect(820, 80, 640, 640, "#8d8478")}
    ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => rect(850 + c * 152, 120 + r * 150, 112, 110, "#4a3f3a")).join("")).join("")}
    <g stroke="#5a2a1c" stroke-width="8">${[800, 960, 1120, 1280, 1440].map((x) => `<path d="M${x} 60 V720"/>`).join("")}${[150, 300, 450, 600].map((y) => `<path d="M790 ${y} H1470"/>`).join("")}</g>
    ${text(380, 190, "SHETTY SKYLINE", 62, "#5a2a1c")}${text(380, 240, "Possession by Diwali", 30, "#8a4a2a")}
    <path d="M-900 720 H2500 V1600 H-900Z" fill="#9c7458"/>
    <path d="M180 720 l70 -46 h120 l40 46z M430 720 l40 -26 h90 l20 26z" fill="#77716a"/>`,

  lane: () => `
    <defs>${vert("nsky", [0, "#0a1630"], [0.55, "#1c4a63"], [1, "#d0704a"])}${glow("lamp", "#ffcf7a", 0.75)}${glow("neon", "#5dffc0", 0.4)}${glow("moon", "#dff0ff", 0.55)}${vert("wet", [0, "#1d2740"], [1, "#0c0d1c"])}</defs>
    <rect x="-900" y="-700" width="3400" height="2300" fill="url(#nsky)"/>
    ${bg(0.55, `${orb(1180, 130, 190, 190, "moon")}<circle cx="1180" cy="130" r="44" fill="#f6efd8"/>${skyline(11, 420, "#132844", "#ffd27a")}`)}
    ${bg(0.3, skyline(29, 280, "#2a2f4f", "#ffb066"))}
    ${layer(0.06, `
      ${rect(20, 90, 520, 610, "#5b3550")}${mottle(21, 40, 80, 130, 400, 520, "#ff9a6a")}
      ${tiles(-10, 500, 560, 2)}
      ${text(280, 150, "SETHI HEIGHTS", 46, "#ffe3a3")}
      ${[0, 1, 2].map((r) => [0, 1, 2].map((c) => rect(70 + c * 150, 190 + r * 105, 100, 76, r === 0 && c === 2 ? "#ffcf6a" : "#1c1836") + `<path d="M${120 + c * 150} ${190 + r * 105} v76" stroke="#3a2238" stroke-width="5"/>`).join("")).join("")}
      ${orb(420, 228, 150, 110, "lamp")}
      ${rect(230, 600, 120, 100, "#2a1526")}
      ${rect(1100, 300, 460, 400, "#2d5763")}${mottle(33, 30, 1160, 330, 340, 320, "#8fd6c0")}
      ${rect(1130, 330, 400, 70, "#14855c")}${orb(1330, 365, 320, 120, "neon")}
      ${text(1330, 380, "✚ NEW LIFE CHEMIST", 36, "#eafff4")}
      ${rect(1150, 430, 360, 270, "#14283a")}${orb(1330, 560, 220, 150, "lamp", 'opacity=".5"')}
      ${[1175, 1240, 1305, 1370, 1435].map((x) => books(x, 600, 2)).join("")}
      ${rect(1262, 420, 46, 28, "#e4e2da")}<circle cx="1285" cy="434" r="9" fill="#101a2c"/><circle class="blink" cx="1300" cy="428" r="4" fill="#ff3b4e"/>
    `)}
    <rect x="-900" y="700" width="3400" height="900" fill="url(#wet)"/>
    <rect x="-900" y="700" width="3400" height="10" fill="#c97a52" opacity=".55"/>
    <g opacity=".5"><ellipse cx="420" cy="800" rx="34" ry="120" fill="url(#lamp)"/><ellipse cx="885" cy="790" rx="40" ry="140" fill="url(#lamp)"/><ellipse cx="1330" cy="800" rx="90" ry="130" fill="url(#neon)"/></g>
    <g stroke="#7fc4d8" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"><path d="M120 780 H360 M520 850 H640 M900 800 H1180 M1260 870 H1500"/></g>
    <ellipse cx="760" cy="790" rx="190" ry="24" fill="#3f6f8a" opacity=".45"/>
    ${rect(930, 190, 14, 520, "#1b1a2e")}${rect(872, 182, 90, 22, "#1b1a2e")}${orb(905, 215, 130, 90, "lamp", 'opacity=".35"')}
    <path d="M-60 -40 Q300 60 640 -20 M400 -40 Q900 120 1640 30" stroke="#0a0a16" stroke-width="3" fill="none"/>`,

  office: () => `
    <defs>${vert("owall", [0, "#1f5254"], [1, "#2f7a72"])}${vert("osky", [0, "#ffd9a0"], [1, "#f08a52"])}</defs>
    <rect x="-900" y="-700" width="3400" height="2300" fill="url(#owall)"/>
    ${mottle(4, 110, -100, 0, 1800, 690, "#9fe0c4")}
    ${bg(0.4, `<rect x="1060" y="130" width="460" height="370" fill="url(#osky)"/>${skyline(41, 210, "#b05a50", "#fff2c0", 520)}${leaves(8, 1440, 210, 150, 110, 80, ["#2f5f46", "#47784c", "#6b8f4a"])}`)}
    <path fill="url(#owall)" fill-rule="evenodd" d="M-900 -700 H2500 V1600 H-900Z M1100 170 V470 H1480 V170Z"/>
    ${rect(1084, 154, 412, 20, "#6b2f22")}${rect(1084, 466, 412, 24, "#6b2f22")}${rect(1084, 154, 20, 330, "#6b2f22")}${rect(1480, 154, 20, 330, "#6b2f22")}${rect(1282, 170, 12, 300, "#6b2f22")}
    ${tiles(1050, 92, 500, 2)}
    <path d="M1104 180 L1480 180 L900 900 L300 900Z" fill="#ffcf7a" opacity=".12"/>
    ${rect(90, 190, 380, 470, "#8a4a2a")}
    ${[300, 420, 540].map((y) => `${rect(100, y, 360, 16, "#5a2a1c")}${books(116, y, 12)}`).join("")}
    ${rect(560, 170, 260, 190, "#f3e2bb")}
    ${text(690, 225, "JAIVEER RANE", 38, "#2a1520")}${text(690, 265, "B.A. LL.B. (3rd attempt)", 22, "#8a4a2a")}${text(690, 318, "ADVOCATE", 44, "#a8323a")}
    ${rect(880, 190, 120, 140, "#f6ecd4")}${rect(880, 190, 120, 36, "#bd3b28")}${text(940, 217, "JULY", 24, "#fff")}${text(940, 305, "10", 72, "#2a1520")}
    ${fan(800)}
    <rect x="-900" y="700" width="3400" height="900" fill="#a9532f"/>${mottle(14, 80, -100, 700, 1800, 200, "#ffb27a", 0.12)}
    <path d="M-900 760 H2500 M-900 850 H2500" stroke="#7a3520" stroke-width="5"/>`,

  lockup: () => `
    <defs>${vert("lwall", [0, "#1f2c30"], [1, "#4d6258"])}${vert("shaft", [0, "#e8ffd8"], [1, "#8fc4a8"])}</defs>
    <rect x="-900" y="-700" width="3400" height="2300" fill="url(#lwall)"/>
    ${mottle(6, 130, -100, 0, 1800, 690, "#b7c9a0", 0.06)}
    <g stroke="#172023" stroke-opacity=".5" stroke-width="4">${Array.from({ length: 12 }, (_, i) => `<path d="M-900 ${i * 90 - 120} H2500"/>`).join("")}</g>
    ${bg(0.15, `${rect(640, 130, 320, 200, "#cfe8c8")}${[680, 730, 780, 830, 880, 920].map((x) => rect(x, 130, 12, 200, "#10181a")).join("")}`)}
    <path d="M660 330 L360 760 H1180 L940 330Z" fill="url(#shaft)" opacity=".14"/>
    ${rect(140, 220, 300, 130, "#d8c99a")}${text(290, 275, "NAVGHAR P.S.", 34, "#2a1520")}${text(290, 320, "LOCK-UP No. 2", 26, "#8a2a2a")}
    <rect x="-900" y="700" width="3400" height="900" fill="#222b2b"/>
    ${rect(1040, 560, 360, 40, "#7d5a3c")}${rect(1070, 600, 26, 100, "#54392a")}${rect(1350, 600, 26, 100, "#54392a")}
    <g stroke="#0b1012" stroke-width="16" opacity=".5">${[1480, 1540, 1600].map((x) => `<path d="M${x} -100 V900"/>`).join("")}</g>`,

  // Courtroom: bench centre, witness box right, defence table left.
  court: () => `
    <defs>${vert("cwall", [0, "#e0b27a"], [1, "#f3d9a4"])}${vert("wood", [0, "#8f4a28"], [1, "#4f2316"])}${vert("sky", [0, "#9fd8d4"], [1, "#ffe3b0"])}</defs>
    <rect x="-900" y="-700" width="3400" height="2300" fill="#3f1f1c"/>
    <rect x="-900" y="-700" width="3400" height="1100" fill="url(#cwall)"/>
    ${mottle(2, 120, -100, -60, 1800, 420, "#b0643a", 0.08)}
    ${bg(0.18, `
      ${[[120, 17], [1240, 31]].map(([x, s]) => `<rect x="${x}" y="50" width="240" height="330" fill="url(#sky)"/>${leaves(s, x + 120, 300, 100, 70, 90, ["#3f7a4a", "#5a9650", "#8fb457"])}${rect(x - 12, 38, 264, 18, "#7a3822")}${rect(x + 114, 50, 12, 330, "#7a3822")}${rect(x, 204, 240, 12, "#7a3822")}${rect(x - 18, 374, 276, 20, "#7a3822")}
        <path d="M${x - 12} 56 q50 120 -4 318 h-52 q30 -150 8 -318z M${x + 252} 56 q-50 120 4 318 h52 q-30 -150 -8 -318z" fill="#a8323a"/>`).join("")}
      ${rect(720, 34, 160, 156, "#fbeecb")}
      <circle cx="800" cy="98" r="42" fill="none" stroke="#a9772a" stroke-width="7"/><path d="M800 58 V138 M760 98 H840 M772 70 L828 126 M828 70 L772 126" stroke="#a9772a" stroke-width="3"/>
      ${text(800, 176, "सत्यमेव जयते", 22, "#2a1520")}
      ${rect(460, 80, 120, 140, "#5a2a1c")}<circle cx="520" cy="135" r="30" fill="#c9a17a"/><path d="M480 212 q40 -60 80 0z" fill="#f6ecd4"/>
      <circle cx="1090" cy="130" r="54" fill="#fbf3dd"/><circle cx="1090" cy="130" r="54" fill="none" stroke="#7a3822" stroke-width="10"/><path d="M1090 130 V96 M1090 130 L1116 142" stroke="#2a1520" stroke-width="6"/>
    `)}
    <rect x="-900" y="390" width="3400" height="310" fill="url(#wood)"/>
    <g stroke="#3a170e" stroke-opacity=".6" stroke-width="6">${Array.from({ length: 24 }, (_, i) => `<path d="M${i * 140 - 800} 390 V700"/>`).join("")}</g>
    <rect x="-900" y="380" width="3400" height="18" fill="#c97a3e"/>
    <rect x="-900" y="700" width="3400" height="900" fill="#b4603a"/>${mottle(12, 90, -100, 700, 1800, 200, "#ffcf94", 0.14)}
    <path d="M-900 770 H2500 M-900 860 H2500" stroke="#8a3f26" stroke-width="5"/>
    ${fan(380)}
    <g class="slot-judge"></g>
    ${rect(520, 330, 560, 250, "url(#wood)")}${rect(490, 310, 620, 34, "#b86a36")}
    ${[560, 730, 900].map((x) => rect(x, 370, 140, 170, "#2f6a66") + rect(x + 14, 384, 112, 142, "#3f8078")).join("")}
    <g class="gavel" transform="translate(940 300)">${rect(-8, -6, 80, 12, "#a96a36")}${rect(56, -28, 34, 56, "#c9864a")}</g>
    <g class="slot-mid"></g>
    <g class="witness-box">
      ${rect(1190, 590, 300, 30, "#b86a36")}
      ${[1205, 1262, 1319, 1376, 1433].map((x) => rect(x, 620, 22, 130, "#8a4526")).join("")}
      ${rect(1190, 742, 300, 26, "#5a2a1c")}
    </g>
    ${tableFront(80, 690, 360, "#a85a32", "#4f2316")}
    ${rect(130, 660, 90, 30, "#f6ecd4")}${rect(140, 636, 90, 24, "#bd3b28")}${rect(300, 652, 70, 38, "#2f7a74")}
    <path d="M140 40 L380 40 L760 900 L220 900Z M1260 40 L1490 40 L1200 900 L700 900Z" fill="#fff0c4" opacity=".1" pointer-events="none"/>`,

  flat: () => `
    <defs>${vert("fwall", [0, "#4b3660"], [1, "#8a5a78"])}${vert("fsky", [0, "#1b2452"], [1, "#a8546a"])}${glow("shade", "#ffd58a", 0.8)}</defs>
    <rect x="-900" y="-700" width="3400" height="2300" fill="url(#fwall)"/>
    ${bg(0.4, `<rect x="1220" y="130" width="340" height="420" fill="url(#fsky)"/>${skyline(53, 170, "#1a1c3e", "#ffd27a", 560)}`)}
    <path fill="url(#fwall)" fill-rule="evenodd" d="M-900 -700 H2500 V1600 H-900Z M1240 150 V530 H1540 V150Z"/>
    ${mottle(18, 70, -100, 0, 1200, 690, "#ffb0a0")}
    ${rect(1220, 130, 60, 440, "#a8323a")}${rect(1500, 130, 60, 440, "#a8323a")}
    ${orb(760, 240, 420, 320, "shade", 'opacity=".55"')}<path d="M760 -60 V190" stroke="#1d1018" stroke-width="5"/><path d="M710 232 q50 -76 100 0z" fill="#e8a63a"/>
    ${rect(210, 160, 220, 180, "#d9a24a")}${rect(228, 178, 184, 144, "#f3e2bb")}
    <circle cx="278" cy="238" r="24" fill="#bd8862"/><circle cx="362" cy="232" r="24" fill="#d29a70"/><circle cx="320" cy="262" r="19" fill="#cd9168"/><path d="M246 322 q32 -70 64 0 M330 322 q32 -76 64 0 M296 322 q24 -52 48 0" fill="#7d2b36"/>
    <rect x="-900" y="700" width="3400" height="900" fill="#c9a48c"/>${mottle(27, 50, -100, 710, 1800, 180, "#fff0e0", 0.2)}
    <path d="M-900 780 H2500 M-900 870 H2500" stroke="#a8806c" stroke-width="4"/>
    ${rect(880, 560, 440, 150, "#2f6a66")}${rect(860, 520, 70, 190, "#24544f")}${rect(1270, 520, 70, 190, "#24544f")}${rect(900, 460, 400, 110, "#3f8078")}
    ${tableFront(470, 640, 340, "#f6f0ea", "#a85a32")}
    <path fill="#d9973a" d="M490 636 H790 L806 704 L740 694 L680 710 L604 694 L540 710 L476 700Z"/><path fill="none" stroke="#a8323a" stroke-width="5" d="M496 680 L540 690 L604 676 L680 692 L740 676 L796 686"/>`,

  hospital: () => `
    <defs>${vert("hwall", [0, "#dff0e4"], [1, "#a9d0c4"])}${glow("tube", "#ffffff", 0.9)}</defs>
    <rect x="-900" y="-700" width="3400" height="2300" fill="url(#hwall)"/>
    <rect x="-900" y="480" width="3400" height="230" fill="#4f948a"/>${mottle(7, 90, -100, 0, 1800, 690, "#2f7a74", 0.05)}
    ${bg(0.2, `${rect(660, 130, 280, 390, "#f4fbf6")}<path d="M800 130 V520" stroke="#4f948a" stroke-width="5"/>${text(800, 110, "CASUALTY", 44, "#a8323a")}${rect(690, 190, 80, 100, "#8fc8d8")}${rect(830, 190, 80, 100, "#8fc8d8")}`)}
    ${rect(180, 170, 200, 130, "#fff")}${text(280, 255, "✚", 90, "#d9263b")}
    ${[420, 1180].map((x) => `${rect(x - 100, 24, 200, 18, "#fbffe8")}${orb(x, 60, 260, 120, "tube", 'opacity=".55"')}`).join("")}
    <rect x="-900" y="700" width="3400" height="900" fill="#c9b79a"/>${mottle(17, 40, -100, 710, 1800, 180, "#fff6e0", 0.2)}
    ${rect(350, 560, 360, 190, "#8a4a2a")}${rect(330, 540, 400, 30, "#b86a36")}${rect(440, 508, 150, 34, "#a8323a")}
    ${[0, 1, 2].map((r) => [0, 1].map((c) => rect(1000 + c * 100, 300 + r * 130, 92, 120, "#6c8a8c") + `<circle cx="${1076 + c * 100}" cy="${360 + r * 130}" r="7" fill="#f3e2bb"/>`).join("")).join("")}`,

  garage: () => `
    <defs>${vert("gwall", [0, "#24404a"], [1, "#52747a"])}${glow("bulb", "#ffd27a", 0.75)}</defs>
    <rect x="-900" y="-700" width="3400" height="2300" fill="url(#gwall)"/>
    <g stroke="#1b3038" stroke-opacity=".6" stroke-width="9">${Array.from({ length: 40 }, (_, i) => `<path d="M${i * 80 - 800} -200 V700"/>`).join("")}</g>
    ${mottle(23, 60, -100, 200, 1800, 480, "#d9783a", 0.12)}
    ${tiles(-40, -30, 1700, 2)}
    ${rect(420, 80, 700, 110, "#e8a63a")}${text(770, 158, "SALIM AUTO WORKS", 62, "#2a1520")}
    ${[180, 250, 320].map((x, i) => `<g transform="translate(${x} 260) rotate(${i * 7 - 7})">${rect(-10, 0, 20, 130, "#d2d6d0")}<circle cx="0" cy="-6" r="24" fill="#d2d6d0"/></g>`).join("")}
    ${orb(880, 280, 420, 330, "bulb", 'opacity=".6"')}<circle cx="880" cy="250" r="16" fill="#fff0bd"/><path d="M880 190 V240" stroke="#111" stroke-width="4"/>
    <rect x="-900" y="700" width="3400" height="900" fill="#3a2f34"/>
    <ellipse cx="560" cy="775" rx="250" ry="28" fill="#140d14"/>
    <g>${[420, 700].map((x) => `<circle cx="${x}" cy="690" r="78" fill="#1a141c"/><circle cx="${x}" cy="690" r="34" fill="#9aa4ac"/><circle cx="${x}" cy="690" r="10" fill="#2a2430"/>`).join("")}
      <path fill="#bd3b28" d="M400 640 Q470 540 590 590 L660 560 L720 600 L690 660 L470 670Z"/><path fill="#ff8a5c" opacity=".5" d="M450 600 Q520 560 590 594 L588 604 Q520 578 450 610Z"/><path fill="#17111a" d="M470 572 h120 v26 h-120z"/><circle cx="706" cy="590" r="20" fill="#fff2a8"/><rect x="392" y="624" width="28" height="18" fill="#ffa42b"/></g>
    ${rect(900, 560, 280, 180, "#8a5a36")}${rect(880, 540, 320, 30, "#5a3a26")}${rect(980, 496, 90, 46, "#f6ecd4")}`,

  chawl: () => `
    <defs>${vert("kwall", [0, "#14515a"], [1, "#2f8a82"])}${glow("kbulb", "#ffd27a", 0.85)}</defs>
    <rect x="-900" y="-700" width="3400" height="2300" fill="url(#kwall)"/>
    ${mottle(29, 110, -100, 0, 1800, 690, "#8fe0c8")}
    ${bg(0.2, `${rect(230, 150, 220, 250, "#152048")}<circle cx="400" cy="195" r="22" fill="#f3ecd0"/>`)}
    ${rect(218, 138, 244, 16, "#a8323a")}${rect(218, 398, 244, 16, "#a8323a")}${rect(334, 150, 12, 250, "#a8323a")}
    ${rect(600, 160, 130, 180, "#f6ecd4")}${rect(620, 182, 90, 100, "#e8823a")}
    <path d="M820 -100 V150" stroke="#10242a" stroke-width="4"/>${orb(820, 190, 420, 340, "kbulb", 'opacity=".6"')}<circle cx="820" cy="170" r="22" fill="#fff0bd"/>
    <rect x="-900" y="700" width="3400" height="900" fill="#9a5634"/>${mottle(37, 50, -100, 710, 1800, 180, "#ffcf94", 0.16)}
    ${rect(900, 380, 340, 210, "#14101c")}${rect(920, 400, 300, 170, "#2e86c5")}${orb(1070, 480, 200, 140, "kbulb", 'opacity=".25"')}${rect(1140, 410, 70, 34, "#ffd23f")}${text(1175, 436, "NEW", 24, "#2a1520")}
    ${rect(940, 600, 260, 140, "#6b2f22")}
    ${tableFront(420, 640, 300, "#b86a36", "#6b2f22")}
    <path fill="#d6e2e4" d="M590 560 h54 l-6 80 h-42z"/>${rect(540, 626, 96, 16, "#f6ecd4", 'transform="rotate(-6 588 634)"')}`,

  map: () => `
    <rect x="-900" y="-700" width="3400" height="2300" fill="#14343c"/>
    ${mottle(41, 200, -400, -300, 2400, 1500, "#e8a63a", 0.05)}
    <g stroke="#1f4a52" stroke-width="2">${Array.from({ length: 34 }, (_, i) => `<path d="M${i * 80 - 500} -300 V1200 M-600 ${i * 80 - 500} H2200"/>`).join("")}</g>
    <g fill="none" stroke="#e8c78a" stroke-opacity=".35" stroke-width="34" stroke-linecap="round"><path d="M-100 500 C300 470 420 300 800 330 S1300 420 1700 360"/><path d="M300 -100 C360 300 200 500 260 1000"/><path d="M1180 -100 C1120 300 1330 500 1260 1000"/><path d="M250 640 C600 700 900 520 1270 620"/></g>
    <path d="M-100 500 C300 470 420 300 800 330 S1300 420 1700 360" fill="none" stroke="#ff8a5c" stroke-width="4" stroke-dasharray="14 18"/>
    <path d="M620 950 C700 700 980 760 1040 950Z" fill="#2b7a8a"/>
    ${[[180, 200], [420, 560], [1420, 220], [1100, 780]].map(([x, y], i) => leaves(50 + i, x, y, 90, 60, 50, ["#3f7a4a", "#5a9650"])).join("")}
    ${text(800, 480, "NAVGHAR", 120, "#e8c78a", 'letter-spacing="24" opacity=".22"')}`,
};

// Rim light colour per set: the thing that separates figures from paint.
export const RIM = { creek: "#ff9a4a", site: "#fff0c0", poster: "#ffc47a", window: "#ffe6b0", lane: "#7fd8ff", office: "#ffc074", lockup: "#cfffc4", court: "#ffd98a", flat: "#ffc98a", hospital: "#ffffff", garage: "#ffb066", chawl: "#ffd27a", map: "#ffd98a" };
