import * as THREE from "three";
import type { SceneVariant } from "@/data/nakshatraData";

export interface BuiltScene {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  root: THREE.Group;
  update: (elapsed: number, pointerX: number, pointerY: number) => void;
  dispose: () => void;
}

const BLUE_PRIMARY = 0x12304a;
const BLUE_HERO = 0x0b1f33;
const ORANGE_ACCENT = 0xf47b20;

function createMaterials() {
  return {
    tankGrey: new THREE.MeshStandardMaterial({
      color: 0xb8c5d2,
      roughness: 0.3,
      metalness: 0.62,
    }),
    tankDark: new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.35,
      metalness: 0.65,
    }),
    navy: new THREE.MeshStandardMaterial({
      color: BLUE_PRIMARY,
      roughness: 0.42,
      metalness: 0.45,
    }),
    channelBlue: new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.34,
      metalness: 0.48,
    }),
    castResinRed: new THREE.MeshStandardMaterial({
      color: 0xd93829,
      roughness: 0.34,
      metalness: 0.2,
    }),
    panelLight: new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.35,
      metalness: 0.4,
    }),
    steelBright: new THREE.MeshStandardMaterial({
      color: 0xdbe4ee,
      roughness: 0.24,
      metalness: 0.78,
    }),
    coreBlack: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.45,
      metalness: 0.65,
    }),
    copper: new THREE.MeshStandardMaterial({
      color: 0xd97736,
      roughness: 0.22,
      metalness: 0.88,
    }),
    porcelain: new THREE.MeshStandardMaterial({
      color: 0x7c2d12,
      roughness: 0.2,
      metalness: 0.14,
    }),
    orangeGlow: new THREE.MeshStandardMaterial({
      color: ORANGE_ACCENT,
      emissive: ORANGE_ACCENT,
      emissiveIntensity: 1.5,
      roughness: 0.15,
      metalness: 0.1,
    }),
    cyanGlow: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.35,
      roughness: 0.15,
      metalness: 0.1,
    }),
    greenGlow: new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x16a34a,
      emissiveIntensity: 0.9,
      roughness: 0.25,
    }),
    yellowWire: new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.35,
    }),
    cadWire: new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
    }),
    conductorWire: new THREE.LineBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.75,
    }),
  };
}

function addStudioLighting(scene: THREE.Scene, isDarkBg: boolean) {
  const hemi = new THREE.HemisphereLight(
    0xdbeafe,
    isDarkBg ? 0x09192b : 0x94a3b8,
    isDarkBg ? 1.15 : 1.35
  );
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xffffff, isDarkBg ? 1.85 : 1.75);
  keyLight.position.set(6, 9, 7);
  scene.add(keyLight);

  const rimCool = new THREE.DirectionalLight(0x38bdf8, isDarkBg ? 1.35 : 0.75);
  rimCool.position.set(-7, 5, -5);
  scene.add(rimCool);

  const warmAccent = new THREE.PointLight(ORANGE_ACCENT, isDarkBg ? 2.4 : 1.2, 14);
  warmAccent.position.set(2.5, 2.1, 2.8);
  scene.add(warmAccent);
}

function addEdgeHighlight(mesh: THREE.Mesh, lineMat: THREE.LineBasicMaterial) {
  const edges = new THREE.EdgesGeometry(mesh.geometry, 25);
  const line = new THREE.LineSegments(edges, lineMat);
  mesh.add(line);
}

