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

  // 1. Poured weathered concrete albedo + bump (clear medium-grey slab contrast against studio floor)
  const [cConc, ctxConc] = makeCanvas(256, 256);
  ctxConc.fillStyle = "#9da4ac";
  ctxConc.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6500; i++) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    const v = 132 + ((i * 29) % 48);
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

  // 2. Subtle powder-coated industrial steel (fine micro-grain without striped lines)
  const [cSteel, ctxSteel] = makeCanvas(256, 256);
  ctxSteel.fillStyle = "#bcc2c9";
  ctxSteel.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3200; i++) {
    const x = (i * 67) % 256;
    const y = (i * 113) % 256;
    const shade = 182 + ((i * 17) % 14);
    ctxSteel.fillStyle = `rgb(${shade},${shade + 2},${shade + 4})`;
    ctxSteel.fillRect(x, y, 2, 2);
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
  grad.addColorStop(0, "#dde3ea");
  grad.addColorStop(0.55, "#eff3f7");
  grad.addColorStop(0.7, "#e5eaf0");
  grad.addColorStop(1, "#d5dce4");
  ctxBg.fillStyle = grad;
  ctxBg.fillRect(0, 0, 512, 512);
  // Subtle sunlit industrial hall columns & skylight windows in background blur
  ctxBg.fillStyle = "rgba(255,255,255,0.72)";
  for (let wx = 40; wx < 480; wx += 110) {
    ctxBg.fillRect(wx, 70, 72, 150);
  }
  ctxBg.fillStyle = "rgba(180,194,210,0.28)";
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
      color: 0x6b281c,
      roughness: 0.28,
      metalness: 0.14,
      bumpMap: tex.concreteBump,
      bumpScale: 0.002,
    }),
    cabinetGrey: new THREE.MeshStandardMaterial({
      map: tex.brushedSteelMap,
      color: 0xbac0c7,
      roughness: 0.42,
      metalness: 0.28,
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

  const rimBevel = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, 0.03, d + 0.02), mats.galvanizedDark);
  rimBevel.position.y = yTop - h + 0.015;
  g.add(rimBevel);

  const floorShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.ShadowMaterial({ opacity: 0.3 })
  );
  floorShadow.rotation.x = -Math.PI / 2;
  floorShadow.position.y = yTop - h - 0.002;
  floorShadow.receiveShadow = true;
  g.add(floorShadow);
  return g;
}

/**
 * 1. Oil Cooled Transformer — exact angle & layout matching OilCooledTransformer.webp:
 * Elevated conservator on upper-left with side nameplate, breather, right dial gauge,
 * lower sight glass & copper drop pipe; 4 distinct densely-finned radiator banks on right;
 * bolted marshalling box, round tank gauge, junction box, drain valve & 3 tall HV + 3 LV bushings.
 */
