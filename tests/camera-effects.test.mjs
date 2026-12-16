import test from "node:test";
import assert from "node:assert/strict";
import { Camera } from "../js/engine/camera.js";

test("disabling cinematic effects removes tilt and shake without moving the frame", (t) => {
  const shakeLayer = {};
  const roll = { style: {}, parentElement: shakeLayer };
  const world = { style: {}, querySelectorAll: () => [] };
  const viewport = { clientWidth: 1600, clientHeight: 900, classList: { toggle() {} } };
  const calls = [];
  const previousWindow = globalThis.window;
  const previousGsap = globalThis.gsap;
  globalThis.window = { addEventListener() {} };
  globalThis.gsap = {
    killTweensOf: (...args) => calls.push(["kill", ...args]),
    set: (...args) => calls.push(["set", ...args]),
    fromTo: (...args) => calls.push(["shake", ...args]),
  };
  t.after(() => {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
    if (previousGsap === undefined) delete globalThis.gsap;
    else globalThis.gsap = previousGsap;
  });

  const camera = new Camera(viewport, roll, world);
  camera.cut({ x: 700, y: 500, z: 1.5, r: 4, rx: 8, ry: -6 });
  const frame = world.style.transform;
  assert.match(roll.style.transform, /rotateX\(8deg\).*rotateY\(-6deg\).*rotate\(4deg\)/);
  camera.shake();
  assert.equal(calls.at(-1)[0], "shake");

  calls.length = 0;
  camera.setEffectsEnabled(false);
  assert.equal(world.style.transform, frame);
  assert.match(roll.style.transform, /rotateX\(0deg\).*rotateY\(0deg\).*rotate\(0deg\)/);
  assert.deepEqual(calls, [["kill", shakeLayer], ["set", shakeLayer, { clearProps: "transform" }]]);
  camera.shake();
  assert.equal(calls.length, 2);

  camera.setEffectsEnabled(true);
  assert.match(roll.style.transform, /rotateX\(8deg\).*rotateY\(-6deg\).*rotate\(4deg\)/);
  camera.shake();
  assert.equal(calls.at(-1)[0], "shake");
});
