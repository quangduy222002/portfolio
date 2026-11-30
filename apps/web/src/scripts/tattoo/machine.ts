import {
  CatmullRomCurve3,
  ConeGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  TorusGeometry,
  TubeGeometry,
  Vector3,
} from 'three';

/**
 * A pen-style rotary tattoo machine, built in code, standing upright with the needle tip at the origin and the body
 * along +Y (about 3 units tall). `cable` adds the power cord curling away from the top.
 */
export function buildMachine({ cable = true } = {}) {
  const machine = new Group();
  const body = new MeshStandardMaterial({ color: 0x1b1a1c, metalness: 0.85, roughness: 0.32 });
  const chrome = new MeshStandardMaterial({ color: 0xd9d4cc, metalness: 1, roughness: 0.14 });
  const accent = new MeshStandardMaterial({ color: 0xe2554a, metalness: 0.6, roughness: 0.3 });
  const cartridge = new MeshStandardMaterial({
    color: 0xe9e4dc,
    metalness: 0,
    roughness: 0.25,
    transparent: true,
    opacity: 0.85,
  });
  const ink = new MeshStandardMaterial({ color: 0x0c0c0e, metalness: 0.2, roughness: 0.5 });

  const add = (geometry: ConstructorParameters<typeof Mesh>[0], material: MeshStandardMaterial, y: number) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.y = y;
    machine.add(mesh);
    return mesh;
  };

  add(new CylinderGeometry(0.004, 0.004, 0.18, 6), chrome, 0.09); // needle
  add(new ConeGeometry(0.075, 0.28, 24), cartridge, 0.32).rotation.x = Math.PI; // cartridge tip
  add(new CylinderGeometry(0.15, 0.075, 0.5, 32), cartridge, 0.7);
  add(new CylinderGeometry(0.2, 0.17, 0.75, 40), body, 1.3); // grip
  for (let i = 0; i < 5; i++) add(new TorusGeometry(0.19, 0.018, 8, 40), ink, 1.02 + i * 0.13).rotation.x = Math.PI / 2;
  add(new CylinderGeometry(0.205, 0.205, 0.06, 40), accent, 1.72);
  add(new CylinderGeometry(0.21, 0.2, 1.05, 40), body, 2.27); // motor housing
  add(new CylinderGeometry(0.212, 0.212, 0.03, 40), chrome, 2.05);
  add(new CylinderGeometry(0.17, 0.21, 0.14, 40), chrome, 2.87); // cap
  add(new CylinderGeometry(0.05, 0.05, 0.12, 16), chrome, 3.0); // RCA plug

  if (cable) {
    const curve = new CatmullRomCurve3([
      new Vector3(0, 3.05, 0),
      new Vector3(0.05, 3.5, 0.1),
      new Vector3(0.5, 3.9, 0.3),
      new Vector3(1.3, 3.8, 0.2),
      new Vector3(2.2, 4.4, -0.4),
    ]);
    machine.add(new Mesh(new TubeGeometry(curve, 48, 0.035, 8), ink));
  }
  return machine;
}
