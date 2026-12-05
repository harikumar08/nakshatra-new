import * as THREE from "three";
import type { SceneVariant } from "@/data/nakshatraData";

export interface BuiltScene {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  root: THREE.Group;
  update: (elapsed: number, pointerX: number, pointerY: number) => void;
  dispose: () => void;
}

const BLUE_HERO = 0x0b1f33;

interface ProceduralTextures {
  concreteMap: THREE.CanvasTexture;
  concreteBump: THREE.CanvasTexture;
  brushedSteelMap: THREE.CanvasTexture;
  galvMap: THREE.CanvasTexture;
  louverMap: THREE.CanvasTexture;
  gaugeMap: THREE.CanvasTexture;
  nameplateMap: THREE.CanvasTexture;
  warningMap: THREE.CanvasTexture;
  hazardMap: THREE.CanvasTexture;
  meterPanelRightMap: THREE.CanvasTexture;
  annunciatorMap: THREE.CanvasTexture;
  lbsStatusMap: THREE.CanvasTexture;
  studioBgMap: THREE.CanvasTexture;
  disposeAll: () => void;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  return [c, ctx];
}

function createProceduralTextures(): ProceduralTextures {
  const created: THREE.CanvasTexture[] = [];
  const reg = (c: HTMLCanvasElement, srgb = true) => {
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.needsUpdate = true;
    created.push(tex);
    return tex;
  };

  // 1. Poured concrete albedo + bump
  const [cConc, ctxConc] = makeCanvas(256, 256);
  ctxConc.fillStyle = "#d4d9df";
  ctxConc.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4800; i++) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    const v = 192 + ((i * 29) % 38);
    ctxConc.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    ctxConc.fillRect(x, y, 2, 2);
  }
  const concreteMap = reg(cConc);

  const [cBump, ctxBump] = makeCanvas(256, 256);
  ctxBump.fillStyle = "#808080";
  ctxBump.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3600; i++) {
    const x = (i * 53) % 256;
    const y = (i * 97) % 256;
    const v = 95 + ((i * 41) % 65);
    ctxBump.fillStyle = `rgb(${v},${v},${v})`;
    ctxBump.fillRect(x, y, 2, 2);
  }
  const concreteBump = reg(cBump, false);

  // 2. Brushed industrial steel
  const [cSteel, ctxSteel] = makeCanvas(256, 256);
  ctxSteel.fillStyle = "#c0c7ce";
  ctxSteel.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const shade = 182 + ((y * 17) % 18);
    ctxSteel.fillStyle = `rgb(${shade},${shade + 3},${shade + 6})`;
    ctxSteel.fillRect(0, y, 256, 1);
  }
  const brushedSteelMap = reg(cSteel);

  // 3. Spangled galvanized zinc crystal texture
  const [cGalv, ctxGalv] = makeCanvas(256, 256);
  ctxGalv.fillStyle = "#b0b9c2";
  ctxGalv.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 340; i++) {
    const x = (i * 61) % 256;
    const y = (i * 89) % 256;
    const v = 156 + ((i * 23) % 52);
    ctxGalv.fillStyle = `rgb(${v},${v + 4},${v + 8})`;
    ctxGalv.beginPath();
    ctxGalv.moveTo(x, y);
    ctxGalv.lineTo(x + 12, y + 4);
    ctxGalv.lineTo(x + 6, y + 14);
    ctxGalv.closePath();
    ctxGalv.fill();
  }
  const galvMap = reg(cGalv);

  // 4. Stamped Louver Slots texture (for Panel doors)
  const [cLouv, ctxLouv] = makeCanvas(128, 64);
  ctxLouv.fillStyle = "#bfc6ce";
  ctxLouv.fillRect(0, 0, 128, 64);
  for (let row = 0; row < 5; row++) {
    ctxLouv.fillStyle = "#475569";
    ctxLouv.fillRect(10, 8 + row * 11, 108, 4);
    ctxLouv.fillStyle = "#e2e8f0";
    ctxLouv.fillRect(10, 12 + row * 11, 108, 2);
  }
  const louverMap = reg(cLouv);

  // 5. Oil level dial gauge
  const [cGauge, ctxGauge] = makeCanvas(128, 128);
  ctxGauge.fillStyle = "#f8fafc";
  ctxGauge.beginPath();
  ctxGauge.arc(64, 64, 60, 0, Math.PI * 2);
  ctxGauge.fill();
  ctxGauge.strokeStyle = "#334155";
  ctxGauge.lineWidth = 4;
  ctxGauge.stroke();
  for (let a = -2.2; a <= 2.2; a += 0.44) {
    ctxGauge.beginPath();
    ctxGauge.moveTo(64 + Math.sin(a) * 40, 64 - Math.cos(a) * 40);
    ctxGauge.lineTo(64 + Math.sin(a) * 52, 64 - Math.cos(a) * 52);
    ctxGauge.lineWidth = 2.5;
    ctxGauge.strokeStyle = a > 1.2 ? "#dc2626" : "#334155";
    ctxGauge.stroke();
  }
  ctxGauge.beginPath();
  ctxGauge.moveTo(64, 64);
  ctxGauge.lineTo(86, 38);
  ctxGauge.lineWidth = 3;
  ctxGauge.strokeStyle = "#1e293b";
  ctxGauge.stroke();
  const gaugeMap = reg(cGauge);

  // 6. Detailed Engraved Rating Nameplate
  const [cPlate, ctxPlate] = makeCanvas(256, 320);
  ctxPlate.fillStyle = "#e5e9ee";
  ctxPlate.fillRect(0, 0, 256, 320);
  ctxPlate.strokeStyle = "#475569";
  ctxPlate.lineWidth = 5;
  ctxPlate.strokeRect(8, 8, 240, 304);
  ctxPlate.fillStyle = "#334155";
  ctxPlate.fillRect(18, 18, 220, 30);
  ctxPlate.fillStyle = "#ffffff";
  ctxPlate.font = "bold 14px sans-serif";
  ctxPlate.fillText("DRY TYPE TRANSFORMER", 40, 38);
  ctxPlate.fillStyle = "#475569";
  for (let row = 0; row < 9; row++) {
    ctxPlate.fillRect(24, 64 + row * 26, 208, 2);
    ctxPlate.fillRect(24, 72 + row * 26, 86, 6);
    ctxPlate.fillRect(128, 72 + row * 26, 94, 6);
  }
  const nameplateMap = reg(cPlate);

  // 7. Red/White WARNING label
  const [cWarn, ctxWarn] = makeCanvas(128, 96);
  ctxWarn.fillStyle = "#ffffff";
  ctxWarn.fillRect(0, 0, 128, 96);
  ctxWarn.fillStyle = "#dc2626";
  ctxWarn.fillRect(4, 4, 120, 26);
  ctxWarn.fillStyle = "#ffffff";
  ctxWarn.font = "bold 14px sans-serif";
  ctxWarn.fillText("WARNING", 28, 22);
  ctxWarn.fillStyle = "#1e293b";
  ctxWarn.fillRect(12, 42, 104, 6);
  ctxWarn.fillRect(12, 56, 86, 6);
  ctxWarn.fillRect(12, 70, 96, 6);
  const warningMap = reg(cWarn);

  // 8. Yellow High Voltage Hazard Triangle
  const [cHaz, ctxHaz] = makeCanvas(128, 128);
  ctxHaz.fillStyle = "#facc15";
  ctxHaz.fillRect(0, 0, 128, 128);
  ctxHaz.strokeStyle = "#17212b";
  ctxHaz.lineWidth = 8;
  ctxHaz.beginPath();
  ctxHaz.moveTo(64, 14);
  ctxHaz.lineTo(114, 108);
  ctxHaz.lineTo(14, 108);
  ctxHaz.closePath();
  ctxHaz.stroke();
  ctxHaz.fillStyle = "#17212b";
  ctxHaz.beginPath();
  ctxHaz.moveTo(68, 36);
  ctxHaz.lineTo(50, 72);
  ctxHaz.lineTo(66, 72);
  ctxHaz.lineTo(56, 100);
  ctxHaz.lineTo(80, 62);
  ctxHaz.lineTo(64, 62);
  ctxHaz.closePath();
  ctxHaz.fill();
  const hazardMap = reg(cHaz);

  // 9. Right Bay Metering Panel Texture (3 white analog + 3 red/green LED controllers + knobs + e-stop)
  const [cMeter, ctxMeter] = makeCanvas(256, 256);
  ctxMeter.fillStyle = "#c0c7ce";
  ctxMeter.fillRect(0, 0, 256, 256);
  // 3 top white square analog meters
  for (let i = 0; i < 3; i++) {
    const x = 22 + i * 74;
    ctxMeter.fillStyle = "#1e293b";
    ctxMeter.fillRect(x, 22, 62, 56);
    ctxMeter.fillStyle = "#f8fafc";
    ctxMeter.fillRect(x + 4, 26, 54, 48);
    ctxMeter.strokeStyle = "#334155";
    ctxMeter.lineWidth = 2;
    ctxMeter.beginPath();
    ctxMeter.arc(x + 31, 64, 22, Math.PI, 0);
    ctxMeter.stroke();
    ctxMeter.beginPath();
    ctxMeter.moveTo(x + 31, 64);
    ctxMeter.lineTo(x + 42, 42);
    ctxMeter.stroke();
  }
  // 3 digital LED displays
  for (let i = 0; i < 3; i++) {
    const x = 22 + i * 74;
    ctxMeter.fillStyle = "#0f172a";
    ctxMeter.fillRect(x, 96, 62, 48);
    ctxMeter.fillStyle = "#ef4444";
    ctxMeter.font = "bold 14px monospace";
    ctxMeter.fillText("415V", x + 12, 118);
    ctxMeter.fillStyle = "#22c55e";
    ctxMeter.font = "bold 12px monospace";
    ctxMeter.fillText("630A", x + 14, 136);
  }
  // 2 rotary selectors + 1 red e-stop
  for (let i = 0; i < 2; i++) {
    ctxMeter.fillStyle = "#1e293b";
    ctxMeter.beginPath();
    ctxMeter.arc(54 + i * 74, 184, 16, 0, Math.PI * 2);
    ctxMeter.fill();
  }
  ctxMeter.fillStyle = "#dc2626";
  ctxMeter.beginPath();
  ctxMeter.arc(202, 184, 18, 0, Math.PI * 2);
  ctxMeter.fill();
  const meterPanelRightMap = reg(cMeter);

  // 10. Center Bay Relay / Annunciator Module
  const [cAnn, ctxAnn] = makeCanvas(256, 128);
  ctxAnn.fillStyle = "#94a3b8";
  ctxAnn.fillRect(0, 0, 256, 128);
  ctxAnn.fillStyle = "#1e293b";
  ctxAnn.fillRect(14, 14, 228, 100);
  ctxAnn.fillStyle = "#334155";
  ctxAnn.fillRect(26, 26, 92, 76);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      ctxAnn.fillStyle = (r + c) % 2 === 0 ? "#22c55e" : "#f59e0b";
      ctxAnn.fillRect(136 + c * 32, 30 + r * 24, 22, 14);
    }
  }
  const annunciatorMap = reg(cAnn);

  // 11. LBS Status Plate
  const [cLbs, ctxLbs] = makeCanvas(256, 128);
  ctxLbs.fillStyle = "#e2e8f0";
  ctxLbs.fillRect(0, 0, 256, 128);
  ctxLbs.fillStyle = "#1e293b";
  ctxLbs.fillRect(10, 10, 80, 108);
  ctxLbs.fillStyle = "#ffffff";
  ctxLbs.font = "bold 20px sans-serif";
  ctxLbs.fillText("ON", 34, 48);
  ctxLbs.fillText("OFF", 30, 96);
  ctxLbs.fillStyle = "#1e293b";
  ctxLbs.fillRect(104, 10, 142, 108);
  ctxLbs.fillStyle = "#ffffff";
  ctxLbs.font = "bold 14px sans-serif";
  ctxLbs.fillText("SPRING CHARGED", 112, 42);
  ctxLbs.fillStyle = "#22c55e";
  ctxLbs.fillRect(120, 62, 48, 28);
  ctxLbs.fillStyle = "#dc2626";
  ctxLbs.fillRect(180, 62, 48, 28);
  const lbsStatusMap = reg(cLbs);

  // 12. Bright Sunlit Architectural Industrial Hall Studio Backdrop
  const [cBg, ctxBg] = makeCanvas(512, 512);
  const grad = ctxBg.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#eef2f6");
  grad.addColorStop(0.55, "#f8fafc");
  grad.addColorStop(0.7, "#eef1f5");
  grad.addColorStop(1, "#e2e6ec");
  ctxBg.fillStyle = grad;
  ctxBg.fillRect(0, 0, 512, 512);
  // Subtle sunlit industrial hall columns & skylight windows in background blur
  ctxBg.fillStyle = "rgba(255,255,255,0.65)";
  for (let wx = 40; wx < 480; wx += 110) {
    ctxBg.fillRect(wx, 70, 72, 150);
  }
  ctxBg.fillStyle = "rgba(203,213,225,0.28)";
  for (let cx = 18; cx < 500; cx += 110) {
    ctxBg.fillRect(cx, 0, 18, 355);
  }
  const studioBgMap = reg(cBg);

  return {
    concreteMap,
    concreteBump,
    brushedSteelMap,
    galvMap,
    louverMap,
    gaugeMap,
    nameplateMap,
    warningMap,
    hazardMap,
    meterPanelRightMap,
    annunciatorMap,
    lbsStatusMap,
    studioBgMap,
    disposeAll: () => created.forEach((t) => t.dispose()),
  };
}

