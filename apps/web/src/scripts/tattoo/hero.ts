import { Group, PerspectiveCamera, Scene } from 'three';
import { DARK_STUDIO, RenderLoop, bakeStudio, createRenderer, getQuality, precompile } from '@meridian/three-core';
import { buildMachine } from './machine';

/** The "I" of the MIKEY wordmark: a tattoo machine that turns slowly and leans toward the pointer. */
export async function startHeroMachine(slot: HTMLElement) {
  const canvas = slot.querySelector('canvas')!;
  const renderer = createRenderer(canvas, getQuality(), { exposure: 1.1 });
  const scene = new Scene();
  scene.environment = bakeStudio(renderer, DARK_STUDIO);

  const machine = buildMachine({ cable: false });
  machine.position.y = -1.5; // centre the 3-unit body on the origin
  const pivot = new Group().add(machine);
  scene.add(pivot);

  const camera = new PerspectiveCamera(24, 1, 0.1, 30);
  camera.position.set(0, 0, 10);

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lean = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };
  window.addEventListener('pointermove', (e) => {
    const r = slot.getBoundingClientRect();
    target.x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
    target.y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)));
    loop.invalidate();
  });

  const loop = new RenderLoop(
    (dt) => {
      lean.x += (target.x - lean.x) * Math.min(1, dt * 4);
      lean.y += (target.y - lean.y) * Math.min(1, dt * 4);
      if (!still) machine.rotation.y += dt * 0.6;
      pivot.rotation.z = -0.16 - lean.x * 0.35; // the needle swings toward the pointer
      pivot.rotation.x = lean.y * 0.3;
      renderer.render(scene, camera);
      return !still || Math.abs(target.x - lean.x) + Math.abs(target.y - lean.y) > 0.001;
    },
    { target: slot, demand: true },
  );

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = slot;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    loop.invalidate();
  };
  new ResizeObserver(resize).observe(slot);
  resize();
  await precompile(renderer, scene, camera);
  loop.start();
  slot.classList.add('ready');
}