function buildOilCooledTransformer(mats: ReturnType<typeof createMaterials>): THREE.Group {
  const g = new THREE.Group();
  g.add(buildConcretePlinth(mats, 3.15, 2.35, -0.88));

  for (const zPos of [-0.46, 0.46]) {
    const skid = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.12, 0.14), mats.gunmetalDark);
    skid.position.set(0, -0.82, zPos);
    g.add(skid);
  }

  const tank = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.28, 1.08), mats.gunmetal);
  tank.position.set(0, -0.12, 0);
  g.add(tank);

  const cover = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.065, 1.22), mats.gunmetalDark);
  cover.position.set(0, 0.55, 0);
  g.add(cover);

  // 4 separate densely-finned radiator banks on right (+X), 3 on left (-X)
  for (const side of [-1, 1]) {
    const bank = new THREE.Group();
    const numModules = side === 1 ? 4 : 3;
    for (let m = 0; m < numModules; m++) {
      const zOff = (m - (numModules - 1) / 2) * 0.285;
      for (let f = -4; f <= 4; f++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.54, 1.04, 0.011), mats.gunmetalLight);
        fin.position.set(0, 0, zOff + f * 0.025);
        bank.add(fin);
      }
      // Subtle top & bottom block cap per module
      for (const cy of [-0.46, 0.46]) {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 0.22), mats.gunmetalDark);
        cap.position.set(0, cy, zOff);
        bank.add(cap);
      }
    }
    for (const by of [-0.22, 0.22]) {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.03, 1.12), mats.gunmetalDark);
      brace.position.set(0, by, 0);
      bank.add(brace);
    }
    for (const py of [0.43, -0.43]) {
      const header = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.14, 14), mats.gunmetal);
      header.rotation.x = Math.PI / 2;
      header.position.set(0, py, 0);
      bank.add(header);

      for (const pz of [-0.36, 0.36]) {
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.34, 12), mats.gunmetal);
        pipe.rotation.z = Math.PI / 2;
        pipe.position.set(-side * 0.24, py, pz);
        bank.add(pipe);
      }
    }
    if (side === 1) {
      const radWarn = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.14, 0.16), mats.warningMat);
      radWarn.position.set(0.282, 0.04, 0.14);
      bank.add(radWarn);
    }
    bank.position.set(side * 1.06, -0.1, 0);
    g.add(bank);
  }

  // Elevated Cylindrical Conservator Tank on upper-left pointing front-left
  const conservator = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 1.44, 28), mats.gunmetalLight);
  conservator.rotation.z = Math.PI / 2;
  conservator.position.set(-0.38, 1.18, 0.24);
  g.add(conservator);

  for (const ex of [-1.09, 0.33]) {
    const capFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.035, 28), mats.gunmetalDark);
    capFlange.rotation.z = Math.PI / 2;
    capFlange.position.set(ex, 1.18, 0.24);
    g.add(capFlange);
  }

  // Side silver rating plate on conservator
  const consPlate = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.015), mats.nameplateMat);
  consPlate.position.set(-0.42, 1.18, 0.51);
  g.add(consPlate);

  // Oil Level Dial Gauge + lower sight glass + vertical copper breather pipe on right end cap
  const dialFace = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.035, 20), mats.gaugeMat);
  dialFace.rotation.z = Math.PI / 2;
  dialFace.position.set(0.35, 1.21, 0.24);
  g.add(dialFace);

  const smallSight = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.03, 14), mats.gaugeMat);
  smallSight.rotation.z = Math.PI / 2;
  smallSight.position.set(0.35, 1.04, 0.24);
  g.add(smallSight);

  const copperDropPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.22, 10), mats.copper);
  copperDropPipe.position.set(0.36, 0.91, 0.24);
  g.add(copperDropPipe);

  // Top silica-gel breather cap on conservator
  const breatherNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.14, 10), mats.galvanized);
  breatherNeck.position.set(0.18, 1.5, 0.24);
  g.add(breatherNeck);
  const breatherBody = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.08, 14), mats.galvanizedDark);
  breatherBody.position.set(0.18, 1.57, 0.24);
  g.add(breatherBody);

  // Support brackets & Buchholz feeder pipes from conservator to tank cover
  for (const sx of [-0.74, -0.02]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.5, 0.08), mats.gunmetalDark);
    strut.position.set(sx, 0.8, 0.24);
    g.add(strut);

    const feedPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.44, 12), mats.gunmetal);
    feedPipe.position.set(sx + 0.14, 0.78, 0.12);
    g.add(feedPipe);
  }

  // 3 Tall Angled Brown HV Bushings + 3 Rear Shorter LV Bushings
  const hvBushingGeo = createPorcelainBushingGeometry(0.68, 6, 0.09);
  for (let i = -1; i <= 1; i++) {
    const hv = new THREE.Group();
    hv.add(new THREE.Mesh(hvBushingGeo, mats.porcelainBrown));
    const brassCap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.08, 12), mats.brass);
    brassCap.position.y = 0.37;
    hv.add(brassCap);
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.12, 12), mats.galvanized);
    tip.position.y = 0.44;
    hv.add(tip);
    hv.position.set(0.28 + i * 0.24, 0.85, -0.14 + i * 0.08);
    hv.rotation.x = -0.2;
    g.add(hv);
  }

  const lvBushingGeo = createPorcelainBushingGeometry(0.42, 4, 0.068);
  for (let i = -1; i <= 1; i++) {
    const lv = new THREE.Group();
    lv.add(new THREE.Mesh(lvBushingGeo, mats.porcelainBrown));
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.09, 10), mats.galvanized);
    tip.position.y = 0.24;
    lv.add(tip);
    lv.position.set(-0.2 + i * 0.19, 0.75, -0.22);
    g.add(lv);
  }

  // Front-Left Tank Thermometer Dial + Bolted Marshalling Box + Side Junction Box + Drain Valve
  const tankGauge = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.03, 16), mats.gaugeMat);
  tankGauge.rotation.x = Math.PI / 2;
  tankGauge.position.set(-0.34, 0.41, 0.55);
  g.add(tankGauge);

  const mBoxFlange = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.58, 0.05), mats.gunmetalDark);
  mBoxFlange.position.set(-0.36, -0.24, 0.59);
  g.add(mBoxFlange);

  const mBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.52, 0.16), mats.gunmetalLight);
  mBox.position.set(-0.36, -0.24, 0.62);
  g.add(mBox);

  const mBoxWarn = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.015), mats.warningMat);
  mBoxWarn.position.set(-0.36, -0.12, 0.705);
  g.add(mBoxWarn);

  const auxBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.1), mats.gunmetalLight);
  auxBox.position.set(0.06, -0.26, 0.58);
  g.add(auxBox);

  const conduitPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.58, 10), mats.gunmetalDark);
  conduitPipe.position.set(-0.62, -0.44, 0.57);
  g.add(conduitPipe);

  const drainValve = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.08, 12), mats.gunmetalDark);
  drainValve.rotation.x = Math.PI / 2;
  drainValve.position.set(0.08, -0.66, 0.57);
  g.add(drainValve);

  for (const [wx, wy] of [[0.14, 0.24], [0.42, -0.02]] as const) {
    const warnTag = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.13, 0.015), mats.warningMat);
    warnTag.position.set(wx, wy, 0.548);
    g.add(warnTag);
  }

  addShadowSupport(g);
  return g;
}

