// Virtual camera over a 1600x900 world: pan, zoom, roll, and tilt for low/side angles.
/* global gsap */

const REST = { r: 0, z: 1, rx: 0, ry: 0 };

export class Camera {
  constructor(viewport, roll, world) {
    this.vp = viewport;
    this.roll = roll;
    this.world = world;
    this.s = { x: 800, y: 450, ...REST };
    this.effectsEnabled = true;
    this.touched = false; // a scripted shot the auto-director should respect
    this.listeners = new Set();
    this.apply = this.apply.bind(this);
    window.addEventListener("resize", this.apply);
    this.apply();
  }

  get portrait() {
    return this.vp.clientHeight > this.vp.clientWidth * 1.1;
  }

  metrics() {
    const w = this.vp.clientWidth, h = this.vp.clientHeight;
    // Cover the screen on landscape; on portrait, keep about 900 world units across.
    const base = this.portrait ? w / 820 : Math.min(Math.max(w / 1600, h / 900), Math.min(w / 1250, h / 760));
    const S = base * this.s.z;
    return { S, tx: w / 2 - this.s.x * S, ty: h * 0.5 - this.s.y * S, w, h };
  }

  apply() {
    const { S, tx, ty } = this.metrics();
    const { z } = this.s;
    const { r, rx, ry } = this.effectsEnabled ? this.s : REST;
    this.world.style.transform = `translate(${tx}px, ${ty}px) scale(${S})`;
    const cover = 1 + (Math.abs(rx) + Math.abs(ry)) * 0.011 + Math.abs(r) * 0.016;
    this.roll.style.transform = `perspective(1500px) rotateX(${rx}deg) rotateY(${ry}deg) rotate(${r}deg) scale(${cover})`;
    this.vp.classList.toggle("dof", z > 1.65); // long lens: throw the background out of focus
    // Far layers (depth > 0) drift with the camera, near ones (< 0) against it.
    for (const g of this.world.querySelectorAll("[data-depth]")) {
      const d = +g.dataset.depth;
      g.setAttribute("transform", `translate(${(this.s.x - 800 + ry * 6) * d} ${(this.s.y - 450) * d * 0.5})`);
    }
    this.listeners.forEach((f) => f());
  }

  toScreen(wx, wy) {
    const { S, tx, ty } = this.metrics();
    return { x: tx + wx * S, y: ty + wy * S };
  }

  full(shot) {
    return { ...REST, ...shot };
  }

  cut(shot) {
    gsap.killTweensOf(this.s);
    Object.assign(this.s, this.full(shot));
    this.touched = true;
    this.apply();
  }

  to(shot, dur = 0.9, ease = "power3.inOut") {
    gsap.killTweensOf(this.s);
    this.touched = true;
    return gsap.to(this.s, { ...this.full(shot), duration: dur, ease, onUpdate: this.apply });
  }

  // Overshoot past the target, then settle: the reel-style punch-in.
  punch(shot, dur = 0.42) {
    gsap.killTweensOf(this.s);
    this.touched = true;
    const to = this.full(shot);
    return gsap.timeline()
      .to(this.s, { ...to, z: to.z * 1.14, duration: dur * 0.55, ease: "power4.in", onUpdate: this.apply })
      .to(this.s, { z: to.z, duration: dur * 0.45, ease: "back.out(2.4)", onUpdate: this.apply });
  }

  // Slow push so a held shot never sits dead still.
  drift(amount = 0.05, dur = 8) {
    return gsap.to(this.s, { z: this.s.z * (1 + amount), ry: this.s.ry * 0.5, duration: dur, ease: "sine.out", onUpdate: this.apply });
  }

  setEffectsEnabled(enabled) {
    if (this.effectsEnabled === enabled) return;
    this.effectsEnabled = enabled;
    if (!enabled) {
      const el = this.roll.parentElement;
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "transform" });
    }
    this.apply();
  }

  shake(strength = 12, dur = 0.4) {
    if (!this.effectsEnabled) return;
    const el = this.roll.parentElement;
    return gsap.fromTo(el, { x: 0, y: 0 }, {
      duration: dur, ease: "none",
      keyframes: Array.from({ length: 9 }, (_, i) => ({ x: (Math.random() - 0.5) * strength * (1 - i / 9) * 2, y: (Math.random() - 0.5) * strength * (1 - i / 9) * 2 })),
      onComplete: () => gsap.set(el, { x: 0, y: 0 }),
    });
  }
}