function buildOilCooledTransformer(
  mats: ReturnType<typeof createMaterials>,
  spinners: THREE.Object3D[],
  withCadEdges = false
): THREE.Group {
  const g = new THREE.Group();

  // Base skid channels
  for (const zPos of [-0.52, 0.52]) {
    const channel = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.14, 0.16), mats.tankDark);
    channel.position.set(0, -0.92, zPos);
    g.add(channel);
  }

  // Main tank
  const tank = new THREE.Mesh(new THREE.BoxGeometry(1.56, 1.42, 1.18), mats.tankGrey);
  tank.position.set(0, -0.14, 0);
  if (withCadEdges) addEdgeHighlight(tank, mats.cadWire);
  g.add(tank);

  // Stiffener ribs
  for (const xRib of [-0.45, 0, 0.45]) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.35, 1.24), mats.tankDark);
    rib.position.set(xRib, -0.14, 0);
    g.add(rib);
  }

  // Cover flange
  const cover = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.08, 1.32), mats.tankDark);
  cover.position.set(0, 0.61, 0);
  if (withCadEdges) addEdgeHighlight(cover, mats.cadWire);
  g.add(cover);

  // Fine radiator cooling fins (11 thin fins per bank)
  for (const side of [-1, 1]) {
    const bank = new THREE.Group();
    for (let i = -5; i <= 5; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.16, 0.022), mats.steelBright);
      fin.position.set(0, 0, i * 0.095);
      bank.add(fin);
    }
    for (const pipeY of [0.44, -0.44]) {
      const manifold = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 1.04, 12),
        mats.tankGrey
      );
      manifold.rotation.x = Math.PI / 2;
      manifold.position.set(0, pipeY, 0);
      bank.add(manifold);

      const feedPipe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.045, 0.34, 10),
        mats.tankGrey
      );
      feedPipe.rotation.z = Math.PI / 2;
      feedPipe.position.set(-side * 0.22, pipeY, 0);
      bank.add(feedPipe);
    }

    if (side === 1) {
      const fanHousing = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.08, 16),
        mats.navy
      );
      fanHousing.rotation.z = Math.PI / 2;
      fanHousing.position.set(0.25, 0, 0);
      bank.add(fanHousing);

      const fanRotor = new THREE.Group();
      for (let b = 0; b < 4; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.36, 0.065), mats.orangeGlow);
        blade.rotation.x = (b * Math.PI) / 4;
        fanRotor.add(blade);
      }
      fanRotor.position.set(0.3, 0, 0);
      bank.add(fanRotor);
      spinners.push(fanRotor);
    }

    bank.position.set(side * 1.05, -0.15, 0);
    g.add(bank);
  }

  // Conservator tank
  const conservator = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 1.38, 24),
    mats.tankGrey
  );
  conservator.rotation.z = Math.PI / 2;
  conservator.position.set(-0.08, 1.24, -0.3);
  g.add(conservator);

  for (const endX of [-0.77, 0.61]) {
    const capRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.255, 0.255, 0.04, 20),
      mats.tankDark
    );
    capRing.rotation.z = Math.PI / 2;
    capRing.position.set(endX, 1.24, -0.3);
    g.add(capRing);
  }

  const conservatorPlate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.04), mats.navy);
  conservatorPlate.position.set(-0.08, 1.24, -0.06);
  g.add(conservatorPlate);

  for (const sx of [-0.46, 0.28]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.5, 0.065), mats.tankDark);
    strut.position.set(sx, 0.88, -0.3);
    g.add(strut);
  }

  const buchholz = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.45, 10), mats.steelBright);
  buchholz.position.set(0.1, 0.86, -0.15);
  buchholz.rotation.x = 0.45;
  g.add(buchholz);

  const breather = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.2, 12), mats.cyanGlow);
  breather.position.set(-0.62, 0.96, 0.05);
  g.add(breather);

  // 3 HV Ribbed Porcelain Bushings
  for (let i = -1; i <= 1; i++) {
    const bGroup = new THREE.Group();
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.64, 14), mats.porcelain);
    bGroup.add(core);
    for (let s = -2; s <= 2; s++) {
      const shed = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.032, 14), mats.porcelain);
      shed.position.y = s * 0.105;
      bGroup.add(shed);
    }
    const brassCap = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.15, 10), mats.copper);
    brassCap.position.y = 0.38;
    bGroup.add(brassCap);
    bGroup.position.set(i * 0.42, 0.95, 0.22);
    g.add(bGroup);
  }

  const marshallingBox = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 0.16), mats.steelBright);
  marshallingBox.position.set(-0.35, -0.1, 0.65);
  g.add(marshallingBox);

  const ratingPlate = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.03), mats.orangeGlow);
  ratingPlate.position.set(0.35, 0.12, 0.61);
  g.add(ratingPlate);

  return g;
}

