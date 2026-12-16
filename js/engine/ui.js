// Screen-space layer: captions, dialogue, choices, stamps, cards, panels, HUD.
/* global gsap */
import { sfx } from "./audio.js";
import { sentenceCase } from "./text.js";
import { voice, NARRATOR } from "./voice.js";
import { eyesStrip } from "../art/cast.js";
import { S } from "../state.js";
import { EVIDENCE } from "../case/current.js";

export const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

// The stage registers itself so dialogue can be framed automatically.
let director = null;
export const setDirector = (fn) => { director = fn; };

export const pause = (s) => new Promise((r) => gsap.delayedCall(s, r));

export function el(tag, cls, html) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
}

// ---------- advance on click / space ----------
let waiter = null;
let finishTyping = null;
export function next() {
  return new Promise((r) => { waiter = r; autoNext(); });
}

// ×2 is for replays: scenes run double speed and lines move on by themselves. Choices still wait.
let fast = false;
let auto;
function autoNext() {
  clearTimeout(auto);
  if (!fast || !waiter) return;
  auto = setTimeout(() => {
    // Hold while the player is reading the board or an exhibit.
    if (document.querySelector(".mboard, .reveal, .drawer")) return autoNext();
    advance();
  }, 800);
}
export function setFast(on) {
  fast = on;
  voice.hush = on;
  gsap.globalTimeline.timeScale(on ? 2 : 1);
  if (on) { voice.stop(); finishTyping?.(); }
  autoNext();
}

function advance() {
  clearTimeout(auto);
  if (finishTyping) { finishTyping(); return autoNext(); }
  if (!waiter) return;
  const r = waiter;
  waiter = null;
  voice.stop();
  r();
}
export function bindInput() {
  document.addEventListener("click", (e) => {
    if (e.target.closest("button, a, .panel, .choices, #controls, .hotspot")) return;
    advance();
  });
  document.addEventListener("keydown", (e) => {
    if ((e.code === "Space" || e.key === "Enter") && !e.target.closest("button, a")) {
      e.preventDefault();
      advance();
    }
  });
}

// ---------- dialogue ----------
export async function say(actor, text, mood) {
  if (mood) actor.mood(mood);
  clearCaption();
  const box = $("#dialog");
  box.hidden = false;
  box.style.setProperty("--who", actor.c.color);
  box.innerHTML = `<div class="who">${esc(actor.name)}</div><p></p><span class="more">▼</span>`;
  const p = box.querySelector("p");
  const full = text;
  let i = 0;
  director?.(actor);
  const spoken = voice.say(full, { ...actor.c, key: actor.key }, () => { actor.stopTalk(); sfx.duck(false); }, actor.mood_);
  if (spoken) sfx.duck(true);
  actor.talk(spoken ? 20 : Math.min(4, full.length / 38), { blips: !spoken && !fast });
  await new Promise((done) => {
    const tick = setInterval(() => {
      i += 1;
      p.textContent = full.slice(0, i);
      if (i >= full.length) finish();
    }, 18);
    const finish = () => {
      clearInterval(tick);
      p.textContent = full;
      finishTyping = null;
      done();
    };
    finishTyping = finish;
    if (fast) finish();
  });
  if (!spoken) actor.stopTalk();
  box.classList.add("ready");
  await next();
  actor.stopTalk();
  sfx.duck(false);
  box.classList.remove("ready");
  box.hidden = true;
}

// "Name: line" rows separated by newlines, spoken by the matching actor.
export async function script(actors, text) {
  for (const row of text.split("\n")) {
    const m = row.match(/^([^:]{2,18}):\s*(.*)$/);
    const actor = m && Object.values(actors).find((a) => a.name.startsWith(m[1]) || a.name.endsWith(m[1]));
    if (actor) await say(actor, m[2]);
    else await narrate(row, { small: true });
  }
}

