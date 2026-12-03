import * as THREE from "three";

export interface DioramaController {
  root: THREE.Group;
  update: (elapsedSeconds: number, pointerX?: number, pointerY?: number) => void;
  dispose: () => void;
}

/** Deterministic PRNG so procedural placement & flicker never drift randomly across builds */
function createSeededRng(seed = 20261031) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

function createPumpkinGeometry(radius: number, ribs = 12): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(radius, 36, 24);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const angle = Math.atan2(z, x);
    const radial = Math.sqrt(x * x + z * z);
    const normY = y / radius;

    // Oblate squash + pronounced vertical ribs + slight stem indentation at top
    const ribFactor = 1 + 0.085 * Math.cos(angle * ribs) * (1 - Math.abs(normY) * 0.65);
    const topDimple = normY > 0.72 ? 1 - (normY - 0.72) * 0.45 : 1;
    const flatBottom = normY < -0.78 ? -0.78 * radius * 0.78 : y * 0.78;

    pos.setXYZ(i, x * ribFactor, flatBottom * topDimple, z * ribFactor);
    if (radial < 0.001 && y > 0) {
      pos.setY(i, y * 0.64);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

function buildJackOLantern(
  scale: number,
  rindMat: THREE.Material,
  stemMat: THREE.Material,
  emberMat: THREE.Material,
  addPointLight: boolean
): { group: THREE.Group; light?: THREE.PointLight; core: THREE.Mesh } {
  const group = new THREE.Group();
  const radius = 0.78 * scale;

  const body = new THREE.Mesh(createPumpkinGeometry(radius, 12), rindMat);
  body.position.y = radius * 0.72;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Curved stem emerging from top crown
  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, radius * 1.24, 0),
    new THREE.Vector3(0.05 * scale, radius * 1.48, -0.02 * scale),
    new THREE.Vector3(0.16 * scale, radius * 1.66, 0.04 * scale),
  ]);
  const stemGeo = new THREE.TubeGeometry(stemCurve, 10, 0.085 * scale, 7, false);
  const stem = new THREE.Mesh(stemGeo, stemMat);
  group.add(stem);

  // Inner glowing candle core + carved face cutouts mounted flush on front face (+Z)
  const core = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.42, 12, 10), emberMat);
  core.position.set(0, radius * 0.72, radius * 0.25);
  group.add(core);

  const eyeShape = new THREE.Shape();
  eyeShape.moveTo(-0.14 * scale, -0.08 * scale);
  eyeShape.lineTo(0.14 * scale, -0.04 * scale);
  eyeShape.lineTo(0.02 * scale, 0.16 * scale);
  eyeShape.closePath();

  const eyeGeo = new THREE.ExtrudeGeometry(eyeShape, {
    depth: 0.06 * scale,
    bevelEnabled: false,
  });

  const leftEye = new THREE.Mesh(eyeGeo, emberMat);
  leftEye.position.set(-0.24 * scale, radius * 0.88, radius * 0.86);
  leftEye.rotation.y = -0.26;
  leftEye.rotation.z = -0.14;
  group.add(leftEye);

  const rightEye = new THREE.Mesh(eyeGeo, emberMat);
  rightEye.position.set(0.24 * scale, radius * 0.88, radius * 0.86);
  rightEye.rotation.y = 0.26;
  rightEye.rotation.z = 0.14;
  rightEye.scale.x = -1;
  group.add(rightEye);

  // Jagged carved grin
  const mouthShape = new THREE.Shape();
  mouthShape.moveTo(-0.36 * scale, 0.04 * scale);
  mouthShape.lineTo(-0.22 * scale, -0.1 * scale);
  mouthShape.lineTo(-0.1 * scale, -0.02 * scale);
  mouthShape.lineTo(0, -0.12 * scale);
  mouthShape.lineTo(0.1 * scale, -0.02 * scale);
  mouthShape.lineTo(0.22 * scale, -0.1 * scale);
  mouthShape.lineTo(0.36 * scale, 0.04 * scale);
  mouthShape.lineTo(0.28 * scale, -0.18 * scale);
  mouthShape.lineTo(0.12 * scale, -0.22 * scale);
  mouthShape.lineTo(0, -0.16 * scale);
  mouthShape.lineTo(-0.12 * scale, -0.22 * scale);
  mouthShape.lineTo(-0.28 * scale, -0.18 * scale);
  mouthShape.closePath();

  const mouth = new THREE.Mesh(
    new THREE.ExtrudeGeometry(mouthShape, { depth: 0.06 * scale, bevelEnabled: false }),
    emberMat
  );
  mouth.position.set(0, radius * 0.62, radius * 0.89);
  group.add(mouth);

  let light: THREE.PointLight | undefined;
  if (addPointLight) {
    light = new THREE.PointLight(0xff6a26, 4.2 * scale, 7.5, 1.6);
    light.position.set(0, radius * 0.8, radius * 1.15);
    group.add(light);
  }

  return { group, light, core };
}