function buildDryTypeTransformer(mats: ReturnType<typeof createMaterials>): THREE.Group {
  const g = new THREE.Group();

  for (const zPos of [-0.55, 0.55]) {
    const skid = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 0.14), mats.channelBlue);
    skid.position.set(0, -0.88, zPos);
    g.add(skid);
  }
  for (const xPos of [-0.55, 0.55]) {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 1.65), mats.channelBlue);
    foot.position.set(xPos, -0.96, 0);
    g.add(foot);
  }

  const bottomYoke = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.24, 0.32), mats.coreBlack);
  bottomYoke.position.y = -0.68;
  g.add(bottomYoke);

  const topYoke = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.24, 0.32), mats.coreBlack);
  topYoke.position.y = 0.72;
  g.add(topYoke);

  for (const zPos of [-0.22, 0.22]) {
    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.14, 0.1), mats.channelBlue);
    topBeam.position.set(0, 0.74, zPos);
    g.add(topBeam);
  }

  const phaseColors = [mats.castResinRed, mats.greenGlow, mats.yellowWire];
  for (let i = -1; i <= 1; i++) {
    const x = i * 0.68;
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 1.14, 24), mats.castResinRed);
    coil.position.set(x, 0.02, 0);
    g.add(coil);

    for (const sy of [-0.58, 0.62]) {
      const spacer = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.36), mats.castResinRed);
      spacer.position.set(x, sy, 0);
      g.add(spacer);
    }

    for (const ty of [-0.15, 0.15]) {
      const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 10), mats.steelBright);
      stud.rotation.x = Math.PI / 2;
      stud.position.set(x, ty, 0.33);
      g.add(stud);
    }

    const postIns = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.18, 12), mats.castResinRed);
    postIns.rotation.x = Math.PI / 2;
    postIns.position.set(x, 0.74, 0.34);
    g.add(postIns);

    const jumperCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, 0.74, 0.42),
      new THREE.Vector3(x + 0.1, 0.54, 0.48),
      new THREE.Vector3(x, 0.36, 0.33),
    ]);
    const jumper = new THREE.Mesh(
      new THREE.TubeGeometry(jumperCurve, 12, 0.022, 8, false),
      phaseColors[i + 1]
    );
    g.add(jumper);
  }

  const diag1 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.96, 8), mats.castResinRed);
  diag1.position.set(-0.34, -0.02, 0.37);
  diag1.rotation.z = 0.68;
  g.add(diag1);

  const diag2 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.96, 8), mats.castResinRed);
  diag2.position.set(0.34, -0.02, 0.39);
  diag2.rotation.z = -0.68;
  g.add(diag2);

  for (let f = 0; f < 4; f++) {
    const flag = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.28, 0.025), mats.steelBright);
    flag.position.set(-0.75 + f * 0.5, 0.96, -0.22);
    g.add(flag);
  }

  return g;
}

function buildPowerDistributionPanel(
  mats: ReturnType<typeof createMaterials>,
  pulsing: THREE.Object3D[]
): THREE.Group {
  const g = new THREE.Group();

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.16, 0.98), mats.coreBlack);
  plinth.position.set(0, -0.96, 0);
  g.add(plinth);

  for (let i = 0; i < 4; i++) {
    const bay = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.88, 0.92), mats.navy);
    bay.add(frame);

    const lowerDoor = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.24, 0.05), mats.panelLight);
    lowerDoor.position.set(0, -0.22, 0.46);
    bay.add(lowerDoor);

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, 0.06), mats.coreBlack);
    handle.position.set(0.16, -0.08, 0.5);
    bay.add(handle);

    const meterDoor = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.44, 0.05), mats.tankDark);
    meterDoor.position.set(0, 0.66, 0.46);
    bay.add(meterDoor);

    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.13, 0.02), mats.cyanGlow);
    screen.position.set(-0.12, 0.67, 0.495);
    bay.add(screen);

    const led = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), mats.orangeGlow);
    led.position.set(0.18, 0.67, 0.495);
    bay.add(led);
    pulsing.push(led);

    const mimic = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.04, 0.02), mats.orangeGlow);
    mimic.position.set(0, 0.24, 0.49);
    bay.add(mimic);

    bay.position.set((i - 1.5) * 0.79, 0.04, 0);
    g.add(bay);
  }

  const busChamber = new THREE.Mesh(new THREE.BoxGeometry(3.16, 0.22, 0.52), mats.copper);
  busChamber.position.set(0, 1.09, -0.12);
  g.add(busChamber);

  return g;
}