function createMaterials(tex: ProceduralTextures) {
  return {
    gunmetal: new THREE.MeshStandardMaterial({
      color: 0x55616d,
      roughness: 0.36,
      metalness: 0.58,
      bumpMap: tex.brushedSteelMap,
      bumpScale: 0.004,
    }),
    gunmetalLight: new THREE.MeshStandardMaterial({
      color: 0x677482,
      roughness: 0.32,
      metalness: 0.56,
    }),
    gunmetalDark: new THREE.MeshStandardMaterial({
      color: 0x38424d,
      roughness: 0.42,
      metalness: 0.62,
    }),
    galvanized: new THREE.MeshStandardMaterial({
      map: tex.galvMap,
      roughness: 0.32,
      metalness: 0.72,
    }),
    galvanizedDark: new THREE.MeshStandardMaterial({
      color: 0x7e8893,
      roughness: 0.38,
      metalness: 0.68,
    }),
    castResinBrown: new THREE.MeshStandardMaterial({
      color: 0x7f3628,
      roughness: 0.3,
      metalness: 0.14,
      bumpMap: tex.concreteBump,
      bumpScale: 0.003,
    }),
    cabinetGrey: new THREE.MeshStandardMaterial({
      map: tex.brushedSteelMap,
      color: 0xc2c8cf,
      roughness: 0.36,
      metalness: 0.4,
    }),
    cabinetTrim: new THREE.MeshStandardMaterial({
      color: 0x8a939e,
      roughness: 0.42,
      metalness: 0.48,
    }),
    louverMat: new THREE.MeshStandardMaterial({
      map: tex.louverMap,
      roughness: 0.42,
      metalness: 0.35,
    }),
    concrete: new THREE.MeshStandardMaterial({
      map: tex.concreteMap,
      bumpMap: tex.concreteBump,
      bumpScale: 0.012,
      roughness: 0.9,
      metalness: 0.02,
    }),
    coreBlack: new THREE.MeshStandardMaterial({
      color: 0x1d242c,
      roughness: 0.46,
      metalness: 0.52,
    }),
    copper: new THREE.MeshStandardMaterial({
      color: 0xc97b48,
      roughness: 0.22,
      metalness: 0.9,
    }),
    brass: new THREE.MeshStandardMaterial({
      color: 0xd4a446,
      roughness: 0.26,
      metalness: 0.88,
    }),
    porcelainBrown: new THREE.MeshPhysicalMaterial({
      color: 0x4c2116,
      roughness: 0.14,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    }),
    porcelainGrey: new THREE.MeshPhysicalMaterial({
      color: 0xaeb6bf,
      roughness: 0.16,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    }),
    glassWindow: new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.05,
      metalness: 0.05,
      transparent: true,
      opacity: 0.22,
      clearcoat: 1.0,
    }),
    gaugeMat: new THREE.MeshStandardMaterial({ map: tex.gaugeMap, roughness: 0.35 }),
    nameplateMat: new THREE.MeshStandardMaterial({ map: tex.nameplateMap, roughness: 0.35, metalness: 0.4 }),
    warningMat: new THREE.MeshStandardMaterial({ map: tex.warningMap, roughness: 0.4 }),
    hazardMat: new THREE.MeshStandardMaterial({ map: tex.hazardMap, roughness: 0.4 }),
    meterPanelRightMat: new THREE.MeshStandardMaterial({ map: tex.meterPanelRightMap, roughness: 0.3 }),
    annunciatorMat: new THREE.MeshStandardMaterial({ map: tex.annunciatorMap, roughness: 0.3 }),
    lbsStatusMat: new THREE.MeshStandardMaterial({ map: tex.lbsStatusMap, roughness: 0.3 }),
    redAccent: new THREE.MeshStandardMaterial({ color: 0xd93829, roughness: 0.35, metalness: 0.15 }),
    greenLed: new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x16a34a,
      emissiveIntensity: 0.9,
      roughness: 0.25,
    }),
  };
}

