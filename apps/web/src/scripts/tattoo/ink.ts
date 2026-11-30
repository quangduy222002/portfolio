import {
  Color,
  DirectionalLight,
  HemisphereLight,
  LatheGeometry,
  Mesh,
  MeshStandardMaterial,
  NoColorSpace,
  TextureLoader,
  PerspectiveCamera,
  Scene,
  Vector2,
  Vector3,
} from 'three';
import { DARK_STUDIO, RenderLoop, bakeStudio, createRenderer, getQuality, precompile } from '@meridian/three-core';
import { clamp, smoothstep } from '@meridian/three-core/math';
import { buildMachine } from './machine';
import designUrl from '../../assets/tattoo-design/design.png?url';
import design from '../../assets/tattoo-design/tip.json';

/*
 * Scroll inks a tattoo design onto a forearm, with the machine riding the line. scripts/tattoo-design.mjs prepares it
 * from the line art: each pixel of design.png stores coverage (green) and coverage × the moment the needle reaches it
 * (red), so the shader only compares that moment with the scroll: no per-frame uploads.
 */
// Forearm, standing upright: a lathe from wrist (y = 0, bottom) to elbow (y = LENGTH, top), taller than the screen so
// its ends never show.
const LENGTH = 7;
const radiusAt = (y: number) => {
  const s = y / LENGTH;
  return 0.3 + 0.16 * Math.sin(Math.min(1, s * 1.25) * Math.PI * 0.55) - 0.02 * smoothstep(0.85, 1, s);
};
// Where the design sits on the lathe's UVs (u around, v along): centred on the side facing the camera, its width
// wrapping a quarter of the way round and its height running up the arm, in the design's own proportions.
const UH = 0.26;
const VH = (UH * Math.PI * 2 * radiusAt(LENGTH / 2)) / design.aspect / LENGTH;
const RECT = { v0: 0.5 - VH / 2, vh: VH, u0: 0.5 - UH / 2, uh: UH };

