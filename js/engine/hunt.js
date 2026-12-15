// Clue sniffing: the scene goes dim, you sweep a lens over it, and clues only show when you are close.
import { sfx } from "./audio.js";

const RADIUS = 95;

export function startHunt(layer) {
  const dark = document.createElement("div");
  dark.className = "hunt__dark";
  const ring = document.createElement("div");
  ring.className = "hunt__lens";
  const meter = document.createElement("div");
  meter.className = "hunt__meter";
  meter.innerHTML = `<small></small><b></b><div><i></i></div>`;
  layer.prepend(dark, ring);
  layer.appendChild(meter);
  let x = innerWidth / 2, y = innerHeight / 2, last = 0;

  const update = () => {
    layer.style.setProperty("--mx", `${x}px`);
    layer.style.setProperty("--my", `${y}px`);
    const spots = [...layer.querySelectorAll(".hotspot")];
    let near = Infinity;
    for (const s of spots) {
      const d = Math.hypot(x - parseFloat(s.style.left), y - parseFloat(s.style.top));
      const found = d < RADIUS || s.classList.contains("seen") || s === document.activeElement;
      if (found && !s.classList.contains("found")) { s.classList.add("found"); sfx.pop(); }
      if (!s.classList.contains("seen")) near = Math.min(near, d);
    }
    const left = spots.filter((s) => !s.classList.contains("seen")).length;
    const heat = left ? Math.max(0, 1 - near / 520) : 0;
    meter.querySelector("small").textContent = left ? `${left} THING${left > 1 ? "S" : ""} HIDING HERE` : "SCENE CLEARED";
    meter.querySelector("b").textContent = !left ? "Nothing left." : near < RADIUS ? "There!" : heat > 0.66 ? "Very warm…" : heat > 0.4 ? "Warm" : "Cold";
    meter.querySelector("i").style.width = `${heat * 100}%`;
    ring.classList.toggle("hot", near < RADIUS * 1.8);
    if (heat > 0.55 && performance.now() - last > 620 - heat * 420) { last = performance.now(); sfx.tick(); }
  };
  const move = (e) => {
    if (layer.hidden) return;
    x = e.clientX;
    y = e.clientY;
    update();
  };
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerdown", move);
  layer.addEventListener("focusin", update);
  requestAnimationFrame(update);
  return {
    update,
    stop() {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
    },
  };
}
