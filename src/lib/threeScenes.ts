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
const BLUE_MID = 0x1e4a6e;
const ORANGE_ACCENT = 0xf47b20;
const STEEL_LIGHT = 0xcbd5e1;
const STEEL_MID = 0x64748b;
const STEEL_DARK = 0x334155;
const COPPER = 0xd97736;

function createSharedMaterials() {
  return {
    navy: new THREE.MeshStandardMaterial({ color: BLUE_PRIMARY, roughness: 0.45, metalness: 0.35 }),
    navyLight: new THREE.MeshStandardMaterial({ color: BLUE_MID, roughness: 0.4, metalness: 0.3 }),
    steel: new THREE.MeshStandardMaterial({ color: STEEL_LIGHT, roughness: 0.32, metalness: 0.65 }),
    steelMid: new THREE.MeshStandardMaterial({ color: STEEL_MID, roughness: 0.4, metalness: 0.55 }),
    steelDark: new THREE.MeshStandardMaterial({ color: STEEL_DARK, roughness: 0.5, metalness: 0.5 }),
    copper: new THREE.MeshStandardMaterial({ color: COPPER, roughness: 0.25, metalness: 0.85 }),
    orangeGlow: new THREE.MeshStandardMaterial({
      color: ORANGE_ACCENT,
      emissive: ORANGE_ACCENT,
      emissiveIntensity: 0.75,
      roughness: 0.25,
      metalness: 0.2,
    }),
    porcelain: new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.25, metalness: 0.15 }),
    whiteMat: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4, metalness: 0.1 }),
    cyanGlow: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.7,
      roughness: 0.2,
    }),
    solarPanel: new THREE.MeshStandardMaterial({ color: 0x0f2942, roughness: 0.18, metalness: 0.6 }),
  };
}

function addStandardLighting(scene: THREE.Scene, isDarkBg: boolean) {
  const ambient = new THREE.AmbientLight(0xffffff, isDarkBg ? 0.9 : 1.05);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffffff, isDarkBg ? 1.55 : 1.35);
  keyLight.position.set(6, 9, 7);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x93c5fd, isDarkBg ? 0.65 : 0.45);
  fillLight.position.set(-6, 4, -5);
  scene.add(fillLight);

  const orangeRim = new THREE.PointLight(ORANGE_ACCENT, isDarkBg ? 2.2 : 1.1, 18);
  orangeRim.position.set(3.5, 2.5, 3.5);
  scene.add(orangeRim);
}

function createTransformerAssembly(mats: ReturnType<typeof createSharedMaterials>, scale = 1): THREE.Group {
  const g = new THREE.Group();

  // Base skid
  const skid = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 1.8), mats.navy);
  skid.position.y = -0.95;
  g.add(skid);

  // Main tank
  const tank = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.5, 1.25), mats.steelMid);
  tank.position.y = -0.15;
  g.add(tank);

  // Top cover flange
  const cover = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.08, 1.36), mats.navy);
  cover.position.y = 0.64;
  g.add(cover);

  // Cooling radiator fin banks on left & right
  for (const side of [-1, 1]) {
    for (let i = -3; i <= 3; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.15, 0.045), mats.steel);
      fin.position.set(side * 1.03, -0.18, i * 0.14);
      g.add(fin);
    }
    const headerTop = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.98, 10), mats.steelDark);
    headerTop.rotation.x = Math.PI / 2;
    headerTop.position.set(side * 1.03, 0.36, 0);
    g.add(headerTop);
  }

  // Conservator tank
  const conservator = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.35, 18), mats.steel);
  conservator.rotation.z = Math.PI / 2;
  conservator.position.set(-0.1, 1.18, -0.32);
  g.add(conservator);

  // Conservator brackets
  for (const xPos of [-0.45, 0.25]) {
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.45, 0.08), mats.navy);
    bracket.position.set(xPos, 0.88, -0.32);
    g.add(bracket);
  }

  // 3 HV Porcelain Bushings with copper caps
  for (let i = -1; i <= 1; i++) {
    const bushingGroup = new THREE.Group();
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.68, 12), mats.porcelain);
    bushingGroup.add(stem);
    for (let s = -2; s <= 2; s++) {
      const shed = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.035, 12), mats.porcelain);
      shed.position.y = s * 0.11;
      bushingGroup.add(shed);
    }
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.14, 10), mats.copper);
    cap.position.y = 0.4;
    bushingGroup.add(cap);
    bushingGroup.position.set(i * 0.45, 0.95, 0.25);
    g.add(bushingGroup);
  }

  // Nameplate accent
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.22, 0.02), mats.orangeGlow);
  plate.position.set(0, 0.05, 0.64);
  g.add(plate);

  g.scale.setScalar(scale);
  return g;
}