function createPorcelainBushingGeometry(height: number, sheds: number, maxRadius: number): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  pts.push(new THREE.Vector2(0.01, -height / 2));
  pts.push(new THREE.Vector2(maxRadius * 0.68, -height / 2));
  const step = height / (sheds * 2 + 1);
  for (let i = 0; i < sheds; i++) {
    const yBase = -height / 2 + (i * 2 + 1) * step;
    pts.push(new THREE.Vector2(maxRadius * 0.56, yBase - step * 0.3));
    pts.push(new THREE.Vector2(maxRadius, yBase));
    pts.push(new THREE.Vector2(maxRadius * 0.94, yBase + step * 0.35));
    pts.push(new THREE.Vector2(maxRadius * 0.54, yBase + step * 0.7));
  }
  pts.push(new THREE.Vector2(maxRadius * 0.52, height / 2));
  pts.push(new THREE.Vector2(0.01, height / 2));
  return new THREE.LatheGeometry(pts, 22);
}

function addShadowSupport(group: THREE.Object3D) {
  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
}

function addStudioLighting(scene: THREE.Scene, isDarkBg: boolean) {
  const hemi = new THREE.HemisphereLight(
    0xffffff,
    isDarkBg ? 0x0f2740 : 0xcbd5e1,
    isDarkBg ? 1.05 : 1.15
  );
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xffffff, isDarkBg ? 2.0 : 2.05);
  keyLight.position.set(4.5, 7.8, 5.8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 20;
  keyLight.shadow.camera.left = -3.4;
  keyLight.shadow.camera.right = 3.4;
  keyLight.shadow.camera.top = 3.4;
  keyLight.shadow.camera.bottom = -3.4;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.radius = 3;
  scene.add(keyLight);

  const fillLeft = new THREE.DirectionalLight(0xf1f5f9, 0.85);
  fillLeft.position.set(-5.5, 4.5, 4.0);
  scene.add(fillLeft);

  const backRim = new THREE.DirectionalLight(0xffffff, 0.7);
  backRim.position.set(0, 5, -6);
  scene.add(backRim);
}

