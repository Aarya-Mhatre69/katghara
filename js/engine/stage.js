// Owns the SVG world: which set is up, who stands where, and the weather.
/* global gsap */
import { Camera } from "./camera.js";
import { SETS, RIM } from "../art/sets.js";
import { Actor } from "../art/cast.js";
import { sfx } from "./audio.js";
import { $, setDirector } from "./ui.js";

const NS = "http://www.w3.org/2000/svg";

class Weather {
  constructor(canvas) {
    this.cv = canvas;
    this.g = canvas.getContext("2d");
    this.mode = null;
    this.parts = [];
    const size = () => { canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight; };
    new ResizeObserver(size).observe(canvas);
    size();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loop = () => { if (this.mode && !still) this.draw(); requestAnimationFrame(loop); };
    loop();
  }
  set(mode) {
    this.mode = mode;
    this.g.clearRect(0, 0, this.cv.width, this.cv.height);
    const n = mode === "rain" ? 260 : mode === "dust" ? 70 : 0;
    this.parts = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.7, p: Math.random() * 6.28 }));
  }
  draw() {
    const { g, cv } = this;
    const W = cv.width, H = cv.height;
    g.clearRect(0, 0, W, H);
    for (const p of this.parts) {
      if (this.mode === "rain") {
        p.y += 0.022 * p.z; p.x -= 0.0035 * p.z;
        if (p.y > 1) { p.y = -0.05; p.x = Math.random() * 1.2; }
        g.strokeStyle = `rgba(178,196,255,${0.12 + p.z * 0.3})`;
        g.lineWidth = p.z * 1.6;
        g.beginPath();
        g.moveTo(p.x * W, p.y * H);
        g.lineTo(p.x * W + 6 * p.z, p.y * H - 34 * p.z);
        g.stroke();
      } else {
        p.p += 0.008; p.y -= 0.00035 * p.z; p.x += Math.sin(p.p) * 0.00025;
        if (p.y < 0) p.y = 1;
        g.fillStyle = `rgba(255,240,200,${0.1 + Math.abs(Math.sin(p.p)) * 0.35 * p.z})`;
        g.beginPath();
        g.arc(p.x * W, p.y * H, 1 + p.z * 1.8, 0, 6.29);
        g.fill();
      }
    }
  }
}

export class Stage {
  constructor() {
    this.world = $("#world");
    this.cam = new Camera($("#viewport"), $("#roll"), this.world);
    this.weather = new Weather($("#weather"));
    this.actors = {};
    this.take = 0;
    setDirector((actor) => this.direct(actor));
  }

  // Frame whoever is speaking. Scripted shots win; otherwise choose by mood.
  direct(actor) {
    if (!actor.el.isConnected || !this.world.contains(actor.el)) return;
    if (this.cam.touched) {
      this.cam.touched = false;
      if (!gsap.isTweening(this.cam.s)) this.cam.drift();
      return;
    }
    const n = this.take++;
    const side = actor.flipped ? -1 : 1;
    const by = {
      angry: { z: 2.0, rx: 10, r: -2 * side },          // low angle
      shock: { z: 2.4, r: 6 * side },                   // dutch close-up
      panic: { z: 2.35, r: -6 * side, rx: -7 },         // looking down on them
      cry: { z: 2.45 }, sad: { z: 2.1, rx: -5 },
      smug: { z: 1.9, ry: -11 * side, rx: 5 },
    }[actor.mood_] || [{ z: 1.75, ry: 9 * side }, { z: 1.4 }, { z: 2.1, ry: -8 * side }, { z: 1.65, r: 2 * side }][n % 4];
    if (this.cam.portrait) by.z = 1 + (by.z - 1) * 0.4;
    const shot = actor.shot(by.z, side * (110 / by.z), 95 / by.z);
    this.cam.punch({ ...by, ...shot }, 0.34).then(() => this.cam.drift());
    this.cam.touched = false;
  }

  setEffectsEnabled(enabled) {
    document.body.classList.toggle("no-fx", !enabled);
    this.cam.setEffectsEnabled(enabled);
    if (!enabled) {
      gsap.killTweensOf("#wipe");
      gsap.set("#wipe", { clearProps: "transform" });
    }
  }

  scene(name, { weather = null, rain = false, music } = {}) {
    Object.values(this.actors).forEach((a) => { a.stopTalk(); gsap.killTweensOf(a.el.querySelectorAll("*")); });
    this.actors = {};
    const rim = `<filter id="rim" x="-30%" y="-15%" width="160%" height="130%" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dx="-6" dy="4" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="edge"/><feFlood flood-color="${RIM[name]}" flood-opacity=".85"/><feComposite in2="edge" operator="in" result="light"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="light"/></feMerge></filter>`;
    this.world.innerHTML = `<svg viewBox="0 0 1600 900" width="1600" height="900" overflow="visible"><defs>${rim}</defs>${SETS[name]()}<g class="people"></g><g class="front"></g></svg>`;
    if (this.cam.effectsEnabled) {
      gsap.fromTo("#wipe", { xPercent: 0 }, { xPercent: 112, duration: 0.55, ease: "power3.inOut" });
    }
    this.world.querySelectorAll(".blades").forEach((b) => gsap.to(b, { scaleX: -1, svgOrigin: `${b.dataset.x} 46`, duration: 0.3, yoyo: true, repeat: -1, ease: "sine.inOut" }));
    this.name = name;
    this.weather.set(weather);
    sfx.rain(rain);
    if (music !== undefined) sfx.music(music);
    document.body.dataset.scene = name;
    this.cam.cut({ x: 800, y: 450, z: 1 });
  }

  add(key, x, y, { scale = 1, flip = false, slot = null, mood = "neutral", outfit } = {}) {
    const a = new Actor(key, { outfit });
    this.world.querySelector(slot ? `.slot-${slot}` : ".people").appendChild(a.el);
    a.place(x, y, scale, flip).wake().mood(mood);
    this.actors[key] = a;
    return a;
  }

  remove(key) {
    this.actors[key]?.el.remove();
    delete this.actors[key];
  }

  // Foreground silhouettes of the public gallery, for the courtroom.
  gallery() {
    const head = (x, s) => `<g transform="translate(${x} 975) scale(${s})"><ellipse cx="0" cy="-104" rx="40" ry="48" fill="#24100f"/><path d="M-92 80 C-88 -84 88 -84 92 80Z" fill="#24100f"/><path d="M14 -148 q30 14 24 56" fill="none" stroke="#ffbf6a" stroke-opacity=".45" stroke-width="6"/></g>`;
    const g = document.createElementNS(NS, "g");
    g.setAttribute("data-depth", "-0.14");
    g.innerHTML = [60, 250, 470, 690, 940, 1150, 1370, 1580].map((x, i) => head(x, 0.75 + (i % 3) * 0.1)).join("");
    this.world.querySelector(".front").appendChild(g);
    this.cam.apply();
  }

  lightning() {
    gsap.fromTo("#flash", { opacity: 0.85, background: "#cfd8ff" }, { opacity: 0, duration: 0.55, ease: "rough({strength: 2, points: 12, taper: 'out'})" });
    gsap.delayedCall(0.3, () => sfx.thunder());
  }

  // Desaturate everything: the frozen-moment look.
  freeze(on) {
    document.body.classList.toggle("frozen", on);
    if (on) sfx.freeze();
    this.weather.set(on ? null : "rain");
  }
}