/**
 * 2. Dry Type Transformer — exact match to DryTypeTransformers.webp:
 * Medium concrete plinth, steel base skids, galvanized C-channels with web stiffeners & brass bolts,
 * hollow open-ended top air ducts, 3 mahogany cast-resin coils, copper bus bridge + X-crossed diagonal links,
 * spangled side frame with silver nameplate, 2 hazard triangles & earth decal.
 */
function buildDryTypeTransformer(mats: ReturnType<typeof createMaterials>): THREE.Group {
  const g = new THREE.Group();
  g.add(buildConcretePlinth(mats, 2.78, 1.95, -0.88));

  for (const xPos of [-0.52, 0.52]) {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 1.24), mats.gunmetalDark);
    foot.position.set(xPos, -0.82, 0);
    g.add(foot);
  }
  for (const zPos of [-0.26, 0.26]) {
    const baseChannel = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.16, 0.1), mats.galvanized);
    baseChannel.position.set(0, -0.68, zPos);
    g.add(baseChannel);

    const topChannel = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.16, 0.1), mats.galvanized);
    topChannel.position.set(0, 0.64, zPos);
    g.add(topChannel);
  }

  for (const gx of [-0.62, 0, 0.62]) {
    const web = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.12), mats.galvanizedDark);
    web.position.set(gx, -0.68, 0.26);
    g.add(web);
  }

  const bottomCore = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.22, 0.34), mats.coreBlack);
  bottomCore.position.y = -0.66;
  g.add(bottomCore);

  const topCore = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.22, 0.34), mats.coreBlack);
  topCore.position.y = 0.62;
  g.add(topCore);

  for (const bx of [-0.98, 0.98]) {
    for (const by of [-0.71, -0.64, 0.61, 0.68]) {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.04, 6), mats.brass);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(bx, by, 0.32);
      g.add(bolt);
    }
  }

  // Hollow rectangular open-ended top cooling ducts (front & rear bays)
  for (const hx of [-0.72, 0.72]) {
    for (const hz of [-0.14, 0.14]) {
      const duct = new THREE.Group();
      const topWall = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.02, 0.22), mats.galvanized);
      topWall.position.y = 0.075;
      const botWall = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.02, 0.22), mats.galvanized);
      botWall.position.y = -0.075;
      const frontWall = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.15, 0.02), mats.galvanized);
      frontWall.position.z = 0.1;
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.15, 0.02), mats.galvanized);
      backWall.position.z = -0.1;
      const innerVoid = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.18), mats.gunmetalDark);
      duct.add(topWall, botWall, frontWall, backWall, innerVoid);
      duct.position.set(hx, 0.8, hz);
      g.add(duct);
    }
  }

  const sidePlate = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.46, 0.58), mats.galvanized);
  sidePlate.position.set(1.06, -0.02, 0);
  g.add(sidePlate);

  const nameplate = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.38, 0.3), mats.nameplateMat);
  nameplate.position.set(1.095, 0.12, 0);
  g.add(nameplate);

  for (const dz of [-0.15, 0.03, 0.19]) {
    const decal = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.12, 0.11), mats.hazardMat);
    decal.position.set(1.095, -0.34, dz);
    g.add(decal);
  }

  for (let i = -1; i <= 1; i++) {
    const x = i * 0.62;
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.255, 1.06, 32), mats.castResinBrown);
    coil.position.set(x, -0.02, 0);
    g.add(coil);

    for (const sy of [-0.56, 0.52]) {
      const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 0.34), mats.castResinBrown);
      clamp.position.set(x, sy, 0);
      g.add(clamp);
    }

    const coilTag = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.015), mats.gunmetalDark);
    coilTag.position.set(x, -0.02, 0.258);
    g.add(coilTag);

    const riser = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.26, 0.03), mats.copper);
    riser.position.set(x, 0.44, 0.278);
    g.add(riser);

    // Bolted terminal pads on top & lower front of each coil
    for (const ty of [0.3, -0.32]) {
      const lug = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.045, 0.035), mats.galvanized);
      lug.position.set(x + (i === 0 ? 0.04 : -i * 0.08), ty, 0.268);
      g.add(lug);
    }
  }

  // Wide horizontal copper bus bridge across top of all 3 coils
  const topBus = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.11, 0.036), mats.copper);
  topBus.position.set(0, 0.53, 0.298);
  g.add(topBus);

  // Crossed X-pattern copper jumper leads between coils
  const xLeads: [[number, number, number], [number, number, number]][] = [
    [[-0.56, 0.3, 0.29], [0.56, -0.32, 0.29]],
    [[-0.56, -0.32, 0.31], [0.56, 0.3, 0.31]],
    [[0.02, 0.34, 0.32], [-0.46, -0.42, 0.32]],
  ];
  for (const [p1, p2] of xLeads) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(...p1),
      new THREE.Vector3((p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2 + 0.04, p1[2] + 0.02),
      new THREE.Vector3(...p2),
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.015, 8, false), mats.copper));
  }

  // Green/yellow earth control box at lower-left
  const ctrlMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.4 });
  const ctrlBox = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.16, 0.06), ctrlMat);
  ctrlBox.position.set(-0.34, -0.44, 0.29);
  g.add(ctrlBox);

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
 * 3. Power Distribution Panel — exact match to PowerDistributionPanel.webp:
 * Medium concrete plinth + dark skirt, smooth 3-bay powder-coated grey cabinet,
 * left tall glass viewing door over lit 3 copper busbars & 2 MCCBs + top/bottom louvers,
 * center annunciator + large ACB breaker + warning decals, right 3x3 metering + rotary isolator + e-stop,
 * top stepped hood with 2 front-left circular conduit sleeves & 4 sweeping armored power cables.
 */