function buildConcretePlinth(
  mats: ReturnType<typeof createMaterials>,
  w: number,
  d: number,
  yTop = -0.88
): THREE.Group {
  const g = new THREE.Group();
  const h = 0.2;
  const slab = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats.concrete);
  slab.position.y = yTop - h / 2;
  g.add(slab);

  const floorShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.ShadowMaterial({ opacity: 0.22 })
  );
  floorShadow.rotation.x = -Math.PI / 2;
  floorShadow.position.y = yTop - h - 0.002;
  floorShadow.receiveShadow = true;
  g.add(floorShadow);
  return g;
}

/**
 * 1. Oil Cooled Transformer — exact angle & layout matching OilCooledTransformer.png:
 * Elevated conservator on upper-left pointing front-left with round dial gauge,
 * wide 4-module radiator bank on front-right, front-left marshalling box, 3 tall HV + 3 LV bushings.
 */
function buildOilCooledTransformer(mats: ReturnType<typeof createMaterials>): THREE.Group {
  const g = new THREE.Group();
  g.add(buildConcretePlinth(mats, 3.15, 2.35, -0.88));

  for (const zPos of [-0.46, 0.46]) {
    const skid = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 0.14), mats.gunmetalDark);
    skid.position.set(0, -0.82, zPos);
    g.add(skid);
  }

  const tank = new THREE.Mesh(new THREE.BoxGeometry(1.52, 1.32, 1.14), mats.gunmetal);
  tank.position.set(0, -0.1, 0);
  g.add(tank);

  const cover = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.07, 1.26), mats.gunmetalDark);
  cover.position.set(0, 0.58, 0);
  g.add(cover);

  // Radiator banks on right & left (wide 4-module finned radiator blocks on right matching photo)
  for (const side of [-1, 1]) {
    const bank = new THREE.Group();
    const numModules = side === 1 ? 4 : 2;
    for (let m = 0; m < numModules; m++) {
      const zOff = (m - (numModules - 1) / 2) * 0.29;
      for (let f = -3; f <= 3; f++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.06, 0.015), mats.gunmetalLight);
        fin.position.set(0, 0, zOff + f * 0.036);
        bank.add(fin);
      }
    }
    for (const by of [-0.24, 0.24]) {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.035, 1.12), mats.gunmetalDark);
      brace.position.set(0, by, 0);
      bank.add(brace);
    }
    for (const py of [0.42, -0.42]) {
      const header = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 1.12, 14), mats.gunmetal);
      header.rotation.x = Math.PI / 2;
      header.position.set(0, py, 0);
      bank.add(header);

      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.34, 12), mats.gunmetal);
      pipe.rotation.z = Math.PI / 2;
      pipe.position.set(-side * 0.22, py, 0);
      bank.add(pipe);
    }
    bank.position.set(side * 1.03, -0.1, 0);
    g.add(bank);
  }

  // Elevated Cylindrical Conservator Tank on upper-left pointing front-left
  const conservator = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.32, 28), mats.gunmetalLight);
  conservator.rotation.z = Math.PI / 2;
  conservator.position.set(-0.34, 1.18, 0.24);
  g.add(conservator);

  for (const ex of [-0.99, 0.31]) {
    const capFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.295, 0.295, 0.035, 28), mats.gunmetalDark);
    capFlange.rotation.z = Math.PI / 2;
    capFlange.position.set(ex, 1.18, 0.24);
    g.add(capFlange);
  }
  const dialFace = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 20), mats.gaugeMat);
  dialFace.rotation.z = Math.PI / 2;
  dialFace.position.set(0.33, 1.2, 0.24);
  g.add(dialFace);

  for (const sx of [-0.64, -0.02]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.48, 0.085), mats.gunmetalDark);
    strut.position.set(sx, 0.82, 0.24);
    g.add(strut);
  }

  // 3 Tall Angled Porcelain HV Bushings + 3 Rear LV Bushings
  const hvBushingGeo = createPorcelainBushingGeometry(0.68, 6, 0.095);
  for (let i = -1; i <= 1; i++) {
    const hv = new THREE.Group();
    hv.add(new THREE.Mesh(hvBushingGeo, mats.porcelainBrown));
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.13, 12), mats.galvanized);
    tip.position.y = 0.39;
    hv.add(tip);
    hv.position.set(0.24 + i * 0.26, 0.88, -0.15 + i * 0.1);
    hv.rotation.x = -0.22;
    g.add(hv);
  }

  // Front-Left Marshalling Box + Warning Placards
  const mBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.56, 0.18), mats.gunmetalLight);
  mBox.position.set(-0.36, -0.16, 0.64);
  g.add(mBox);

  const warnTag = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.015), mats.warningMat);
  warnTag.position.set(0.34, 0.08, 0.578);
  g.add(warnTag);

  addShadowSupport(g);
  return g;
}

