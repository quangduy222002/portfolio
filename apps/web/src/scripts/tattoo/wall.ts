import {
  Color,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  Scene,
  SphereGeometry,
  SpotLight,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  Vector3,
} from 'three';
import { RenderLoop, createRenderer, getQuality, precompile } from '@meridian/three-core';
import { rand32 } from '@meridian/three-core/math';

interface Card {
  src: string;
  href: string;
}

const SHEET = { w: 1, h: 1.3, border: 0.07 }; // a print with a white border, 3:4 photo inside

/**
 * A wall of flash: the works pinned up as prints. A lamp follows the pointer and the prints cast soft shadows on the
 * wall; the print under the pointer lifts and straightens, a tap opens its post.
 */
export async function startWall(stage: HTMLElement) {
  const cards = JSON.parse(stage.dataset.cards ?? '[]') as Card[];
  const canvas = stage.querySelector('canvas')!;
  const quality = getQuality();
  const renderer = createRenderer(canvas, quality, { shadows: quality.tier !== 'low', toneMapping: 0 });
  renderer.shadowMap.autoUpdate = false; // re-rendered only when the lamp or a print moves
  const scene = new Scene();
  scene.background = new Color('#0d0c0b');
  scene.add(new HemisphereLight(0xfff2e6, 0x1a1512, 1.1));

  const lamp = new SpotLight(0xfff1dc, 90, 20, 0.55, 0.8, 1.5);
  lamp.position.set(0, 0, 5);
  lamp.castShadow = renderer.shadowMap.enabled;
  lamp.shadow.mapSize.setScalar(quality.shadowMapSize);
  lamp.shadow.radius = 6;
  lamp.shadow.bias = -0.0005;
  scene.add(lamp, lamp.target);

  const wall = new Mesh(new PlaneGeometry(60, 30), new MeshStandardMaterial({ color: '#2a2521', roughness: 0.95 }));
  wall.receiveShadow = true;
  scene.add(wall);

  // Prints in a loose grid, each a little off straight, as if pinned by hand.
  const rand = rand32(7);
  const paper = new MeshStandardMaterial({ color: '#f4efe6', roughness: 0.9 });
  const pinMat = new MeshStandardMaterial({ color: '#e2554a', roughness: 0.35, metalness: 0.2 });
  const paperGeo = new PlaneGeometry(SHEET.w, SHEET.h);
  const photoGeo = new PlaneGeometry(SHEET.w - SHEET.border * 2, SHEET.h - SHEET.border * 2 - 0.12);
  const pinGeo = new SphereGeometry(0.045, 16, 12);
  const loader = new TextureLoader();
  const prints = cards.map((card) => {
    const g = new Group();
    const sheet = new Mesh(paperGeo, paper);
    sheet.castShadow = true;
    const photo = new Mesh(photoGeo, new MeshStandardMaterial({ color: '#3a332d', roughness: 0.6 }));
    photo.position.set(0, 0.06, 0.002);
    const pin = new Mesh(pinGeo, pinMat);
    pin.position.set(0, SHEET.h / 2 - 0.08, 0.04);
    pin.castShadow = true;
    g.add(sheet, photo, pin);
    g.userData = { href: card.href, tilt: (rand() - 0.5) * 0.16, lift: 0, home: new Vector3() };
    scene.add(g);
    loader.loadAsync(card.src).then((t) => {
      t.colorSpace = SRGBColorSpace;
      // Cover-crop the 3:4 photo into its window.
      const win = (SHEET.w - SHEET.border * 2) / (SHEET.h - SHEET.border * 2 - 0.12);
      const img = t.image.width / t.image.height;
      if (img > win) t.repeat.set(win / img, 1);
      else t.repeat.set(1, img / win);
      t.offset.set((1 - t.repeat.x) / 2, (1 - t.repeat.y) / 2);
      renderer.initTexture(t);
      const m = photo.material as MeshStandardMaterial;
      m.map = t;
      m.color.set('#ffffff');
      m.needsUpdate = true;
      loop.invalidate();
    });
    return g;
  });

  const camera = new PerspectiveCamera(32, 1, 0.1, 60);
  let cols = 8;
  const layout = () => {
    const aspect = stage.clientWidth / stage.clientHeight;
    cols = aspect > 1.7 ? 8 : aspect > 1.1 ? 6 : 4;
    const rows = Math.ceil(prints.length / cols);
    const [gx, gy] = [1.32, 1.6];
    prints.forEach((g, i) => {
      const [c, r] = [i % cols, Math.floor(i / cols)];
      const jitter = ((i * 53) % 17) / 17 - 0.5;
      g.userData.home.set((c - (cols - 1) / 2) * gx + jitter * 0.18, ((rows - 1) / 2 - r) * gy + jitter * 0.12, 0.03);
      g.position.copy(g.userData.home);
    });
    // Fit the whole grid, with a margin.
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    const needW = cols * gx + 0.6;
    const needH = rows * gy + 0.5;
    camera.position.set(0, 0, Math.max(needH / 2 / tan, needW / 2 / (tan * aspect)));
    camera.lookAt(0, 0, 0);
  };

  // Pointer: aims the lamp and picks the print under it.
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ndc = new Vector2(0, 0);
  const aim = new Vector3();
  const aimTarget = new Vector3();
  const raycaster = new Raycaster();
  let hovered: Group | null = null;
  const pick = () => {
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(prints, true)[0]?.object;
    return prints.find((g) => hit && (g === hit || g === hit.parent)) ?? null; // meshes sit one level under a print
  };
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    // The lamp points where the pointer meets the wall.
    const t = -raycaster.ray.origin.z / raycaster.ray.direction.z;
    aimTarget.copy(raycaster.ray.origin).addScaledVector(raycaster.ray.direction, t);
    hovered = pick();
    canvas.style.cursor = hovered ? 'pointer' : 'default';
    loop.invalidate();
  };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', () => {
    hovered = null;
    aimTarget.set(0, 0, 0);
    loop.invalidate();
  });
  let down: { x: number; y: number } | null = null;
  canvas.addEventListener('pointerdown', (e) => (down = { x: e.clientX, y: e.clientY }));
  canvas.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) return;
    onMove(e);
    if (hovered) window.open(hovered.userData.href as string, '_blank', 'noopener');
  });

  const loop = new RenderLoop(
    (dt, time) => {
      let busy = false;
      const k = Math.min(1, dt * 8);
      aim.lerp(aimTarget, k);
      busy ||= aim.distanceToSquared(aimTarget) > 1e-5;
      lamp.target.position.copy(aim);
      lamp.position.set(aim.x * 0.6, aim.y * 0.6 + 0.8, 5);
      for (const g of prints) {
        const u = g.userData as { tilt: number; lift: number; home: Vector3 };
        const goal = g === hovered ? 1 : 0;
        u.lift += (goal - u.lift) * k;
        busy ||= Math.abs(goal - u.lift) > 0.002;
        const sway = still ? 0 : Math.sin(time * 0.9 + u.home.x * 1.7 + u.home.y) * 0.012;
        g.rotation.z = u.tilt * (1 - u.lift) + sway * (1 - u.lift);
        g.rotation.x = -0.12 * u.lift;
        g.position.z = u.home.z + 0.35 * u.lift;
        g.scale.setScalar(1 + 0.08 * u.lift);
      }
      renderer.shadowMap.needsUpdate = true;
      renderer.render(scene, camera);
      return busy || !still; // the gentle sway keeps it running while in view
    },
    { target: stage, demand: true },
  );

  const resize = () => {
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    camera.aspect = stage.clientWidth / stage.clientHeight;
    camera.updateProjectionMatrix();
    layout();
    loop.invalidate();
  };
  new ResizeObserver(resize).observe(stage);
  resize();
  await precompile(renderer, scene, camera);
  loop.start();
  stage.classList.add('ready');
}