function buildPowerDistributionPanel(mats: ReturnType<typeof createMaterials>): THREE.Group {
  const g = new THREE.Group();
  g.add(buildConcretePlinth(mats, 2.95, 1.85, -0.88));

  const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.12, 0.94), mats.gunmetalDark);
  basePlinth.position.set(0, -0.82, 0);
  g.add(basePlinth);

  for (const hx of [-0.74, 0.02]) {
    const baseTag = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.015), mats.hazardMat);
    baseTag.position.set(hx, -0.82, 0.478);
    g.add(baseTag);
  }

  // Left-side bottom yellow/green earthing cable matching PowerDistributionPanel.webp
  const earthMat = new THREE.MeshStandardMaterial({ color: 0xa3e635, roughness: 0.4 });
  const earthCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.12, -0.72, 0.34),
    new THREE.Vector3(-1.18, -0.82, 0.32),
    new THREE.Vector3(-1.14, -0.88, 0.28),
  ]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(earthCurve, 12, 0.014, 8, false), earthMat));

  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(2.24, 1.56, 0.9), mats.cabinetGrey);
  mainBody.position.set(0, 0.01, 0);
  g.add(mainBody);

  // Dark vertical bay door gaps & horizontal center/right door seams
  for (const sx of [-0.36, 0.38]) {
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.022, 1.54, 0.92), mats.gunmetalDark);
    seam.position.set(sx, 0.01, 0);
    g.add(seam);
  }
  for (const hy of [0.24, -0.24]) {
    const hSeam = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.018, 0.02), mats.gunmetalDark);
    hSeam.position.set(0.38, hy, 0.452);
    g.add(hSeam);
  }

  // Silver door hinges along each bay's left edge
  for (const hx of [-1.1, -0.34, 0.4]) {
    for (const hy of [0.56, 0.04, -0.52]) {
      const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.075, 0.03), mats.galvanized);
      hinge.position.set(hx, hy, 0.46);
      g.add(hinge);
    }
  }

  // Left Bay: Top & bottom louvers + tall dark-framed window revealing 3 copper busbars & 2 stacked MCCBs
  for (const ly of [0.6, -0.6]) {
    const louver = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.16, 0.02), mats.louverMat);
    louver.position.set(-0.74, ly, 0.455);
    g.add(louver);
  }
  const winGasket = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.92, 0.03), mats.coreBlack);
  winGasket.position.set(-0.74, 0.0, 0.445);
  g.add(winGasket);

  const leftCavity = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.84, 0.08), mats.gunmetalDark);
  leftCavity.position.set(-0.74, 0.0, 0.43);
  g.add(leftCavity);

  for (const bx of [-0.85, -0.74, -0.63]) {
    const bus = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.78, 0.03), mats.copper);
    bus.position.set(bx, 0.0, 0.465);
    g.add(bus);
  }
  for (const my of [0.14, -0.14]) {
    const mccb = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 0.05), mats.coreBlack);
    mccb.position.set(-0.74, my, 0.476);
    g.add(mccb);
  }

  const leftLight = new THREE.PointLight(0xffffff, 1.5, 1.3);
  leftLight.position.set(-0.74, 0.05, 0.68);
  g.add(leftLight);

  const winGlass = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.84, 0.015), mats.glassWindow);
  winGlass.position.set(-0.74, 0.0, 0.49);
  g.add(winGlass);

  const leftDoorHandle = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.12, 0.04), mats.galvanized);
  leftDoorHandle.position.set(-0.42, 0.0, 0.475);
  g.add(leftDoorHandle);

  // Center Bay: Upper louvers, annunciator module, drawout ACB breaker, hazard & danger labels, lower louvers
  const centerTopLouver = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.14, 0.02), mats.louverMat);
  centerTopLouver.position.set(0.01, 0.64, 0.455);
  g.add(centerTopLouver);

  const annPanel = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.2, 0.025), mats.annunciatorMat);
  annPanel.position.set(0.01, 0.42, 0.455);
  g.add(annPanel);

  const breakerUnit = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.045), mats.coreBlack);
  breakerUnit.position.set(0.01, 0.01, 0.455);
  g.add(breakerUnit);

  const dangerDecal = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.018), mats.hazardMat);
  dangerDecal.position.set(0.24, 0.05, 0.462);
  g.add(dangerDecal);

  const centerWarn = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.018), mats.warningMat);
  centerWarn.position.set(0.01, -0.38, 0.455);
  g.add(centerWarn);

  const centerBotLouver = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.14, 0.02), mats.louverMat);
  centerBotLouver.position.set(0.01, -0.62, 0.455);
  g.add(centerBotLouver);

  // Right Bay: 3x3 metering plate + breaker + rotary red isolator + warning plate + lower louvers
  const rightMeterFace = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.52, 0.025), mats.meterPanelRightMat);
  rightMeterFace.position.set(0.75, 0.5, 0.455);
  g.add(rightMeterFace);

  const rightBreaker = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.32, 0.045), mats.coreBlack);
  rightBreaker.position.set(0.72, 0.01, 0.455);
  g.add(rightBreaker);

  const isolatorKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.04, 12), mats.redAccent);
  isolatorKnob.rotation.x = Math.PI / 2;
  isolatorKnob.position.set(0.98, 0.01, 0.47);
  g.add(isolatorKnob);

  const rightWarn = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.018), mats.warningMat);
  rightWarn.position.set(0.75, -0.38, 0.455);
  g.add(rightWarn);

  const rightBotLouver = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.14, 0.02), mats.louverMat);
  rightBotLouver.position.set(0.75, -0.62, 0.455);
  g.add(rightBotLouver);

  // Top cable hood + 2 front-left circular conduit sleeves + 4 curved armored power cables
  const topHood = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.24, 0.68), mats.cabinetGrey);
  topHood.position.set(-0.08, 0.91, -0.05);
  g.add(topHood);

  for (const px of [-0.94, -0.74]) {
    const port = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.08, 18), mats.gunmetalDark);
    port.rotation.x = Math.PI / 2;
    port.position.set(px, 0.91, 0.32);
    g.add(port);
  }

  for (let c = 0; c < 4; c++) {
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.06 + c * 0.12, 0.98, 0.12),
      new THREE.Vector3(0.32 + c * 0.13, 1.19, 0.09),
      new THREE.Vector3(0.7 + c * 0.12, 0.85, 0.06),
    ]);
    const cable = new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 22, 0.026, 10, false), mats.coreBlack);
    g.add(cable);
  }

  addShadowSupport(g);
  return g;
}