/**
 * 2. Dry Type Transformer — exact match to DryTypeTransformers.png
 */
function buildDryTypeTransformer(mats: ReturnType<typeof createMaterials>): THREE.Group {
  const g = new THREE.Group();
  g.add(buildConcretePlinth(mats, 2.85, 2.05, -0.88));

  for (const xPos of [-0.52, 0.52]) {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 1.38), mats.galvanizedDark);
    foot.position.set(xPos, -0.82, 0);
    g.add(foot);
  }
  for (const zPos of [-0.26, 0.26]) {
    const baseChannel = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.16, 0.1), mats.galvanized);
    baseChannel.position.set(0, -0.68, zPos);
    g.add(baseChannel);
  }

  const bottomCore = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.22, 0.34), mats.coreBlack);
  bottomCore.position.y = -0.66;
  g.add(bottomCore);

  const topCore = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.22, 0.34), mats.coreBlack);
  topCore.position.y = 0.62;
  g.add(topCore);

  for (const zPos of [-0.26, 0.26]) {
    const topChannel = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.16, 0.1), mats.galvanized);
    topChannel.position.set(0, 0.64, zPos);
    g.add(topChannel);
  }

  for (const bx of [-0.98, 0.98]) {
    for (const by of [-0.68, 0.64]) {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.04, 6), mats.brass);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(bx, by, 0.32);
      g.add(bolt);
    }
  }

  for (const hx of [-0.72, 0.72]) {
    const hood = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.38), mats.galvanized);
    hood.position.set(hx, 0.82, 0);
    g.add(hood);
  }

  const sidePlate = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.46, 0.58), mats.galvanized);
  sidePlate.position.set(1.06, -0.02, 0);
  g.add(sidePlate);

  const nameplate = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.38, 0.3), mats.nameplateMat);
  nameplate.position.set(1.095, 0.14, 0);
  g.add(nameplate);

  for (const dz of [-0.14, 0.06]) {
    const decal = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.13, 0.13), mats.hazardMat);
    decal.position.set(1.095, -0.34, dz);
    g.add(decal);
  }

  for (let i = -1; i <= 1; i++) {
    const x = i * 0.62;
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.255, 1.08, 32), mats.castResinBrown);
    coil.position.set(x, -0.02, 0);
    g.add(coil);

    for (const sy of [-0.56, 0.52]) {
      const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.07, 0.34), mats.castResinBrown);
      clamp.position.set(x, sy, 0);
      g.add(clamp);
    }

    const riser = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.26, 0.03), mats.copper);
    riser.position.set(x, 0.44, 0.275);
    g.add(riser);
  }

  const topBus = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.1, 0.035), mats.copper);
  topBus.position.set(0, 0.54, 0.295);
  g.add(topBus);

  const diag1 = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.08, 10), mats.copper);
  diag1.position.set(-0.31, -0.06, 0.295);
  diag1.rotation.z = 0.66;
  g.add(diag1);

  const diag2 = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.08, 10), mats.copper);
  diag2.position.set(0.31, -0.06, 0.315);
  diag2.rotation.z = -0.66;
  g.add(diag2);

  const postGeo = createPorcelainBushingGeometry(0.38, 4, 0.07);
  for (const ix of [-0.25, 0.25]) {
    const ins = new THREE.Mesh(postGeo, mats.porcelainBrown);
    ins.position.set(ix, 0.9, -0.1);
    g.add(ins);
  }

  addShadowSupport(g);
  return g;
}