function buildCandle(
  height: number,
  radius: number,
  waxMat: THREE.Material,
  flameMat: THREE.Material
): { group: THREE.Group; flame: THREE.Mesh } {
  const group = new THREE.Group();
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.06, height, 14), waxMat);
  pillar.position.y = height * 0.5;
  group.add(pillar);

  const flame = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.45, radius * 1.45, 8), flameMat);
  flame.position.y = height + radius * 0.72;
  group.add(flame);

  return { group, flame };
}

function buildTeslaCoil(
  scale: number,
  ironMat: THREE.Material,
  copperMat: THREE.Material,
  bioMat: THREE.Material
): { group: THREE.Group; arcMesh: THREE.Mesh; light: THREE.PointLight } {
  const group = new THREE.Group();

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * scale, 0.34 * scale, 0.24 * scale, 12), ironMat);
  base.position.y = 0.12 * scale;
  group.add(base);

  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.11 * scale, 1.55 * scale, 12), ironMat);
  mast.position.y = 0.9 * scale;
  group.add(mast);

  // Stacked copper coil windings
  for (let i = 0; i < 6; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14 * scale, 0.028 * scale, 8, 18), copperMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = (0.55 + i * 0.14) * scale;
    group.add(ring);
  }

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.18 * scale, 14, 12), ironMat);
  orb.position.y = 1.72 * scale;
  group.add(orb);

  // Bio-electric Frankenstein arc halo
  const arcMesh = new THREE.Mesh(new THREE.TorusGeometry(0.26 * scale, 0.015 * scale, 6, 20), bioMat);
  arcMesh.position.y = 1.72 * scale;
  arcMesh.rotation.x = Math.PI / 3;
  group.add(arcMesh);

  const light = new THREE.PointLight(0x7cff4e, 1.8, 5.2, 2.0);
  light.position.set(0, 1.76 * scale, 0.25 * scale);
  group.add(light);

  return { group, arcMesh, light };
}

/**
 * Procedural Halloween × Frankenstein graveyard diorama derived from 5c2d04b81f2fcbef7bc229e30657345c.jpg.
 * Built strictly with Three.js primitives, curves, and instanced geometry.
 */