/**
 * 4. Load Break Switch — exact match to LoadBreakSwitch.png:
 * Split grey sheet-metal enclosure on concrete plinth with rear raised hood,
 * 3 grey ribbed top bushings + copper terminal flags, two left bay doors swung open
 * revealing R/Y/B phase blocks, orange spring actuator, copper busbar, 3 moving switch links
 * over maroon insulator pillars, and lower protective wire-mesh grille, plus closed
 * upper/lower right doors with U-handles, compression latches & side brass gland.
 */
function buildLoadBreakSwitch(
  mats: ReturnType<typeof createMaterials>,
  animatedBlades: THREE.Object3D[]
): THREE.Group {
  const g = new THREE.Group();
  g.add(buildConcretePlinth(mats, 2.58, 1.88, -0.88));

  // Smooth powder-coated steel finish matching LoadBreakSwitch.png
  const lbsSteelMat = new THREE.MeshStandardMaterial({
    color: 0xb6bbc2,
    roughness: 0.44,
    metalness: 0.24,
  });

  // Main enclosure structural frame (open left bay + enclosed right compartment)
  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(1.92, 1.46, 0.08), lbsSteelMat);
  rearWall.position.set(0, -0.03, -0.52);
  g.add(rearWall);

  const topRoof = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.06, 1.16), lbsSteelMat);
  topRoof.position.set(0, 0.72, 0);
  g.add(topRoof);

  const bottomDeck = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.06, 1.12), lbsSteelMat);
  bottomDeck.position.set(0, -0.74, 0);
  g.add(bottomDeck);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.44, 1.1), lbsSteelMat);
  leftWall.position.set(-0.93, -0.03, 0);
  g.add(leftWall);

  const rightCompartment = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.44, 1.1), lbsSteelMat);
  rightCompartment.position.set(0.48, -0.03, 0);
  g.add(rightCompartment);

  const centerMullion = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.44, 1.08), mats.cabinetTrim);
  centerMullion.position.set(-0.02, -0.03, 0);
  g.add(centerMullion);

  const midShelf = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.045, 1.06), mats.cabinetTrim);
  midShelf.position.set(-0.47, -0.2, 0);
  g.add(midShelf);

  // Dark recessed interior box for Left Bay depth
  const interiorBack = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.38, 0.04), mats.gunmetalDark);
  interiorBack.position.set(-0.47, -0.03, 0.14);
  g.add(interiorBack);

  const interiorLeft = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.38, 0.4), mats.gunmetalDark);
  interiorLeft.position.set(-0.885, -0.03, 0.34);
  g.add(interiorLeft);

  // Subtle bay lighting so internal copper & R/Y/B blocks read crisply
  const bayLight = new THREE.PointLight(0xfff5eb, 1.5, 1.4);
  bayLight.position.set(-0.47, 0.3, 0.72);
  g.add(bayLight);

  // Rear raised termination hood on roof
  const rearHood = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.34, 0.5), lbsSteelMat);
  rearHood.position.set(0, 0.9, -0.31);
  g.add(rearHood);

  // 3 Grey Ribbed Top Bushings + Brushed Copper Terminal Flags on Front Half of Roof
  const lbsBushingGeo = createPorcelainBushingGeometry(0.46, 4, 0.115);
  for (let i = -1; i <= 1; i++) {
    const bx = i * 0.56;
    const bGroup = new THREE.Group();
    bGroup.add(new THREE.Mesh(lbsBushingGeo, mats.porcelainGrey));

    const copperFlag = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.036), mats.copper);
    copperFlag.position.set(0, 0.31, 0);
    bGroup.add(copperFlag);

    const terminalTab = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.07), mats.copper);
    terminalTab.position.set(0, 0.29, 0.025);
    bGroup.add(terminalTab);

    const boltStud = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.08, 10), mats.galvanized);
    boltStud.rotation.x = Math.PI / 2;
    boltStud.position.set(0, 0.31, 0.03);
    bGroup.add(boltStud);

    bGroup.position.set(bx, 0.95, 0.24);
    g.add(bGroup);
  }

  // Upper Left Switchgear Interior: R/Y/B phase ports, copper busbar, orange actuator,
  // horizontal steel shaft, 3 animated silver switch links & maroon lower insulator pillars
  const phaseColors = [0xd93829, 0xeab308, 0x2563eb];
  const maroonInsMat = mats.porcelainBrown;
  for (let p = 0; p < 3; p++) {
    const px = -0.66 + p * 0.2;
    const phaseMat = new THREE.MeshStandardMaterial({ color: phaseColors[p], roughness: 0.35, metalness: 0.15 });
    const topIns = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.11, 14), phaseMat);
    topIns.position.set(px, 0.59, 0.34);
    g.add(topIns);

    const lowerPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.34, 14), maroonInsMat);
    lowerPillar.position.set(px, 0.0, 0.35);
    g.add(lowerPillar);

    const bladePivot = new THREE.Group();
    bladePivot.position.set(px, 0.17, 0.36);
    const linkBlade = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.24, 0.032), mats.galvanized);
    linkBlade.position.set(0, 0.12, 0.02);
    bladePivot.add(linkBlade);
    g.add(bladePivot);
    animatedBlades.push(bladePivot);
  }

  // Horizontal copper busbar & orange actuator housing inside Upper Left Bay
  const upperBus = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.62, 12), mats.copper);
  upperBus.rotation.z = Math.PI / 2;
  upperBus.position.set(-0.44, 0.44, 0.37);
  g.add(upperBus);

  const midBar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.62, 10), mats.galvanized);
  midBar.rotation.z = Math.PI / 2;
  midBar.position.set(-0.45, 0.26, 0.39);
  g.add(midBar);

  const orangeActuatorMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.38, metalness: 0.2 });
  const actuatorBox = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.09), orangeActuatorMat);
  actuatorBox.position.set(-0.77, 0.36, 0.38);
  g.add(actuatorBox);

  const springTube = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.28, 10), mats.coreBlack);
  springTube.rotation.z = 1.32;
  springTube.position.set(-0.58, 0.38, 0.4);
  g.add(springTube);

  // Lower Left Protective Wire-Mesh Screen
  const meshFrameOuter = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.4, 0.025), mats.cabinetTrim);
  meshFrameOuter.position.set(-0.47, -0.46, 0.44);
  g.add(meshFrameOuter);

  const meshRecess = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.32, 0.03), mats.coreBlack);
  meshRecess.position.set(-0.47, -0.46, 0.442);
  g.add(meshRecess);

  for (let gx = -0.3; gx <= 0.301; gx += 0.06) {
    const vWire = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.32, 0.008), mats.galvanized);
    vWire.position.set(-0.47 + gx, -0.46, 0.462);
    g.add(vWire);
  }
  for (let gy = -0.13; gy <= 0.131; gy += 0.052) {
    const hWire = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.008, 0.008), mats.galvanized);
    hWire.position.set(-0.47, -0.46 + gy, 0.462);
    g.add(hWire);
  }

  // Two Left Bay Doors Swung Open (~105 deg forward-left) with clear horizontal split seam
  const buildOpenLeftDoor = (height: number, yCenter: number) => {
    const doorPivot = new THREE.Group();
    doorPivot.position.set(-0.94, yCenter, 0.54);
    doorPivot.rotation.y = -1.84;

    const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.84, height, 0.034), lbsSteelMat);
    leaf.position.set(0.42, 0, 0);
    doorPivot.add(leaf);

    const innerLip = new THREE.Mesh(new THREE.BoxGeometry(0.76, height - 0.08, 0.02), mats.cabinetTrim);
    innerLip.position.set(0.42, 0, -0.015);
    doorPivot.add(innerLip);

    const latchTab = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.05), mats.galvanized);
    latchTab.position.set(0.83, 0, 0.01);
    doorPivot.add(latchTab);

    for (const ly of [-height * 0.34, height * 0.34]) {
      const hingePin = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.06, 8), mats.galvanized);
      hingePin.position.set(0.01, ly, 0.02);
      doorPivot.add(hingePin);
    }
    return doorPivot;
  };

  g.add(buildOpenLeftDoor(0.81, 0.27));
  g.add(buildOpenLeftDoor(0.43, -0.465));

  // Right Closed Upper & Lower Doors with Blank Nameplate, Door Seam, U-Handles & Compression Latches
  const rightSeamBack = new THREE.Mesh(new THREE.BoxGeometry(0.89, 1.36, 0.015), mats.coreBlack);
  rightSeamBack.position.set(0.48, -0.02, 0.548);
  g.add(rightSeamBack);

  const upperRightDoor = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.84, 0.04), lbsSteelMat);
  upperRightDoor.position.set(0.48, 0.265, 0.565);
  g.add(upperRightDoor);

  const upperDoorPlateRim = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.24, 0.012), mats.cabinetTrim);
  upperDoorPlateRim.position.set(0.32, 0.38, 0.585);
  g.add(upperDoorPlateRim);

  const upperDoorPlate = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.22, 0.018), lbsSteelMat);
  upperDoorPlate.position.set(0.32, 0.38, 0.59);
  g.add(upperDoorPlate);

  const lowerRightDoor = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.45, 0.04), lbsSteelMat);
  lowerRightDoor.position.set(0.48, -0.465, 0.565);
  g.add(lowerRightDoor);

  for (const hy of [-0.04, -0.48]) {
    const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.14, 0.022), mats.galvanized);
    handleBar.position.set(0.14, hy, 0.615);
    g.add(handleBar);
    for (const sy of [-0.055, 0.055]) {
      const standoff = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.03), mats.galvanized);
      standoff.position.set(0.14, hy + sy, 0.595);
      g.add(standoff);
    }
  }

  for (const latchY of [0.46, -0.42]) {
    const latchBody = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.055), mats.galvanized);
    latchBody.position.set(0.95, latchY, 0.56);
    g.add(latchBody);
  }

  // Right Side Wall Hinge Rib & Bottom Brass/Steel Glands
  const sideRib = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1.15, 0.06), mats.cabinetTrim);
  sideRib.position.set(0.97, -0.05, -0.22);
  g.add(sideRib);

  const brassGland = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.08, 12), mats.brass);
  brassGland.rotation.z = Math.PI / 2;
  brassGland.position.set(0.99, -0.5, 0.26);
  g.add(brassGland);

  const steelPlug = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.06, 10), mats.galvanized);
  steelPlug.rotation.z = Math.PI / 2;
  steelPlug.position.set(0.98, -0.62, 0.32);
  g.add(steelPlug);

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
    // Match OilCooledTransformer.webp 3/4 angle: conservator upper-left, 4-bank radiators right-front
    camera.position.set(2.65, 1.32, 4.45);
    camera.lookAt(0, 0.08, 0);

    const tx = buildOilCooledTransformer(mats);
    tx.scale.setScalar(1.0);
    root.add(tx);
  } else if (variant === "dry-type") {
    // Match DryTypeTransformers.webp 3/4 angle showing coils + right galvanized nameplate
    camera.position.set(2.45, 1.08, 4.25);
    camera.lookAt(0.05, 0.02, 0);

    const dryTx = buildDryTypeTransformer(mats);
    dryTx.scale.setScalar(1.0);
    root.add(dryTx);
  } else if (variant === "panel") {
    // Match PowerDistributionPanel.webp front-left 3/4 angle showing left wall, conduit sleeves & 3 bays
    camera.position.set(-2.25, 1.05, 4.25);
    camera.lookAt(0.02, 0.02, 0);

    const panel = buildPowerDistributionPanel(mats);
    panel.scale.setScalar(1.0);
    root.add(panel);
  } else if (variant === "lbs") {
    // Match LoadBreakSwitch.png 3/4 angle framing open left doors, top copper flags & plinth
    camera.position.set(2.35, 1.05, 4.35);
    camera.lookAt(-0.14, 0.04, 0);

    const lbs = buildLoadBreakSwitch(mats, blades);
    lbs.scale.setScalar(1.0);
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