/**
 * 3. Power Distribution Panel — exact match to PowerDistributionPanel.png:
 * Tall lit left busbar window + stamped louvers, center annunciator/breaker,
 * right 3x3 analog+digital metering array, top-left circular conduit collars & curved cables.
 */
function buildPowerDistributionPanel(mats: ReturnType<typeof createMaterials>): THREE.Group {
  const g = new THREE.Group();
  g.add(buildConcretePlinth(mats, 2.95, 1.85, -0.88));

  const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.1, 0.94), mats.gunmetalDark);
  basePlinth.position.set(0, -0.82, 0);
  g.add(basePlinth);

  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(2.24, 1.56, 0.9), mats.cabinetGrey);
  mainBody.position.set(0, 0.01, 0);
  g.add(mainBody);

  for (const sx of [-0.36, 0.38]) {
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.54, 0.92), mats.cabinetTrim);
    seam.position.set(sx, 0.01, 0);
    g.add(seam);
  }

  // Left Bay: Top & bottom louvers + tall brightly lit window showing copper busbars & breakers
  for (const ly of [0.58, -0.58]) {
    const louver = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.18, 0.02), mats.louverMat);
    louver.position.set(-0.74, ly, 0.455);
    g.add(louver);
  }
  const leftCavity = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.86, 0.08), mats.gunmetalDark);
  leftCavity.position.set(-0.74, 0.0, 0.43);
  g.add(leftCavity);

  for (const bx of [-0.85, -0.74, -0.63]) {
    const bus = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.78, 0.03), mats.copper);
    bus.position.set(bx, 0.0, 0.465);
    g.add(bus);
  }
  const mccb = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.05), mats.coreBlack);
  mccb.position.set(-0.74, -0.02, 0.475);
  g.add(mccb);

  // Internal cavity light so copper busbars inside window gleam realistically
  const leftLight = new THREE.PointLight(0xffffff, 1.4, 1.2);
  leftLight.position.set(-0.74, 0.05, 0.65);
  g.add(leftLight);

  const winGlass = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.84, 0.015), mats.glassWindow);
  winGlass.position.set(-0.74, 0.0, 0.49);
  g.add(winGlass);

  // Center Bay: Annunciator module, breaker + rotary handle, danger decal, warning plate
  const annPanel = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.26, 0.025), mats.annunciatorMat);
  annPanel.position.set(0.01, 0.52, 0.455);
  g.add(annPanel);

  const breakerUnit = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.04), mats.coreBlack);
  breakerUnit.position.set(0.01, 0.06, 0.455);
  g.add(breakerUnit);

  const dangerDecal = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.018), mats.hazardMat);
  dangerDecal.position.set(0.24, 0.14, 0.462);
  g.add(dangerDecal);

  const centerWarn = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.018), mats.warningMat);
  centerWarn.position.set(0.01, -0.34, 0.455);
  g.add(centerWarn);

  // Right Bay: Realistic 3x3 metering plate + lower breaker + warning plate
  const rightMeterFace = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.56, 0.025), mats.meterPanelRightMat);
  rightMeterFace.position.set(0.75, 0.44, 0.455);
  g.add(rightMeterFace);

  const rightBreaker = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.32, 0.04), mats.coreBlack);
  rightBreaker.position.set(0.75, -0.02, 0.455);
  g.add(rightBreaker);

  const rightWarn = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.018), mats.warningMat);
  rightWarn.position.set(0.75, -0.34, 0.455);
  g.add(rightWarn);

  // Top cable hood + 2 circular left conduit ports + curved black armored cables
  const topHood = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.24, 0.68), mats.cabinetGrey);
  topHood.position.set(-0.08, 0.91, -0.05);
  g.add(topHood);

  for (const px of [-0.92, -0.74]) {
    const port = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 16), mats.gunmetalDark);
    port.rotation.x = Math.PI / 2;
    port.position.set(px, 0.91, 0.31);
    g.add(port);
  }

  for (let c = 0; c < 3; c++) {
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.06 + c * 0.15, 0.98, 0.12),
      new THREE.Vector3(0.35 + c * 0.16, 1.16, 0.08),
      new THREE.Vector3(0.76 + c * 0.16, 0.85, 0.05),
    ]);
    const cable = new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 20, 0.028, 10, false), mats.coreBlack);
    g.add(cable);
  }

  addShadowSupport(g);
  return g;
}