function buildLoadBreakSwitch(
  mats: ReturnType<typeof createMaterials>,
  animatedBlades: THREE.Object3D[]
): THREE.Group {
  const g = new THREE.Group();

  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.14, 1.35), mats.tankDark);
  basePlate.position.set(0, -0.78, 0);
  g.add(basePlate);

  const rearFrame = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.55, 0.1), mats.navy);
  rearFrame.position.set(0, -0.05, -0.58);
  g.add(rearFrame);

  for (let i = -1; i <= 1; i++) {
    const x = i * 0.72;

    for (const posY of [-0.36, 0.34]) {
      const insGroup = new THREE.Group();
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.44, 12), mats.porcelain);
      post.rotation.x = Math.PI / 2;
      insGroup.add(post);
      for (let s = -1; s <= 1; s++) {
        const shed = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 12), mats.porcelain);
        shed.rotation.x = Math.PI / 2;
        shed.position.z = s * 0.1;
        insGroup.add(shed);
      }
      insGroup.position.set(x, posY, -0.32);
      g.add(insGroup);
    }

    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.22), mats.orangeGlow);
    jaw.position.set(x, 0.38, 0.04);
    g.add(jaw);

    const bladePivot = new THREE.Group();
    bladePivot.position.set(x, -0.36, -0.08);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.78, 0.09), mats.copper);
    blade.position.set(0, 0.38, 0.1);
    bladePivot.add(blade);
    g.add(bladePivot);
    animatedBlades.push(bladePivot);

    const fuseTube = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.56, 14), mats.castResinRed);
    fuseTube.rotation.x = Math.PI / 2;
    fuseTube.position.set(x, -0.58, 0.16);
    g.add(fuseTube);

    for (const fz of [-0.1, 0.42]) {
      const fuseCap = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.07, 12), mats.copper);
      fuseCap.rotation.x = Math.PI / 2;
      fuseCap.position.set(x, -0.58, fz);
      g.add(fuseCap);
    }
  }

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.55, 10), mats.steelBright);
  shaft.rotation.z = Math.PI / 2;
  shaft.position.set(0, -0.36, -0.08);
  g.add(shaft);

  const lever = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.55, 0.08), mats.orangeGlow);
  lever.position.set(1.3, -0.15, 0.08);
  lever.rotation.x = 0.45;
  g.add(lever);

  return g;
}

/**
 * Architectural HV Gantry Portal for Hero Substation Banner
 */
function buildGantryPortal(mats: ReturnType<typeof createMaterials>): THREE.Group {
  const g = new THREE.Group();
  for (const xLeg of [-2.4, 2.4]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.8, 0.14), mats.tankDark);
    col.position.set(xLeg, 0.85, -2.1);
    addEdgeHighlight(col, mats.cadWire);
    g.add(col);
  }
  const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.16, 0.16), mats.tankDark);
  crossBeam.position.set(0, 2.65, -2.1);
  addEdgeHighlight(crossBeam, mats.cadWire);
  g.add(crossBeam);

  // Suspended insulator strings on gantry
  for (const xIns of [-1.2, 0, 1.2]) {
    const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.48, 10), mats.porcelain);
    ins.position.set(xIns, 2.35, -2.1);
    g.add(ins);
  }
  return g;
}