function createTransmissionTower(mats: ReturnType<typeof createSharedMaterials>, height = 3.2): THREE.Group {
  const g = new THREE.Group();
  const baseMat = mats.steelMid;
  const legGeo = new THREE.CylinderGeometry(0.04, 0.075, height, 6);
  const offsets = [
    [-0.36, -0.36],
    [0.36, -0.36],
    [-0.36, 0.36],
    [0.36, 0.36],
  ];
  offsets.forEach(([ox, oz]) => {
    const leg = new THREE.Mesh(legGeo, baseMat);
    leg.position.set(ox * 0.65, height / 2, oz * 0.65);
    leg.rotation.z = ox * 0.16;
    leg.rotation.x = -oz * 0.16;
    g.add(leg);
  });

  // Cross arms
  for (const armY of [height * 0.68, height * 0.88]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 0.08), mats.steel);
    arm.position.y = armY;
    g.add(arm);
  }
  return g;
}

export function buildThreeScene(variant: SceneVariant, width: number, height: number): BuiltScene {
  const isDarkBg =
    variant === "hero-grid" ||
    variant === "coil-winding" ||
    variant === "utility-substation" ||
    variant === "renewable-solar";

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(isDarkBg ? BLUE_PRIMARY : 0xf3f5f7);

  const aspect = Math.max(width, 1) / Math.max(height, 1);
  const camera = new THREE.PerspectiveCamera(40, aspect, 0.1, 100);
  const root = new THREE.Group();
  scene.add(root);

  addStandardLighting(scene, isDarkBg);
  const mats = createSharedMaterials();

  const animatedPulses: { mesh: THREE.Mesh; curve: THREE.CatmullRomCurve3; offset: number; speed: number }[] = [];
  const spinners: THREE.Object3D[] = [];
  const pulsingRings: THREE.Mesh[] = [];

  // Subtle architectural grid base
  const gridColor1 = isDarkBg ? 0x1e4a6e : 0xcbd5e1;
  const gridColor2 = isDarkBg ? 0x173a58 : 0xdfe2ea;
  const grid = new THREE.GridHelper(18, 22, gridColor1, gridColor2);
  grid.position.y = -1.1;
  scene.add(grid);

  if (variant === "hero-grid") {
    camera.position.set(4.8, 2.9, 7.6);
    camera.lookAt(1.1, 0.3, 0);

    // Push substation slightly to right so left-aligned hero text stays super readable
    const stationGroup = new THREE.Group();
    stationGroup.position.set(1.75, 0, -0.35);
    root.add(stationGroup);

    const mainTx = createTransformerAssembly(mats, 1.18);
    mainTx.position.set(-0.4, 0.05, 0.4);
    stationGroup.add(mainTx);

    const tower1 = createTransmissionTower(mats, 3.6);
    tower1.position.set(2.4, -1.1, -1.3);
    stationGroup.add(tower1);

    const tower2 = createTransmissionTower(mats, 3.6);
    tower2.position.set(-2.6, -1.1, -1.8);
    stationGroup.add(tower2);

    // Transmission catenary lines + animated orange energy pulses
    const cableMat = new THREE.LineBasicMaterial({ color: 0x64748b });
    const wireOffsets = [
      [new THREE.Vector3(-2.6, 1.95, -1.8), new THREE.Vector3(-0.3, 1.25, 0.65), new THREE.Vector3(2.4, 1.95, -1.3)],
      [new THREE.Vector3(-2.6, 1.35, -1.8), new THREE.Vector3(0.0, 1.15, 0.65), new THREE.Vector3(2.4, 1.35, -1.3)],
      [new THREE.Vector3(-0.4, 1.35, 0.65), new THREE.Vector3(0.9, 1.0, 1.4), new THREE.Vector3(2.3, 0.6, 1.8)],
    ];

    wireOffsets.forEach((pts, idx) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(36));
      const line = new THREE.Line(geo, cableMat);
      stationGroup.add(line);

      for (let p = 0; p < 2; p++) {
        const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), mats.orangeGlow);
        stationGroup.add(pulse);
        animatedPulses.push({
          mesh: pulse,
          curve,
          offset: (p * 0.5 + idx * 0.23) % 1,
          speed: 0.24 + idx * 0.04,
        });
      }
    });

    // Switchgear shelter block next to transformer
    const shelter = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.25, 1.1), mats.navyLight);
    shelter.position.set(2.1, -0.45, 1.1);
    stationGroup.add(shelter);

    const shelterStripe = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.08, 1.12), mats.orangeGlow);
    shelterStripe.position.set(2.1, 0.05, 1.1);
    stationGroup.add(shelterStripe);
  } else if (variant === "transformer") {
    camera.position.set(3.4, 2.0, 3.8);
    camera.lookAt(0, 0.1, 0);

    const tx = createTransformerAssembly(mats, 1.15);
    root.add(tx);

    // Animated flux halo around bushings
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.02, 10, 40), mats.orangeGlow);
    halo.rotation.x = Math.PI / 2;
    halo.position.set(0, 1.25, 0.25);
    root.add(halo);
    pulsingRings.push(halo);
  } else if (variant === "switchgear") {
    camera.position.set(3.5, 1.8, 4.1);
    camera.lookAt(0, 0, 0);

    for (let i = 0; i < 4; i++) {
      const bay = new THREE.Group();
      const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.76, 2.0, 0.95), mats.navy);
      bay.add(cabinet);

      // Front door recess
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.35, 0.05), mats.steel);
      door.position.set(0, -0.15, 0.48);
      bay.add(door);

      // LV instrument compartment
      const lvDoor = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.06), mats.steelMid);
      lvDoor.position.set(0, 0.72, 0.48);
      bay.add(lvDoor);

      // Glowing numerical relay indicator
      const relay = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.02), mats.cyanGlow);
      relay.position.set(-0.14, 0.72, 0.52);
      bay.add(relay);

      const led = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), mats.orangeGlow);
      led.position.set(0.18, 0.72, 0.52);
      bay.add(led);
      pulsingRings.push(led);

      // Mimic busbar strip
      const mimic = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.035, 0.02), mats.orangeGlow);
      mimic.position.set(0, 0.25, 0.51);
      bay.add(mimic);

      bay.position.set((i - 1.5) * 0.82, -0.08, 0);
      root.add(bay);
    }

    // Top busbar trunk
    const busChamber = new THREE.Mesh(new THREE.BoxGeometry(3.26, 0.26, 0.55), mats.copper);
    busChamber.position.set(0, 1.05, -0.12);
    root.add(busChamber);
  } else if (variant === "substation") {
    camera.position.set(3.8, 2.1, 4.2);
    camera.lookAt(0, -0.1, 0);

    // Base skid frame
    const skid = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.18, 1.8), mats.steelDark);
    skid.position.y = -0.95;
    root.add(skid);

    // Main unitized enclosure
    const body = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.45, 1.55), mats.steel);
    body.position.y = -0.14;
    root.add(body);

    // Roof overhang
    const roof = new THREE.Mesh(new THREE.BoxGeometry(3.36, 0.1, 1.72), mats.navy);
    roof.position.y = 0.62;
    root.add(roof);

    // Orange brand trim
    const trim = new THREE.Mesh(new THREE.BoxGeometry(3.24, 0.07, 1.58), mats.orangeGlow);
    trim.position.y = 0.42;
    root.add(trim);

    // Louvers on transformer bay (center)
    for (let l = 0; l < 6; l++) {
      const louver = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.04, 0.04), mats.navy);
      louver.position.set(0, -0.5 + l * 0.14, 0.78);
      root.add(louver);
    }

    // HV & LV compartment doors
    for (const xSide of [-1.08, 1.08]) {
      const panelDoor = new THREE.Mesh(new THREE.BoxGeometry(0.78, 1.15, 0.04), mats.navyLight);
      panelDoor.position.set(xSide, -0.2, 0.78);
      root.add(panelDoor);
    }
  } else if (variant === "busduct") {
    camera.position.set(3.1, 1.85, 3.6);
    camera.lookAt(0, 0, 0);

    // Outer cutaway enclosure
    const housingBottom = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 1.15), mats.steel);
    housingBottom.position.y = -0.45;
    root.add(housingBottom);

    const housingBack = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.9, 0.1), mats.navy);
    housingBack.position.set(0, 0, -0.52);
    root.add(housingBack);

    // Flange collars
    for (const xPos of [-1.55, 0, 1.55]) {
      const flange = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.05, 1.25), mats.steelMid);
      flange.position.set(xPos, 0, 0);
      root.add(flange);
    }

    // 4 Parallel Copper Phase Busbars (R, Y, B, N)
    const barZ = [-0.3, -0.1, 0.1, 0.3];
    barZ.forEach((z, idx) => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.52, 0.06), mats.copper);
      bar.position.set(0, 0, z);
      root.add(bar);

      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.6, 0.28, z),
        new THREE.Vector3(0, 0.28, z),
        new THREE.Vector3(1.6, 0.28, z),
      ]);
      const pulse = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.07), mats.orangeGlow);
      root.add(pulse);
      animatedPulses.push({ mesh: pulse, curve, offset: idx * 0.22, speed: 0.42 });
    });
  } else if (variant === "cable-tray") {
    camera.position.set(3.2, 2.2, 3.6);
    camera.lookAt(0, -0.1, 0);

    // Two-tier galvanized ladder tray
    for (const tierY of [-0.45, 0.35]) {
      for (const railZ of [-0.52, 0.52]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.18, 0.06), mats.steel);
        rail.position.set(0, tierY, railZ);
        root.add(rail);
      }
      for (let r = -4; r <= 4; r++) {
        const rung = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 1.04), mats.steelMid);
        rung.position.set(r * 0.38, tierY - 0.05, 0);
        root.add(rung);
      }
    }

    // Support vertical struts
    for (const sx of [-1.2, 1.2]) {
      for (const sz of [-0.58, 0.58]) {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.5, 0.08), mats.navy);
        strut.position.set(sx, -0.1, sz);
        root.add(strut);
      }
    }

    // Power cables running on trays
    const cableColors = [mats.navy, mats.orangeGlow, mats.steelDark, mats.copper];
    cableColors.forEach((mat, i) => {
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3.35, 10), mat);
      cable.rotation.z = Math.PI / 2;
      cable.position.set(0, i < 2 ? 0.42 : -0.38, (i % 2 === 0 ? -0.18 : 0.18));
      root.add(cable);
    });
  } else if (variant === "coil-winding") {
    camera.position.set(3.5, 2.1, 4.1);
    camera.lookAt(0, 0.1, 0);

    // 3-Limb CRGO Core Frame
    const bottomYoke = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.32, 0.42), mats.steelDark);
    bottomYoke.position.y = -0.75;
    root.add(bottomYoke);

    const topYoke = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.32, 0.42), mats.steelDark);
    topYoke.position.y = 0.85;
    root.add(topYoke);

    for (let i = -1; i <= 1; i++) {
      const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.5, 16), mats.steelMid);
      limb.position.set(i * 0.88, 0.05, 0);
      root.add(limb);

      // Helical Copper Coil
      const coilGroup = new THREE.Group();
      for (let w = -4; w <= 4; w++) {
        const turn = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.045, 10, 24), mats.copper);
        turn.rotation.x = Math.PI / 2;
        turn.position.y = w * 0.11;
        coilGroup.add(turn);
      }
      coilGroup.position.set(i * 0.88, 0.05, 0);
      root.add(coilGroup);
      spinners.push(coilGroup);
    }

    // Active HV Testing Probe Ring
    const testRing = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.025, 10, 48), mats.orangeGlow);
    testRing.rotation.x = Math.PI / 2;
    testRing.position.y = 0.05;
    root.add(testRing);
    pulsingRings.push(testRing);
  } else if (variant === "renewable-solar") {
    camera.position.set(3.8, 2.4, 4.2);
    camera.lookAt(0, 0, 0);

    // Tilted Solar PV Arrays
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 2; col++) {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 0.85), mats.solarPanel);
        panel.rotation.x = 0.42;
        panel.position.set(-0.9 + col * 1.35, -0.3 + row * 0.15, -0.95 + row * 1.05);
        root.add(panel);
      }
    }

    // Skid Inverter-Duty Transformer on right
    const invTx = createTransformerAssembly(mats, 0.72);
    invTx.position.set(1.25, -0.25, 0.6);
    root.add(invTx);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.9, -0.2, 0.1),
      new THREE.Vector3(0.2, -0.3, 0.4),
      new THREE.Vector3(1.25, 0.35, 0.6),
    ]);
    const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), mats.orangeGlow);
    root.add(pulse);
    animatedPulses.push({ mesh: pulse, curve, offset: 0, speed: 0.45 });
  } else if (variant === "utility-substation" || variant === "epc-grid") {
    camera.position.set(4.0, 2.3, 4.5);
    camera.lookAt(0, 0, 0);

    const tx = createTransformerAssembly(mats, 0.9);
    tx.position.set(-0.75, -0.1, 0);
    root.add(tx);

    const tower = createTransmissionTower(mats, 2.7);
    tower.position.set(1.35, -1.1, -0.3);
    root.add(tower);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.75, 1.0, 0.2),
      new THREE.Vector3(0.3, 1.2, -0.1),
      new THREE.Vector3(1.35, 1.2, -0.3),
    ]);
    const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(24));
    root.add(new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0x64748b })));

    const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), mats.orangeGlow);
    root.add(pulse);
    animatedPulses.push({ mesh: pulse, curve, offset: 0, speed: 0.35 });
  } else {
    // industrial-plant or urban-infrastructure
    camera.position.set(3.8, 2.2, 4.2);
    camera.lookAt(0, 0, 0);

    const building = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.45, 1.35), mats.navy);
    building.position.set(-0.85, -0.35, -0.2);
    root.add(building);

    const roofLine = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 1.4), mats.orangeGlow);
    roofLine.position.set(-0.85, 0.42, -0.2);
    root.add(roofLine);

    const tx = createTransformerAssembly(mats, 0.72);
    tx.position.set(1.1, -0.3, 0.3);
    root.add(tx);

    const busLink = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.16, 0.22), mats.copper);
    busLink.position.set(0.2, 0.1, 0.15);
    root.add(busLink);
  }

  const update = (elapsed: number, pointerX: number, pointerY: number) => {
    const baseAutoY = variant === "hero-grid" ? Math.sin(elapsed * 0.28) * 0.09 : elapsed * 0.32;
    root.rotation.y = baseAutoY + pointerX * 0.45;
    root.rotation.x = pointerY * 0.18;

    spinners.forEach((s, idx) => {
      s.rotation.y = elapsed * (0.7 + idx * 0.15);
    });

    pulsingRings.forEach((r, idx) => {
      const scale = 1 + Math.sin(elapsed * 2.4 + idx) * 0.06;
      r.scale.setScalar(scale);
    });

    animatedPulses.forEach((p) => {
      const rawT = elapsed * p.speed + p.offset;
      const t = Math.min(0.9999, Math.max(0, rawT - Math.floor(rawT)));
      const pos = p.curve.getPointAt(t);
      p.mesh.position.copy(pos);
    });
  };

  const dispose = () => {
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Line) {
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