/**
 * 4. Load Break Switch — exact match to LoadBreakSwitch.png:
 * Beveled light-grey enclosure, 3 grey ribbed top bushings + copper flags,
 * front-left ON/OFF + SPRING CHARGED panel & chrome/black lever,
 * front-right raised bolted glass window internally lit to reveal oscillating copper blades.
 */
function buildLoadBreakSwitch(
  mats: ReturnType<typeof createMaterials>,
  animatedBlades: THREE.Object3D[]
): THREE.Group {
  const g = new THREE.Group();
  g.add(buildConcretePlinth(mats, 2.65, 1.95, -0.88));

  const enclosure = new THREE.Mesh(new THREE.BoxGeometry(1.78, 1.38, 1.05), mats.cabinetGrey);
  enclosure.position.set(0, -0.18, 0);
  g.add(enclosure);

  // Raised door bevel + right stainless hinge clamps
  const frontDoor = new THREE.Mesh(new THREE.BoxGeometry(1.66, 1.26, 0.04), mats.cabinetGrey);
  frontDoor.position.set(0, -0.18, 0.52);
  g.add(frontDoor);

  for (const hy of [-0.58, 0.22]) {
    const latch = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.06), mats.galvanized);
    latch.position.set(0.86, hy, 0.51);
    g.add(latch);
  }

  const rearShroud = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.28, 0.42), mats.cabinetTrim);
  rearShroud.position.set(0, 0.64, -0.3);
  g.add(rearShroud);

  const lbsBushingGeo = createPorcelainBushingGeometry(0.46, 5, 0.105);
  for (let i = -1; i <= 1; i++) {
    const bx = i * 0.46;
    const bGroup = new THREE.Group();
    bGroup.add(new THREE.Mesh(lbsBushingGeo, mats.porcelainGrey));
    const copperFlag = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.03), mats.copper);
    copperFlag.position.y = 0.31;
    bGroup.add(copperFlag);
    bGroup.position.set(bx, 0.72, 0.12);
    g.add(bGroup);
  }

  // Front-Left ON/OFF + SPRING CHARGED status plate + indicators + manual lever
  const statusPlate = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.22, 0.02), mats.lbsStatusMat);
  statusPlate.position.set(-0.46, 0.22, 0.545);
  g.add(statusPlate);

  const redBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.03, 12), mats.redAccent);
  redBtn.rotation.x = Math.PI / 2;
  redBtn.position.set(-0.34, 0.05, 0.55);
  g.add(redBtn);

  const greenBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.03, 12), mats.greenLed);
  greenBtn.rotation.x = Math.PI / 2;
  greenBtn.position.set(-0.26, 0.05, 0.55);
  g.add(greenBtn);

  const leverSlot = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.44, 0.03), mats.gunmetalDark);
  leverSlot.position.set(-0.44, -0.25, 0.545);
  g.add(leverSlot);

  const leverPivot = new THREE.Group();
  leverPivot.position.set(-0.44, -0.27, 0.56);
  const leverArm = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.46, 12), mats.galvanized);
  leverArm.position.set(-0.12, 0.16, 0.12);
  leverArm.rotation.z = 0.62;
  leverArm.rotation.x = 0.42;
  leverPivot.add(leverArm);

  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.18, 12), mats.coreBlack);
  grip.position.set(-0.24, 0.28, 0.2);
  grip.rotation.z = 0.62;
  grip.rotation.x = 0.42;
  leverPivot.add(grip);
  g.add(leverPivot);

  // Front-Right Bolted Glass Window + Internal Light revealing Copper Knife Blades
  const winBezel = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.72, 0.045), mats.cabinetTrim);
  winBezel.position.set(0.3, -0.14, 0.545);
  g.add(winBezel);

  const cavity = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.62, 0.05), mats.gunmetalDark);
  cavity.position.set(0.3, -0.14, 0.55);
  g.add(cavity);

  // Internal spotlight so copper knife-blade contacts shine clearly through the glass
  const cavityLight = new THREE.PointLight(0xfff1e6, 1.8, 1.2);
  cavityLight.position.set(0.3, -0.05, 0.78);
  g.add(cavityLight);

  for (let k = -1; k <= 1; k++) {
    const bladePivot = new THREE.Group();
    bladePivot.position.set(0.3 + k * 0.16, -0.34, 0.555);
    const copperBlade = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.44, 0.045), mats.copper);
    copperBlade.position.set(0, 0.22, 0.02);
    bladePivot.add(copperBlade);
    g.add(bladePivot);
    animatedBlades.push(bladePivot);
  }

  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.62, 0.015), mats.glassWindow);
  glass.position.set(0.3, -0.14, 0.585);
  g.add(glass);

  addShadowSupport(g);
  return g;
}