export async function startInk(section: HTMLElement) {
  const canvas = section.querySelector('canvas')!;
  const steps = [...section.querySelectorAll<HTMLElement>('[data-step]')];
  const renderer = createRenderer(canvas, getQuality(), { exposure: 1 });
  const scene = new Scene();
  scene.environment = bakeStudio(renderer, DARK_STUDIO);
  scene.add(new HemisphereLight(0xfff1e6, 0x2a2018, 1.4));
  const key = new DirectionalLight(0xffffff, 2.2);
  key.position.set(2, 4, 5);
  scene.add(key);

  const progress = { value: 0 }; // eased scroll progress
  const drawn = { value: 0 }; // drawing time the shader inks up to
  const designTexture = await new TextureLoader().loadAsync(designUrl);
  designTexture.colorSpace = NoColorSpace; // data, not colour
  designTexture.flipY = false; // row 0 = top of the photo, like the UVs below
  const skin = new MeshStandardMaterial({ color: new Color('#c98f6b'), roughness: 0.58, envMapIntensity: 0.25 });
  skin.onBeforeCompile = (shader) => {
    shader.uniforms.uDesign = { value: designTexture };
    shader.uniforms.uProgress = drawn;
    shader.uniforms.uRect = { value: [RECT.v0, RECT.vh, RECT.u0, RECT.uh] };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vArmUv;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvArmUv = uv;');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec2 vArmUv;\nuniform sampler2D uDesign;\nuniform float uProgress;\nuniform vec4 uRect;',
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        float inkAmt = 0.0;
        vec2 d = vec2((vArmUv.x - uRect.z) / uRect.w, 1.0 - (vArmUv.y - uRect.x) / uRect.y); // design x around, y down the arm
        if (d.x > 0.0 && d.x < 1.0 && d.y > 0.0 && d.y < 1.0) {
          vec4 s = texture2D(uDesign, d);
          float when = min(s.r / max(s.g, 0.004), 1.0);
          // Full strength wherever there is ink, softened only across the edge for anti-aliasing.
          inkAmt = smoothstep(0.2, 0.7, s.g) * step(when, uProgress);
        }`,
      )
      // Ink replaces the lit colour, so lights and skin reflections never grey it out: one even black everywhere.
      .replace(
        '#include <opaque_fragment>',
        'outgoingLight = mix(outgoingLight, vec3(0.012, 0.011, 0.014), inkAmt);\n#include <opaque_fragment>',
      );
  };
  const profile = Array.from({ length: 64 }, (_, i) => new Vector2(radiusAt((i / 63) * LENGTH), (i / 63) * LENGTH));
  const arm = new Mesh(new LatheGeometry(profile, 96, Math.PI), skin);
  arm.position.y = -LENGTH * (RECT.v0 + RECT.vh / 2); // design centred on the origin
  scene.add(arm);

  const machine = buildMachine();
  machine.scale.setScalar(0.42);
  scene.add(machine);

  const camera = new PerspectiveCamera(30, 1, 0.1, 40);

  // Needle position on the skin for a drawing time t.
  const tip = new Vector3();
  const aim = new Vector3();
  const UP = new Vector3(0, 1, 0);
  const HOLD = new Vector3(0.45, 0.75, 0);
  const normal = new Vector3();
  const place = (t: number) => {
    const [x, y] = design.tip[Math.min(design.tip.length - 1, Math.floor(t * design.tip.length))]!;
    const v = RECT.v0 + (1 - y) * RECT.vh;
    const u = RECT.u0 + x * RECT.uh;
    const along = v * LENGTH;
    const phi = Math.PI + u * Math.PI * 2;
    const r = radiusAt(along);
    normal.set(Math.sin(phi), 0, Math.cos(phi));
    tip.set(r * normal.x, along, r * normal.z);
    arm.localToWorld(tip);
    normal.applyQuaternion(arm.quaternion);
  };

  let target = 0;
  let back = 1;
  let shown = -1;
  const measure = () => {
    const r = section.getBoundingClientRect();
    target = clamp(-r.top / Math.max(1, r.height - window.innerHeight), 0, 1);
  };

  const loop = new RenderLoop(
    (dt, time) => {
      progress.value += (target - progress.value) * Math.min(1, dt * 6);
      const p = progress.value;
      // 0–8 %: the machine comes in; 8–92 %: inking; 92–100 %: it lifts away and the camera pulls back.
      const draw = smoothstep(0.08, 0.92, p);
      const approach = 1 - smoothstep(0, 0.08, p) + smoothstep(0.92, 1, p);
      place(Math.max(draw, 0.0005));
      const buzz = draw > 0 && draw < 1 ? Math.sin(time * 90) * 0.006 : 0;
      // Held like a pen: the body leans up and to the right of the skin normal, never straight at the camera.
      aim.copy(normal).multiplyScalar(0.55).add(HOLD).normalize();
      machine.quaternion.setFromUnitVectors(UP, aim);
      machine.position.copy(tip).addScaledVector(aim, 0.01 + approach * 2.2 + buzz);
      drawn.value = draw;

      const out = smoothstep(0.9, 1, p);
      camera.position.set(0.3 - draw * 0.3, 0.25, 2.65 + out * 0.25).multiplyScalar(back);
      camera.lookAt(0, back > 1 ? 0.55 : 0, 0); // phones: the design sits in the lower half, under the copy

      const step = draw < 0.2 ? 0 : draw < 0.8 ? 1 : 2; // leaves and bacon, then pan, eggs and flame, then smoke dots
      if (step !== shown) {
        steps.forEach((s, i) => s.classList.toggle('on', i === step));
        shown = step;
      }
      renderer.render(scene, camera);
      return Math.abs(target - progress.value) > 0.0005 || (draw > 0 && draw < 1);
    },
    { target: section, demand: true },
  );
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = 34;
    back = w / h < 0.75 ? 1.9 : 1; // phones: step back so the arm is narrower than the screen
    camera.updateProjectionMatrix();
    loop.invalidate();
  };
  window.addEventListener(
    'scroll',
    () => {
      measure();
      loop.invalidate();
    },
    { passive: true },
  );
  new ResizeObserver(resize).observe(canvas);
  measure();
  resize();
  await precompile(renderer, scene, camera);
  loop.start();
  section.classList.add('ready');
}