export function buildThreeScene(variant: SceneVariant, width: number, height: number): BuiltScene {
  const isDarkBg = variant === "hero-substation" || variant === "testing-bay";
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(isDarkBg ? BLUE_HERO : 0xf3f5f7);
  if (isDarkBg) {
    scene.fog = new THREE.FogExp2(BLUE_HERO, 0.055);
  }

  const aspect = Math.max(width, 1) / Math.max(height, 1);
  const camera = new THREE.PerspectiveCamera(36, aspect, 0.1, 100);
  const root = new THREE.Group();
  scene.add(root);

  addStudioLighting(scene, isDarkBg);
  const mats = createMaterials();

  const spinners: THREE.Object3D[] = [];
  const pulsing: THREE.Object3D[] = [];
  const blades: THREE.Object3D[] = [];
  const pulses: { mesh: THREE.Mesh; curve: THREE.CatmullRomCurve3; offset: number; speed: number }[] = [];

  let heroParticles: THREE.Points | null = null;
  let particlePositions: Float32Array | null = null;

  // Architectural engineering grid floor
  const grid = new THREE.GridHelper(
    28,
    36,
    isDarkBg ? 0x1e4a6e : 0xcbd5e1,
    isDarkBg ? 0x12304a : 0xdfe2ea
  );
  grid.position.y = -1.04;
  scene.add(grid);

  if (variant === "hero-substation") {
    camera.position.set(5.4, 2.35, 6.8);
    camera.lookAt(1.35, 0.35, -0.35);

    // Subtle dark architectural staging on the right half so white text on left stays super readable
    const bay = new THREE.Group();
    bay.position.set(2.15, 0.02, -0.25);
    root.add(bay);

    // Overhead HV Gantry Portal behind transformer
    const gantry = buildGantryPortal(mats);
    bay.add(gantry);

    // Main Oil-Cooled Power Transformer
    const tx = buildOilCooledTransformer(mats, spinners, true);
    tx.scale.setScalar(1.08);
    tx.position.set(-0.55, 0.02, 0.2);
    bay.add(tx);

    // Compact Power Distribution Panel beside transformer
    const panel = buildPowerDistributionPanel(mats, pulsing);
    panel.scale.setScalar(0.7);
    panel.rotation.y = -0.38;
    panel.position.set(2.0, -0.26, -0.65);
    bay.add(panel);

    // Load Break Switch bay foreground-right
    const lbs = buildLoadBreakSwitch(mats, blades);
    lbs.scale.setScalar(0.55);
    lbs.rotation.y = -0.22;
    lbs.position.set(1.75, -0.56, 1.35);
    bay.add(lbs);

    // Fine catenary HV conductors from Gantry -> Transformer Bushings -> Panel & LBS
    const conductorPaths = [
      [
        new THREE.Vector3(-1.2, 2.12, -2.1),
        new THREE.Vector3(-1.05, 1.55, -0.9),
        new THREE.Vector3(-0.98, 1.38, 0.42),
      ],
      [
        new THREE.Vector3(0, 2.12, -2.1),
        new THREE.Vector3(-0.3, 1.58, -0.9),
        new THREE.Vector3(-0.55, 1.38, 0.42),
      ],
      [
        new THREE.Vector3(1.2, 2.12, -2.1),
        new THREE.Vector3(0.45, 1.55, -0.9),
        new THREE.Vector3(-0.12, 1.38, 0.42),
      ],
      [
        new THREE.Vector3(-0.98, 1.38, 0.42),
        new THREE.Vector3(0.55, 1.45, -0.1),
        new THREE.Vector3(1.85, 0.55, -0.55),
      ],
      [
        new THREE.Vector3(-0.12, 1.38, 0.42),
        new THREE.Vector3(0.85, 0.95, 0.9),
        new THREE.Vector3(1.75, -0.32, 1.28),
      ],
    ];

    conductorPaths.forEach((pts, idx) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
      const line = new THREE.Line(lineGeo, mats.conductorWire);
      bay.add(line);

      // Sleek elongated glowing energy pulse beads
      for (let p = 0; p < 2; p++) {
        const pulse = new THREE.Mesh(
          new THREE.SphereGeometry(0.042, 10, 10),
          idx % 2 === 0 ? mats.orangeGlow : mats.cyanGlow
        );
        bay.add(pulse);
        pulses.push({
          mesh: pulse,
          curve,
          offset: (p * 0.5 + idx * 0.17) % 1,
          speed: 0.38 + (idx % 3) * 0.06,
        });
      }
    });

    // Subtle rising ambient electrical energy particles
    const count = 48;
    particlePositions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 6.5;
      particlePositions[i * 3 + 1] = Math.random() * 3.4 - 0.8;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xf47b20,
      size: 0.055,
      transparent: true,
      opacity: 0.72,
    });
    heroParticles = new THREE.Points(pGeo, pMat);
    bay.add(heroParticles);
  } else if (variant === "oil-cooled") {
    camera.position.set(3.6, 1.95, 4.1);
    camera.lookAt(0, 0.1, 0);

    const tx = buildOilCooledTransformer(mats, spinners);
    tx.scale.setScalar(1.04);
    root.add(tx);
  } else if (variant === "dry-type") {
    camera.position.set(3.65, 1.75, 4.15);
    camera.lookAt(0, 0.02, 0);

    const dryTx = buildDryTypeTransformer(mats);
    dryTx.scale.setScalar(1.02);
    root.add(dryTx);
  } else if (variant === "panel") {
    camera.position.set(3.45, 1.6, 4.1);
    camera.lookAt(0, 0, 0);

    const panel = buildPowerDistributionPanel(mats, pulsing);
    root.add(panel);
  } else if (variant === "lbs") {
    camera.position.set(3.25, 1.6, 3.65);
    camera.lookAt(0, -0.08, 0);

    const lbs = buildLoadBreakSwitch(mats, blades);
    lbs.scale.setScalar(1.02);
    root.add(lbs);
  } else {
    // testing-bay
    camera.position.set(3.65, 1.95, 4.15);
    camera.lookAt(0, 0.05, 0);

    const dryCore = buildDryTypeTransformer(mats);
    dryCore.scale.setScalar(1.0);
    root.add(dryCore);
  }

  const update = (elapsed: number, pointerX: number, pointerY: number) => {
    if (variant === "hero-substation") {
      // Smooth continuous video-like cinematic camera orbit (non-interactive)
      camera.position.x = 5.2 + Math.sin(elapsed * 0.22) * 0.85;
      camera.position.y = 2.25 + Math.cos(elapsed * 0.18) * 0.22;
      camera.position.z = 6.6 + Math.cos(elapsed * 0.22) * 0.7;
      camera.lookAt(1.3, 0.3, -0.35);

      if (heroParticles && particlePositions) {
        const attr = heroParticles.geometry.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < attr.count; i++) {
          let y = attr.getY(i) + 0.008;
          if (y > 2.6) y = -0.8;
          attr.setY(i, y);
        }
        attr.needsUpdate = true;
      }
    } else {
      root.rotation.y = elapsed * 0.38 + pointerX * 0.65;
      root.rotation.x = pointerY * 0.22;
    }

    spinners.forEach((s) => {
      s.rotation.x = elapsed * 5.2;
    });

    pulsing.forEach((p, idx) => {
      const s = 1 + Math.sin(elapsed * 2.6 + idx) * 0.035;
      p.scale.setScalar(s);
    });

    blades.forEach((b) => {
      b.rotation.x = Math.max(0, Math.sin(elapsed * 1.15) * 0.36);
    });

    pulses.forEach((p) => {
      const rawT = elapsed * p.speed + p.offset;
      const t = Math.min(0.9999, Math.max(0, rawT - Math.floor(rawT)));
      const pos = p.curve.getPointAt(t);
      p.mesh.position.copy(pos);
    });
  };

  const dispose = () => {
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
  };

  return { scene, camera, root, update, dispose };
}