export function buildThreeScene(variant: SceneVariant, width: number, height: number): BuiltScene {
  const isDarkBg = variant === "testing-bay";
  const tex = createProceduralTextures();
  const scene = new THREE.Scene();

  if (isDarkBg) {
    scene.background = new THREE.Color(BLUE_HERO);
    scene.fog = new THREE.FogExp2(BLUE_HERO, 0.055);
  } else {
    scene.background = tex.studioBgMap;
  }

  const aspect = Math.max(width, 1) / Math.max(height, 1);
  const camera = new THREE.PerspectiveCamera(35, aspect, 0.1, 100);
  const root = new THREE.Group();
  scene.add(root);

  addStudioLighting(scene, isDarkBg);
  const mats = createMaterials(tex);

  const blades: THREE.Object3D[] = [];

  if (variant === "oil-cooled") {
    // Match OilCooledTransformer.png 3/4 angle: conservator upper-left, radiators right-front
    camera.position.set(2.45, 1.25, 4.15);
    camera.lookAt(-0.05, 0.08, 0);

    const tx = buildOilCooledTransformer(mats);
    tx.scale.setScalar(1.0);
    root.add(tx);
  } else if (variant === "dry-type") {
    camera.position.set(2.85, 1.15, 3.95);
    camera.lookAt(0, 0.04, 0);

    const dryTx = buildDryTypeTransformer(mats);
    dryTx.scale.setScalar(1.04);
    root.add(dryTx);
  } else if (variant === "panel") {
    camera.position.set(2.65, 1.05, 4.05);
    camera.lookAt(0, 0.05, 0);

    const panel = buildPowerDistributionPanel(mats);
    panel.scale.setScalar(1.02);
    root.add(panel);
  } else if (variant === "lbs") {
    camera.position.set(2.45, 1.05, 3.75);
    camera.lookAt(0, 0.02, 0);

    const lbs = buildLoadBreakSwitch(mats, blades);
    lbs.scale.setScalar(1.05);
    root.add(lbs);
  } else {
    // testing-bay
    camera.position.set(3.35, 1.55, 4.15);
    camera.lookAt(0, 0.05, 0);

    const dryCore = buildDryTypeTransformer(mats);
    dryCore.scale.setScalar(1.0);
    root.add(dryCore);
  }

  const update = (elapsed: number, pointerX: number, pointerY: number) => {
    // Gentle turntable rotation starting right at the matching photo angle (plus full drag rotation)
    root.rotation.y = Math.sin(elapsed * 0.45) * 0.28 + pointerX * 0.75;
    root.rotation.x = pointerY * 0.22;

    blades.forEach((b) => {
      b.rotation.x = Math.max(0, Math.sin(elapsed * 1.3) * 0.28);
    });
  };

  const dispose = () => {
    tex.disposeAll();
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
