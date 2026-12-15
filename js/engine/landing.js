// The title screen is a film poster: the name behind Jolly, one red thread, one question at a time.
/* global gsap */
import { CASE } from "../case/current.js";

export function landing(st) {
  const root = document.querySelector("#title");
  const world = st.world;

  // The painted title has to fit both a wide screen and a phone.
  const fit = () => {
    const narrow = innerWidth / innerHeight < 1;
    world.querySelectorAll(".poster-name").forEach((t) => t.setAttribute("textLength", narrow ? 770 : 1180));
  };
  fit();
  window.addEventListener("resize", fit);

  gsap.from(world.querySelectorAll(".poster-name"), { y: 90, opacity: 0, duration: 1.1, ease: "expo.out" });
  gsap.from(world.querySelector(".people"), { y: 140, opacity: 0, duration: 1.2, delay: 0.2, ease: "expo.out" });
  const thread = world.querySelector(".poster-thread");
  const length = thread.getTotalLength();
  gsap.fromTo(thread, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 1.6, delay: 0.7, ease: "power2.inOut" });

  const hook = root.querySelector(".hook");
  let n = 0;
  const next = () => {
    if (root.hidden) return;
    const last = n % CASE.hooks.length === CASE.hooks.length - 1;
    hook.textContent = CASE.hooks[n++ % CASE.hooks.length];
    hook.classList.toggle("you", last);
    gsap.fromTo(hook, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" });
    gsap.delayedCall(last ? 4 : 2.4, next);
  };
  next();
}