// ---------- kinetic captions ----------
export function caption(text, { tone = "", small = false } = {}) {
  if (!small) text = sentenceCase(text);
  const box = $("#captions");
  box.className = small ? "small" : "";
  const words = [];
  text.replace(/\[(.+?)\]([^\s[]*)|([^\s[]+)/g, (_, hl, tail, plain) => {
    if (plain) return words.push(`<span class="w">${esc(plain)}</span>`);
    const parts = hl.split(" ");
    parts.forEach((w, i) => words.push(`<span class="w"><span class="hl ${tone}">${esc(w)}</span>${i === parts.length - 1 ? esc(tail) : ""}</span>`));
  });
  box.innerHTML = `<div class="cap">${words.join(" ")}</div>`;
  if (!still) gsap.from(box.querySelectorAll(".w"), { scale: 0.3, opacity: 0, y: 18, duration: 0.3, stagger: small ? 0.025 : 0.06, ease: "back.out(3)" });
}
export function clearCaption() {
  $("#captions").innerHTML = "";
}
export async function narrate(text, opts) {
  $("#dialog").hidden = true;
  caption(text, opts);
  if (voice.say(text, NARRATOR, () => sfx.duck(false))) sfx.duck(true);
  await next();
  sfx.duck(false);
  clearCaption();
}

// ---------- choices ----------
export function choose(prompt, options, { timer = 0 } = {}) {
  return new Promise((resolve) => {
    const box = $("#choices");
    box.hidden = false;
    box.innerHTML = `<div class="choices__prompt">${esc(prompt)}</div>${timer ? '<div class="timer"><i></i></div>' : ""}`;
    let tween;
    const done = (id) => {
      tween?.kill();
      box.hidden = true;
      box.innerHTML = "";
      resolve(id);
    };
    for (const o of options) {
      const b = el("button", `choice ${o.tone || ""}`, `<b>${esc(o.label)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ""}`);
      b.dataset.id = o.id;
      b.disabled = !!o.disabled;
      b.addEventListener("click", () => { sfx.click(); done(o.id); });
      box.appendChild(b);
    }
    if (!still) gsap.from(box.querySelectorAll(".choice"), { y: 26, opacity: 0, stagger: 0.07, duration: 0.3, ease: "power3.out", clearProps: "transform,opacity" });
    if (timer) tween = gsap.fromTo(box.querySelector(".timer i"), { scaleX: 1 }, { scaleX: 0, duration: timer * gsap.globalTimeline.timeScale(), ease: "none", onUpdate() { if (Math.random() < 0.03) sfx.tick(); }, onComplete: () => done(null) });
  });
}

// ---------- big moments ----------
// Two pairs of eyes across the screen: the moment a lie breaks.
export async function cutin(hero, villain) {
  const box = el("div", "cutin");
  for (const [key, mood, flip] of [[hero, "angry", false], [villain, "shock", true]]) {
    const strip = el("div", "cutin__strip");
    strip.appendChild(eyesStrip(key, mood, flip));
    box.appendChild(strip);
  }
  $("#app").appendChild(box);
  sfx.whip();
  const [a, b] = box.children;
  gsap.fromTo(a, { xPercent: -110 }, { xPercent: 0, duration: 0.28, ease: "power4.out" });
  await gsap.fromTo(b, { xPercent: 110 }, { xPercent: 0, duration: 0.28, delay: 0.12, ease: "power4.out" });
  gsap.fromTo(box.querySelectorAll("svg"), { scale: 1 }, { scale: 1.12, duration: 0.8, ease: "none" });
  await pause(0.65);
  await gsap.to(box, { opacity: 0, duration: 0.18 });
  box.remove();
}

// Lower-third name slate, as each witness takes the box.
export function slate(name, role) {
  const s = el("div", "slate", `<small>${esc(role)}</small><b>${esc(name)}</b>`);
  $("#app").appendChild(s);
  gsap.fromTo(s, { xPercent: -110 }, { xPercent: 0, duration: 0.5, ease: "expo.out" });
  gsap.to(s, { xPercent: -110, duration: 0.4, delay: 3.2, ease: "power2.in", onComplete: () => s.remove() });
}

// Red/cyan lens split on a hard impact.
export function aberrate() {
  if (still || document.body.classList.contains("no-fx")) return;
  const w = $("#roll");
  w.classList.add("aberrate");
  setTimeout(() => w.classList.remove("aberrate"), 260);
}

export function flash(color = "#fff", dur = 0.4) {
  gsap.fromTo("#flash", { opacity: still ? 0.3 : 0.9, background: color }, { opacity: 0, duration: dur, ease: "power2.out" });
}
export function bars(on) {
  document.body.classList.toggle("letterbox", on);
}
export async function stamp(word, tone = "red", sub = "") {
  const box = $("#stamp");
  box.className = tone;
  box.innerHTML = `<div class="burst"></div><div class="stamp__word">${esc(word)}</div>${sub ? `<div class="stamp__sub">${esc(sub)}</div>` : ""}`;
  box.hidden = false;
  sfx.impact();
  sfx.objection();
  aberrate();
  if (word.length < 24) voice.say(word, { sex: "m", key: "jolly", pitch: 0.9, rate: 1.05 });
  await gsap.fromTo(box.querySelector(".stamp__word"), { scale: 4, opacity: 0, rotation: -18 }, { scale: 1, opacity: 1, rotation: -6, duration: 0.28, ease: "power4.in" });
  gsap.fromTo(box.querySelector(".burst"), { scale: 0.2, rotation: -20 }, { scale: 1.15, rotation: 10, duration: 1.1, ease: "power2.out" });
  await pause(0.85);
  await gsap.to(box, { opacity: 0, duration: 0.2 });
  box.hidden = true;
  gsap.set(box, { opacity: 1 });
}
export async function card(kicker, main, sub = "") {
  const box = $("#titlecard");
  $("#dialog").hidden = true;
  clearCaption();
  box.innerHTML = `<div class="tc-kicker">${esc(kicker)}</div><div class="tc-main">${esc(main)}</div>${sub ? `<div class="tc-sub">${esc(sub)}</div>` : ""}<div class="tc-hint">click to continue</div>`;
  box.hidden = false;
  sfx.whoosh();
  gsap.fromTo(box, { opacity: 0 }, { opacity: 1, duration: 0.3 });
  gsap.fromTo(box.querySelector(".tc-main"), { scale: 1.5, letterSpacing: "0.2em" }, { scale: 1, letterSpacing: "0.01em", duration: 0.9, ease: "expo.out" });
  await next();
  await gsap.to(box, { opacity: 0, duration: 0.25 });
  box.hidden = true;
}

export function toast(msg) {
  const t = el("div", "toast", esc(msg));
  $("#toasts").appendChild(t);
  gsap.from(t, { y: 30, opacity: 0, duration: 0.3 });
  gsap.to(t, { opacity: 0, y: -16, delay: 2.6, duration: 0.4, onComplete: () => t.remove() });
}

// ---------- panels ----------
export function panel(cls) {
  closePanel();
  $("#dialog").hidden = true;
  clearCaption();
  const p = el("section", `panel ${cls}`);
  $("#panels").appendChild(p);
  if (!still) gsap.from(p, { opacity: 0, y: 24, duration: 0.35, ease: "power3.out" });
  return p;
}
export function closePanel() {
  $("#panels").innerHTML = "";
}

const exCard = (id, present) => {
  const e = EVIDENCE[id];
  const tag = present ? "button" : "div";
  return `<${tag} class="ex" data-id="${id}"><span class="ex__icon">${e.icon}</span><b>${e.name}</b><small>${e.desc}</small><i>${e.tag}</i></${tag}>`;
};

export async function gain(id) {
  sfx.found();
  const e = EVIDENCE[id];
  const box = el("div", "gain", `<div class="gain__kicker">ADDED TO CASE FILE</div><div class="ex ex--big"><span class="ex__icon">${e.icon}</span><b>${e.name}</b><small>${e.desc}</small><i>${e.tag}</i></div><div class="tc-hint">click to continue</div>`);
  $("#app").appendChild(box);
  gsap.from(box.querySelector(".ex"), { rotationY: 90, scale: 0.6, duration: 0.5, ease: "back.out(1.6)" });
  await next();
  box.remove();
}

// The case file. With `present`, resolves to the chosen exhibit id (or null).
export function caseFile({ present = false, title = "Case file" } = {}) {
  return new Promise((resolve) => {
    const box = el("dialog", "drawer panel game-overlay");
    box.setAttribute("aria-labelledby", "drawer-title");
    box.innerHTML = `<header><h3 id="drawer-title">${esc(title)}</h3><button class="btn btn--ghost" data-x autofocus>Close ✕</button></header>
      <div class="ex-grid">${S.evidence.map((id) => exCard(id, present)).join("") || "<p>Nothing yet.</p>"}</div>`;
    $("#app").appendChild(box);
    box.showModal();
    sfx.paper();
    gsap.from(box, { opacity: 0, duration: 0.3 });
    box.addEventListener("close", () => { box.remove(); resolve(box.returnValue || null); });
    box.addEventListener("click", (e) => {
      if (e.target.closest("[data-x]")) return box.close();
      const b = e.target.closest("button.ex");
      if (b) { sfx.click(); box.close(b.dataset.id); }
    });
  });
}

// ---------- HUD ----------
export function hud({ label, when, meters } = {}) {
  if (label != null) $("#hud-label").textContent = label;
  if (when != null) $("#hud-when").textContent = when;
  if (meters != null) $("#hud-meters").innerHTML = meters;
  $("#hud").hidden = false;
}
export const hideHud = () => { $("#hud").hidden = true; };
export function courtMeters() {
  const d = Math.min(100, S.doubt);
  hud({ meters: `<div class="meter-block"><small>BENCH PATIENCE</small><div class="gavels">${"<i></i>".repeat(Math.max(0, S.patience))}${'<i class="off"></i>'.repeat(5 - Math.max(0, S.patience))}</div></div>
    <div class="meter-block"><small>REASONABLE DOUBT</small><div class="bar"><span style="width:${d}%"></span></div></div>` });
}
export function bumpHud() {
  gsap.fromTo("#hud", { scale: 1.08 }, { scale: 1, duration: 0.45, ease: "back.out(3)" });
}