export function createGraveyardDioramaModel(): DioramaController {
  const root = new THREE.Group();
  const rng = createSeededRng(20261031);

  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // PBR materials
  const groundMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x0b090e,
      roughness: 0.95,
      metalness: 0.05,
    })
  );
  const rindMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x9b360e,
      roughness: 0.58,
      metalness: 0.02,
      clearcoat: 0.18,
      clearcoatRoughness: 0.5,
    })
  );
  const stemMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x2b2116,
      roughness: 0.9,
      metalness: 0.02,
    })
  );
  const emberMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xff9d3b,
      emissive: 0xff6a26,
      emissiveIntensity: 3.1,
      roughness: 0.3,
    })
  );
  const waxMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xe6dbc4,
      roughness: 0.52,
      metalness: 0.02,
    })
  );
  const stoneMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x201d28,
      roughness: 0.92,
      metalness: 0.08,
    })
  );
  const ironMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x1a1922,
      roughness: 0.45,
      metalness: 0.78,
    })
  );
  const copperMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xb56835,
      roughness: 0.28,
      metalness: 0.85,
    })
  );
  const bioMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x7cff4e,
      emissive: 0x39ff14,
      emissiveIntensity: 2.8,
      roughness: 0.2,
    })
  );
  const moonMat = track(
    new THREE.MeshBasicMaterial({
      color: 0xd8d0dc,
      transparent: true,
      opacity: 0.22,
    })
  );
  const leafMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xb54414,
      roughness: 0.72,
      side: THREE.DoubleSide,
    })
  );

  // 1. Ground terrain
  const groundGeo = track(new THREE.PlaneGeometry(26, 18, 28, 18));
  groundGeo.rotateX(-Math.PI / 2);
  const gPos = groundGeo.attributes.position;
  for (let i = 0; i < gPos.count; i++) {
    const gx = gPos.getX(i);
    const gz = gPos.getZ(i);
    const hill = gz < -2 ? (-gz - 2) * 0.14 : 0;
    const ripple = Math.sin(gx * 0.65) * Math.cos(gz * 0.7) * 0.08;
    gPos.setY(i, hill + ripple);
  }
  groundGeo.computeVertexNormals();
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.receiveShadow = true;
  root.add(ground);

  // 2. Foreground Left & Right Jack-o'-Lantern clusters (mirroring reference composition)
  const pumpkins: Array<{ light?: THREE.PointLight; core: THREE.Mesh; baseIntensity: number; phase: number }> = [];

  const leftHero = buildJackOLantern(1.22, rindMat, stemMat, emberMat, true);
  leftHero.group.position.set(-3.35, -0.02, 2.3);
  leftHero.group.rotation.y = 0.42;
  root.add(leftHero.group);
  pumpkins.push({ light: leftHero.light, core: leftHero.core, baseIntensity: 5.0, phase: 0 });

  const leftSmall = buildJackOLantern(0.64, rindMat, stemMat, emberMat, false);
  leftSmall.group.position.set(-1.9, -0.02, 2.55);
  leftSmall.group.rotation.y = 0.22;
  root.add(leftSmall.group);
  pumpkins.push({ core: leftSmall.core, baseIntensity: 2.5, phase: 1.4 });

  const rightHero = buildJackOLantern(1.36, rindMat, stemMat, emberMat, true);
  rightHero.group.position.set(3.25, -0.02, 2.15);
  rightHero.group.rotation.y = -0.44;
  root.add(rightHero.group);
  pumpkins.push({ light: rightHero.light, core: rightHero.core, baseIntensity: 5.4, phase: 2.6 });

  const rightSmall = buildJackOLantern(0.58, rindMat, stemMat, emberMat, false);
  rightSmall.group.position.set(1.8, -0.02, 2.48);
  rightSmall.group.rotation.y = -0.18;
  root.add(rightSmall.group);
  pumpkins.push({ core: rightSmall.core, baseIntensity: 2.2, phase: 3.7 });

  // 3. Dripping wax pillar candles flanking pumpkins
  const flames: Array<{ mesh: THREE.Mesh; phase: number }> = [];
  const candleSpecs = [
    { x: -2.42, z: 2.75, h: 0.62, r: 0.11 },
    { x: -1.3, z: 2.6, h: 0.38, r: 0.085 },
    { x: 2.38, z: 2.72, h: 0.56, r: 0.1 },
    { x: 4.35, z: 2.35, h: 0.66, r: 0.11 },
  ];
  candleSpecs.forEach((c, idx) => {
    const candle = buildCandle(c.h, c.r, waxMat, emberMat);
    candle.group.position.set(c.x, 0, c.z);
    root.add(candle.group);
    flames.push({ mesh: candle.flame, phase: idx * 1.3 });
  });

  // 4. Midground Gothic Gravestones & Celtic Cross
  const stoneSpecs = [
    { x: -2.5, z: -1.4, w: 0.72, h: 1.45, rotY: 0.14, rotZ: -0.04 },
    { x: -0.8, z: -2.1, w: 0.85, h: 1.8, rotY: 0.05, rotZ: 0.02 },
    { x: 1.4, z: -1.7, w: 0.76, h: 1.55, rotY: -0.12, rotZ: -0.03 },
    { x: 2.75, z: -2.3, w: 0.68, h: 1.35, rotY: -0.2, rotZ: 0.05 },
  ];
  stoneSpecs.forEach((s) => {
    const slab = new THREE.Mesh(track(new THREE.BoxGeometry(s.w, s.h, 0.22)), stoneMat);
    slab.position.set(s.x, s.h * 0.45, s.z);
    slab.rotation.set(0, s.rotY, s.rotZ);
    root.add(slab);
  });

  // Central Celtic Cross on stepped plinth
  const crossGroup = new THREE.Group();
  const plinth = new THREE.Mesh(track(new THREE.BoxGeometry(0.92, 0.35, 0.58)), stoneMat);
  plinth.position.y = 0.175;
  const shaft = new THREE.Mesh(track(new THREE.BoxGeometry(0.28, 2.1, 0.22)), stoneMat);
  shaft.position.y = 1.2;
  const crossbar = new THREE.Mesh(track(new THREE.BoxGeometry(1.05, 0.24, 0.2)), stoneMat);
  crossbar.position.y = 1.68;
  const ring = new THREE.Mesh(track(new THREE.TorusGeometry(0.32, 0.055, 8, 20)), stoneMat);
  ring.position.y = 1.68;
  crossGroup.add(plinth, shaft, crossbar, ring);
  crossGroup.position.set(0.15, 0.12, -2.55);
  root.add(crossGroup);

  // 5. Frankenstein Lab Tesla Coils flanking the graveyard ridge
  const leftCoil = buildTeslaCoil(0.95, ironMat, copperMat, bioMat);
  leftCoil.group.position.set(-4.3, 0.05, -0.35);
  root.add(leftCoil.group);

  const rightCoil = buildTeslaCoil(0.95, ironMat, copperMat, bioMat);
  rightCoil.group.position.set(4.35, 0.05, -0.5);
  root.add(rightCoil.group);

  // 6. Distant Gothic Manor Spire Silhouette + Full Moon
  const spireGroup = new THREE.Group();
  const manorBody = new THREE.Mesh(track(new THREE.BoxGeometry(2.6, 2.2, 1.4)), stoneMat);
  manorBody.position.y = 1.1;
  const tower = new THREE.Mesh(track(new THREE.CylinderGeometry(0.36, 0.48, 3.2, 8)), stoneMat);
  tower.position.set(-0.4, 2.0, 0);
  const roof = new THREE.Mesh(track(new THREE.ConeGeometry(0.54, 1.4, 8)), stoneMat);
  roof.position.set(-0.4, 4.25, 0);
  const towerWindow = new THREE.Mesh(track(new THREE.PlaneGeometry(0.18, 0.34)), emberMat);
  towerWindow.position.set(-0.4, 2.4, 0.49);
  spireGroup.add(manorBody, tower, roof, towerWindow);
  spireGroup.position.set(3.4, 0.65, -6.2);
  spireGroup.rotation.y = -0.3;
  root.add(spireGroup);

  const moon = new THREE.Mesh(track(new THREE.CircleGeometry(1.75, 32)), moonMat);
  moon.position.set(0.9, 3.6, -8.5);
  root.add(moon);

  // 7. Instanced Autumn Leaves & Floating Embers
  const leafCount = 48;
  const leafGeo = track(new THREE.PlaneGeometry(0.16, 0.1));
  const leaves = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < leafCount; i++) {
    dummy.position.set((rng() - 0.5) * 9.5, 0.03, 1.2 + rng() * 2.4);
    dummy.rotation.set(-Math.PI / 2 + (rng() - 0.5) * 0.25, rng() * Math.PI * 2, 0);
    const s = 0.7 + rng() * 0.8;
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    leaves.setMatrixAt(i, dummy.matrix);
  }
  root.add(leaves);

  const emberCount = 26;
  const emberGeo = track(new THREE.SphereGeometry(0.025, 6, 6));
  const floatingEmbers = new THREE.InstancedMesh(emberGeo, emberMat, emberCount);
  const emberSeeds = Array.from({ length: emberCount }, () => ({
    x: (rng() - 0.5) * 8.5,
    yBase: 0.2 + rng() * 1.9,
    z: (rng() - 0.5) * 4.5 + 0.8,
    speed: 0.35 + rng() * 0.55,
    phase: rng() * Math.PI * 2,
  }));
  root.add(floatingEmbers);

  // Lighting rig matching the reference mood
  const ambient = new THREE.AmbientLight(0x282136, 1.35);
  root.add(ambient);

  const moonLight = new THREE.DirectionalLight(0x8e95b8, 1.2);
  moonLight.position.set(1.5, 6.5, -5.0);
  root.add(moonLight);

  // Track all geometries inside helper groups for clean disposal
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      track(obj.geometry);
    }
  });

  function update(elapsedSeconds: number, pointerX = 0, pointerY = 0) {
    // Subtle parallax sway
    root.rotation.y = pointerX * 0.05;
    root.rotation.x = pointerY * 0.025;

    for (const p of pumpkins) {
      const flicker = 1 + 0.14 * Math.sin(elapsedSeconds * 7.2 + p.phase) + 0.07 * Math.cos(elapsedSeconds * 13.5 + p.phase);
      if (p.light) {
        p.light.intensity = p.baseIntensity * flicker;
      }
      p.core.scale.setScalar(0.95 + 0.08 * Math.sin(elapsedSeconds * 6 + p.phase));
    }

    for (const f of flames) {
      const wobble = 1 + 0.18 * Math.sin(elapsedSeconds * 10.5 + f.phase);
      f.mesh.scale.set(1, wobble, 1);
      f.mesh.rotation.z = 0.08 * Math.sin(elapsedSeconds * 8.1 + f.phase);
    }

    // Frankenstein Tesla coil bio-electric rotation & pulse
    leftCoil.arcMesh.rotation.z = elapsedSeconds * 1.9;
    rightCoil.arcMesh.rotation.z = -elapsedSeconds * 1.9;
    const sparkPulse = 1.4 + 0.9 * Math.abs(Math.sin(elapsedSeconds * 4.5));
    leftCoil.light.intensity = sparkPulse;
    rightCoil.light.intensity = sparkPulse;

    // Drifting fireflies / embers
    for (let i = 0; i < emberCount; i++) {
      const s = emberSeeds[i];
      const y = s.yBase + ((elapsedSeconds * s.speed + s.phase) % 1.4);
      const x = s.x + Math.sin(elapsedSeconds * 1.4 + s.phase) * 0.18;
      dummy.position.set(x, y, s.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(0.8 + 0.4 * Math.sin(elapsedSeconds * 4 + s.phase));
      dummy.updateMatrix();
      floatingEmbers.setMatrixAt(i, dummy.matrix);
    }
    floatingEmbers.instanceMatrix.needsUpdate = true;
  }

  function dispose() {
    for (const item of disposables) {
      item.dispose();
    }
  }

  // Run initial frame at t=0 so reduced-motion renders cleanly even without loop
  update(0, 0, 0);

  return { root, update, dispose };
}
