import {
  CylinderGeometry,
  DoubleSide,
  Fog,
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Raycaster,
  Scene,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
} from 'three';
import { RenderLoop, createRenderer, getQuality, precompile } from '@meridian/three-core';

interface Card {
  src: string;
  href: string;
}

const RADIUS = 3.6;
const CARD_H = 1.5;
const GAP = 0.06; // radians between cards

/** A slowly turning ring of tattoo photos. Drag to spin it, tap a photo to open its post. */
export async function startRing(stage: HTMLElement) {
  const cards = JSON.parse(stage.dataset.cards ?? '[]') as Card[];
  const canvas = stage.querySelector('canvas')!;
  const quality = getQuality();
  const renderer = createRenderer(canvas, quality, { toneMapping: 0 });
  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 80);

  const ring = new Group();
  ring.rotation.z = -0.08;
  scene.add(ring);

  // Each card is a curved slice of an open cylinder, so the photos bend with the ring.
  const slice = (Math.PI * 2) / cards.length;
  const geometry = new CylinderGeometry(RADIUS, RADIUS, CARD_H, 12, 1, true, 0, slice - GAP);
  const loader = new TextureLoader();
  const meshes = cards.map((card, i) => {
    const material = new MeshBasicMaterial({ color: 0x1d1b19, side: DoubleSide });
    const mesh = new Mesh(geometry, material);
    mesh.rotation.y = i * slice;
    mesh.userData.href = card.href;
    ring.add(mesh);
    return mesh;
  });

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = stage;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Back the camera off until the whole ring fits across and the cards fit top to bottom.
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    const z = Math.max((RADIUS + 0.4) / (tan * camera.aspect), RADIUS + 1.3 / tan);
    camera.position.set(0, z * 0.3, z); // from slightly above, so the back of the ring shows over the front
    camera.lookAt(0, -0.45, 0);
    camera.updateProjectionMatrix();
    scene.fog = new Fog(0x0d0c0b, z - RADIUS, z + RADIUS * 2.6); // the far side of the ring fades into the page
    loop.invalidate();
  };

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let velocity = still ? 0 : 0.12;
  let dragging = false;
  let moved = 0;
  let lastX = 0;

  const loop = new RenderLoop(
    (dt) => {
      if (!dragging) {
        const cruise = still ? 0 : 0.12;
        velocity += (cruise - velocity) * Math.min(1, dt * 1.5); // a flick eases back to the cruise speed
        ring.rotation.y += velocity * dt;
      }
      renderer.render(scene, camera);
      return !still || dragging || Math.abs(velocity) > 0.001;
    },
    { target: stage, demand: true },
  );

  // Photos stream in after the first frame; the ring is already turning while they arrive.
  cards.forEach((card, i) =>
    loader.loadAsync(card.src).then((texture) => {
      texture.colorSpace = SRGBColorSpace;
      // Crop the photo to the card's shape (cover) instead of squashing it.
      const card = (RADIUS * (slice - GAP)) / CARD_H;
      const photo = texture.image.width / texture.image.height;
      if (photo > card) texture.repeat.set(card / photo, 1);
      else texture.repeat.set(1, photo / card);
      texture.offset.set((1 - texture.repeat.x) / 2, (1 - texture.repeat.y) / 2);
      renderer.initTexture(texture);
      const material = meshes[i]!.material;
      material.map = texture;
      material.color.set(0xffffff);
      material.needsUpdate = true;
      loop.invalidate();
    }),
  );

  // Drag to spin; a short press without movement opens the photo under the pointer.
  const raycaster = new Raycaster();
  const pointer = new Vector2();
  const hit = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    // Only the near side counts: the first hit is always the card facing the viewer.
    return raycaster.intersectObjects(meshes)[0]?.object as Mesh | undefined;
  };
  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    moved = 0;
    lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
    loop.invalidate();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) {
      canvas.style.cursor = hit(e) ? 'pointer' : 'grab';
      return;
    }
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    moved += Math.abs(dx);
    ring.rotation.y += dx * 0.006;
    velocity = dx * 0.4;
    loop.invalidate();
  });
  const release = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    loop.invalidate();
    if (moved < 6 && e.type === 'pointerup') {
      const href = hit(e)?.userData.href as string | undefined;
      if (href) window.open(href, '_blank', 'noopener');
    }
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);

  new ResizeObserver(resize).observe(stage);
  resize();
  await precompile(renderer, scene, camera);
  loop.start();
  stage.classList.add('ready');
}
