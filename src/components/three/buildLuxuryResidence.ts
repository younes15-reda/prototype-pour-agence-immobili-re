import * as THREE from 'three';

export interface LuxuryResidenceRig {
  root: THREE.Group;
  roofGroup: THREE.Group;
  pergolaGroup: THREE.Group;
  glassFacadeGroup: THREE.Group;
  waterMesh: THREE.Mesh;
  starsPoints: THREE.Points;
  updateLighting: (nightBlend: number, elapsedTime: number) => void;
  updateExplode: (explodeAmount: number, hideRoofForPlan?: boolean) => void;
  dispose: () => void;
}

interface BuildOptions {
  isMobile?: boolean;
}

export function buildLuxuryResidence(
  scene: THREE.Scene,
  options: BuildOptions = {}
): LuxuryResidenceRig {
  const { isMobile = false } = options;

  const disposables: Array<{ dispose: () => void }> = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposables.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    disposables.push(m);
    return m;
  };

  const root = new THREE.Group();
  scene.add(root);

  // ── Architectural Material Palette (Chalk Limestone, Mineral Cypress, Terracotta) ─
  const matChalkStone = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xeceae3,
      roughness: 0.74,
      metalness: 0.03,
    })
  );
  const matMineralStone = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd0cec6,
      roughness: 0.82,
      metalness: 0.04,
    })
  );
  const matCypressSlate = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x132421,
      roughness: 0.58,
      metalness: 0.16,
    })
  );
  const matWalnut = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x523824,
      roughness: 0.6,
      metalness: 0.05,
    })
  );
  const matTerracotta = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xb8432b,
      roughness: 0.62,
      metalness: 0.08,
    })
  );
  const matClayAccent = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe86f52,
      roughness: 0.45,
      metalness: 0.12,
    })
  );
  const matBlackSteel = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1d2624,
      roughness: 0.35,
      metalness: 0.78,
    })
  );
  const matLinen = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf4f3ef,
      roughness: 0.92,
      metalness: 0.0,
    })
  );
  const matTeak = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x6f4d35,
      roughness: 0.72,
      metalness: 0.04,
    })
  );
  const matForestMarble = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x142b25,
      roughness: 0.24,
      metalness: 0.18,
    })
  );
  const matGlass = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xaed4cf,
      transparent: true,
      opacity: 0.26,
      roughness: 0.08,
      metalness: 0.1,
      reflectivity: 0.85,
      depthWrite: false,
    })
  );
  const matSmokeGlass = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x1f302c,
      transparent: true,
      opacity: 0.46,
      roughness: 0.14,
      metalness: 0.22,
      depthWrite: false,
    })
  );
  const matFoliage = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e4439,
      roughness: 0.84,
      metalness: 0.02,
    })
  );

  // Emissive architectural lamps animated on Day <-> Night switch
  const matWarmLamp = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfff3e0,
      emissive: 0xffb36b,
      emissiveIntensity: 0.3,
      roughness: 0.25,
    })
  );
  const matCoveStrip = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfbe7d0,
      emissive: 0xe89c5e,
      emissiveIntensity: 0.22,
      roughness: 0.3,
    })
  );
  const matPoolLed = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x99f6e4,
      emissive: 0x2dd4bf,
      emissiveIntensity: 0.14,
      roughness: 0.2,
    })
  );
  const matFireEmber = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe86f52,
      emissive: 0xd94e28,
      emissiveIntensity: 0.75,
      roughness: 0.4,
    })
  );
  const matWater = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x197870,
      emissive: 0x0a3d38,
      emissiveIntensity: 0.1,
      roughness: 0.1,
      metalness: 0.15,
      transparent: true,
      opacity: 0.88,
    })
  );

  const addBox = (
    parent: THREE.Object3D,
    size: [number, number, number],
    pos: [number, number, number],
    mat: THREE.Material,
    castShadow = !isMobile,
    receiveShadow = !isMobile
  ) => {
    const mesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(...size)), mat);
    mesh.position.set(...pos);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = receiveShadow;
    parent.add(mesh);
    return mesh;
  };

  // ── 1. Base Plinth & Architectural Grounding ───────────────────────────────
  const baseGroup = new THREE.Group();
  root.add(baseGroup);

  addBox(baseGroup, [11.6, 0.42, 9.6], [0, -0.21, 0.2], matCypressSlate, false, true);
  addBox(baseGroup, [11.7, 0.05, 9.7], [0, -0.02, 0.2], matTerracotta, false, false);
  addBox(baseGroup, [9.8, 0.16, 5.1], [0, 0.08, -1.35], matChalkStone, false, true);

  // Front Terrace: Teak Lounge + Infinity Pool Surround
  addBox(baseGroup, [5.1, 0.14, 3.3], [-2.35, 0.07, 2.75], matTeak, false, true);
  addBox(baseGroup, [4.7, 0.14, 3.3], [2.55, 0.07, 2.75], matMineralStone, false, true);

  // Infinity Pool
  addBox(baseGroup, [3.9, 0.18, 2.4], [2.55, 0.06, 2.75], matCypressSlate, false, true);
  const waterGeo = trackGeo(new THREE.PlaneGeometry(3.75, 2.25, isMobile ? 6 : 12, isMobile ? 5 : 10));
  waterGeo.rotateX(-Math.PI / 2);
  const waterMesh = new THREE.Mesh(waterGeo, matWater);
  waterMesh.position.set(2.55, 0.175, 2.75);
  baseGroup.add(waterMesh);

  addBox(baseGroup, [3.7, 0.03, 0.04], [2.55, 0.14, 1.66], matPoolLed, false, false);
  addBox(baseGroup, [3.7, 0.03, 0.04], [2.55, 0.14, 3.84], matPoolLed, false, false);

  // Pool Loungers (2)
  [-0.55, 0.45].forEach((offsetX) => {
    const lx = 1.05 + offsetX;
    addBox(baseGroup, [0.58, 0.12, 1.35], [lx, 0.2, 2.7], matLinen);
    const backrest = addBox(baseGroup, [0.58, 0.08, 0.48], [lx, 0.34, 2.02], matLinen);
    backrest.rotation.x = 0.45;
  });

  // Outdoor Firepit Lounge
  addBox(baseGroup, [2.2, 0.24, 0.65], [-2.55, 0.26, 2.0], matLinen);
  addBox(baseGroup, [2.2, 0.45, 0.16], [-2.55, 0.42, 1.75], matLinen);
  addBox(baseGroup, [0.65, 0.24, 1.45], [-3.55, 0.26, 2.65], matLinen);
  const fireBowl = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.46, 0.38, 0.22, 16)),
    matCypressSlate
  );
  fireBowl.position.set(-2.35, 0.25, 2.95);
  baseGroup.add(fireBowl);
  const fireCore = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.28, 0.22, 0.08, 14)),
    matFireEmber
  );
  fireCore.position.set(-2.35, 0.36, 2.95);
  baseGroup.add(fireCore);

  // ── 2. Interior Structural Walls & Room Zones ──────────────────────────────
  const interiorGroup = new THREE.Group();
  root.add(interiorGroup);

  addBox(interiorGroup, [9.8, 3.05, 0.22], [0, 1.65, -3.79], matChalkStone);
  addBox(interiorGroup, [0.22, 3.05, 3.2], [-4.79, 1.65, -2.25], matTerracotta);
  addBox(interiorGroup, [0.22, 3.05, 1.3], [-4.79, 1.65, 0.5], matTerracotta);

  // Walnut floor inlay for Suite Parentale
  addBox(interiorGroup, [4.55, 0.03, 2.15], [-2.4, 0.175, -0.05], matWalnut, false, true);

  // Interior architectural partitions
  addBox(interiorGroup, [0.14, 2.35, 2.4], [0.0, 1.32, -2.45], matMineralStone);
  for (let i = 0; i < 6; i++) {
    addBox(interiorGroup, [0.08, 2.4, 0.1], [-3.8 + i * 0.55, 1.35, -1.15], matWalnut);
  }

  // ── 3. ROOM A: SALON PANORAMIQUE ───────────────────────────────────────────
  addBox(interiorGroup, [2.1, 2.85, 0.28], [2.45, 1.56, -3.52], matTerracotta);
  addBox(interiorGroup, [2.16, 2.8, 0.03], [2.45, 1.56, -3.65], matCoveStrip, false, false);
  addBox(interiorGroup, [1.45, 0.85, 0.05], [2.45, 1.65, -3.36], matForestMarble);
  addBox(interiorGroup, [1.25, 0.08, 0.18], [2.45, 0.42, -3.38], matFireEmber, false, false);

  addBox(interiorGroup, [3.2, 0.025, 2.4], [2.4, 0.175, -1.2], matMineralStone, false, true);
  addBox(interiorGroup, [2.45, 0.34, 0.86], [2.45, 0.34, -0.55], matLinen);
  addBox(interiorGroup, [2.45, 0.42, 0.2], [2.45, 0.62, -0.22], matLinen);
  addBox(interiorGroup, [0.85, 0.34, 1.55], [3.25, 0.34, -1.55], matLinen);
  addBox(interiorGroup, [0.32, 0.26, 0.14], [1.75, 0.6, -0.38], matTerracotta);
  addBox(interiorGroup, [0.32, 0.26, 0.14], [2.85, 0.6, -0.38], matTerracotta);

  // Forest Marble & Black Steel coffee table
  addBox(interiorGroup, [1.1, 0.08, 0.72], [2.25, 0.44, -1.55], matForestMarble);
  addBox(interiorGroup, [0.85, 0.22, 0.5], [2.25, 0.28, -1.55], matBlackSteel);

  const ringChandelier = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.65, 0.032, 8, 28)),
    matWarmLamp
  );
  ringChandelier.rotation.x = Math.PI / 2;
  ringChandelier.position.set(2.4, 2.55, -1.25);
  interiorGroup.add(ringChandelier);

  // ── 4. ROOM B: CUISINE & ÎLOT MINÉRAL ──────────────────────────────────────
  addBox(interiorGroup, [3.8, 2.45, 0.55], [-2.45, 1.38, -3.4], matCypressSlate);
  addBox(interiorGroup, [1.15, 1.85, 0.58], [-1.2, 1.38, -3.38], matSmokeGlass);
  addBox(interiorGroup, [1.05, 1.75, 0.04], [-1.2, 1.38, -3.62], matCoveStrip, false, false);

  // Monolithic Limestone Island + Terracotta Accent Top
  addBox(interiorGroup, [2.3, 0.86, 0.92], [-2.45, 0.58, -2.1], matChalkStone);
  addBox(interiorGroup, [2.36, 0.07, 1.02], [-2.45, 1.03, -2.08], matForestMarble);

  [-3.15, -2.45, -1.75].forEach((sx) => {
    const leg = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.04, 0.05, 0.65, 10)),
      matBlackSteel
    );
    leg.position.set(sx, 0.48, -1.45);
    interiorGroup.add(leg);
    const seat = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.18, 0.17, 0.07, 12)),
      matTerracotta
    );
    seat.position.set(sx, 0.82, -1.45);
    interiorGroup.add(seat);
  });

  addBox(interiorGroup, [1.85, 0.05, 0.08], [-2.45, 2.28, -2.1], matWarmLamp, false, false);

  // ── 5. ROOM C: SUITE PARENTALE ─────────────────────────────────────────────
  addBox(interiorGroup, [1.95, 0.24, 2.05], [-2.6, 0.28, -0.05], matWalnut);
  addBox(interiorGroup, [1.75, 0.22, 1.85], [-2.6, 0.46, 0.0], matLinen);
  addBox(interiorGroup, [1.76, 0.09, 0.72], [-2.6, 0.55, 0.48], matTerracotta);
  addBox(interiorGroup, [0.68, 0.14, 0.36], [-2.98, 0.6, -0.68], matLinen);
  addBox(interiorGroup, [0.68, 0.14, 0.36], [-2.22, 0.6, -0.68], matLinen);
  addBox(interiorGroup, [2.4, 1.45, 0.12], [-2.6, 0.9, -0.96], matWalnut);

  [-3.68, -1.52].forEach((bx) => {
    addBox(interiorGroup, [0.42, 0.36, 0.4], [bx, 0.34, -0.78], matCypressSlate);
    const globe = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.1, 10, 10)),
      matWarmLamp
    );
    globe.position.set(bx, 0.66, -0.78);
    interiorGroup.add(globe);
  });

  addBox(interiorGroup, [0.55, 2.2, 1.5], [-4.38, 1.25, 0.05], matSmokeGlass);
  addBox(interiorGroup, [0.04, 2.0, 1.35], [-4.62, 1.25, 0.05], matCoveStrip, false, false);

  // ── 6. EXPLODABLE GLASS CURTAIN WALLS ────────────────────────────────────
  const glassFacadeGroup = new THREE.Group();
  root.add(glassFacadeGroup);

  addBox(glassFacadeGroup, [9.5, 2.95, 0.05], [0, 1.62, 1.12], matGlass, false, false);
  addBox(glassFacadeGroup, [0.05, 2.95, 4.9], [4.84, 1.62, -1.35], matGlass, false, false);

  [-4.7, -2.4, 0, 2.4, 4.84].forEach((mx) => {
    addBox(glassFacadeGroup, [0.07, 3.0, 0.09], [mx, 1.65, 1.13], matBlackSteel);
  });
  [-3.7, -1.3, 1.13].forEach((mz) => {
    addBox(glassFacadeGroup, [0.09, 3.0, 0.07], [4.84, 1.65, mz], matBlackSteel);
  });

  // ── 7. EXPLODABLE ROOF & BIOCLIMATIC PERGOLA ───────────────────────────────
  const roofGroup = new THREE.Group();
  root.add(roofGroup);

  addBox(roofGroup, [5.6, 0.24, 5.5], [-2.25, 3.22, -1.35], matChalkStone);
  addBox(roofGroup, [4.6, 0.24, 1.75], [2.75, 3.22, -3.22], matChalkStone);
  addBox(roofGroup, [4.6, 0.24, 1.75], [2.75, 3.22, 0.52], matChalkStone);
  addBox(roofGroup, [1.4, 0.24, 2.05], [4.35, 3.22, -1.35], matChalkStone);
  addBox(roofGroup, [1.1, 0.24, 2.05], [0.95, 3.22, -1.35], matChalkStone);
  addBox(roofGroup, [2.3, 0.06, 2.0], [2.65, 3.28, -1.35], matGlass, false, false);
  addBox(roofGroup, [10.15, 0.09, 5.55], [0, 3.35, -1.35], matBlackSteel);
  addBox(roofGroup, [9.7, 0.03, 5.1], [0, 3.09, -1.35], matCoveStrip, false, false);

  const pergolaGroup = new THREE.Group();
  root.add(pergolaGroup);

  addBox(pergolaGroup, [4.9, 0.14, 0.12], [-2.4, 3.26, 3.7], matBlackSteel);
  addBox(pergolaGroup, [0.12, 0.14, 2.6], [-4.8, 3.26, 2.4], matBlackSteel);
  addBox(pergolaGroup, [0.12, 0.14, 2.6], [0.0, 3.26, 2.4], matBlackSteel);
  addBox(pergolaGroup, [0.11, 3.1, 0.11], [-4.8, 1.7, 3.65], matCypressSlate);
  addBox(pergolaGroup, [0.11, 3.1, 0.11], [0.0, 1.7, 3.65], matCypressSlate);

  for (let i = 0; i < 9; i++) {
    const blade = addBox(
      pergolaGroup,
      [4.65, 0.04, 0.12],
      [-2.4, 3.26, 1.35 + i * 0.27],
      matClayAccent,
      false,
      false
    );
    blade.rotation.x = 0.28;
  }

  // ── 8. Mediterranean Cypress Trees ─────────────────────────────────────────
  const createCypressTree = (x: number, z: number, scale = 1) => {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.06, 0.09, 0.85, 8)),
      matWalnut
    );
    trunk.position.y = 0.42;
    tree.add(trunk);

    const crown1 = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.45, 1.9, 8)), matFoliage);
    crown1.position.y = 1.65;
    crown1.castShadow = !isMobile;
    tree.add(crown1);

    const crown2 = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.32, 1.3, 8)), matFoliage);
    crown2.position.y = 2.35;
    tree.add(crown2);

    tree.position.set(x, 0.0, z);
    tree.scale.setScalar(scale);
    root.add(tree);
  };

  createCypressTree(-5.35, -3.2, 1.05);
  createCypressTree(-5.35, 3.85, 0.88);
  createCypressTree(5.35, -3.35, 1.1);

  // ── 9. Subtle Night Sky Stars ──────────────────────────────────────────────
  const starCount = isMobile ? 60 : 140;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const radius = 16 + Math.random() * 14;
    starPos[i * 3] = Math.cos(theta) * radius;
    starPos[i * 3 + 1] = 4 + Math.random() * 12;
    starPos[i * 3 + 2] = Math.sin(theta) * radius;
  }
  const starGeo = trackGeo(new THREE.BufferGeometry());
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = trackMat(
    new THREE.PointsMaterial({
      color: 0xf7f6f2,
      size: 0.13,
      transparent: true,
      opacity: 0.0,
    })
  );
  const starsPoints = new THREE.Points(starGeo, starMat);
  scene.add(starsPoints);

  // ── 10. Day / Night Lighting Rig ───────────────────────────────────────────
  const hemiLight = new THREE.HemisphereLight(0xf7f6f2, 0x354743, 1.15);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff1dc, 2.05);
  sunLight.position.set(11, 13, 9);
  if (!isMobile) {
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 36;
    sunLight.shadow.camera.left = -9;
    sunLight.shadow.camera.right = 9;
    sunLight.shadow.camera.top = 9;
    sunLight.shadow.camera.bottom = -9;
    sunLight.shadow.bias = -0.0005;
  }
  scene.add(sunLight);

  const rimLight = new THREE.DirectionalLight(0x9be0d6, 0.52);
  rimLight.position.set(-10, 6, -8);
  scene.add(rimLight);

  const salonLight = new THREE.PointLight(0xffb56b, 0.4, 9, 1.6);
  salonLight.position.set(2.4, 2.35, -1.25);
  root.add(salonLight);

  const kitchenLight = new THREE.PointLight(0xffbe7b, 0.35, 8, 1.6);
  kitchenLight.position.set(-2.45, 2.15, -2.1);
  root.add(kitchenLight);

  const suiteLight = new THREE.PointLight(0xffab62, 0.3, 7, 1.6);
  suiteLight.position.set(-2.6, 1.8, -0.1);
  root.add(suiteLight);

  const poolLight = new THREE.PointLight(0x2dd4bf, 0.2, 6, 1.8);
  poolLight.position.set(2.55, 0.55, 2.75);
  root.add(poolLight);

  const fireLight = new THREE.PointLight(0xe86f52, 0.3, 5.5, 1.8);
  fireLight.position.set(-2.35, 0.75, 2.95);
  root.add(fireLight);

  const daySkyColor = new THREE.Color(0xe6ecea);
  const nightSkyColor = new THREE.Color(0x091614);
  const dayHemiSky = new THREE.Color(0xf7f6f2);
  const nightHemiSky = new THREE.Color(0x234447);
  const dayHemiGround = new THREE.Color(0x7c8581);
  const nightHemiGround = new THREE.Color(0x091614);
  const daySunColor = new THREE.Color(0xfff1dc);
  const nightMoonColor = new THREE.Color(0x7099c4);

  const updateLighting = (nightBlend: number, elapsedTime: number) => {
    const t = THREE.MathUtils.clamp(nightBlend, 0, 1);

    waterMesh.position.y = 0.172 + Math.sin(elapsedTime * 1.6) * 0.008;
    const flicker = 1 + Math.sin(elapsedTime * 7.3) * 0.1 + Math.cos(elapsedTime * 11.1) * 0.06;

    if (scene.background instanceof THREE.Color) {
      scene.background.lerpColors(daySkyColor, nightSkyColor, t);
    }

    hemiLight.color.lerpColors(dayHemiSky, nightHemiSky, t);
    hemiLight.groundColor.lerpColors(dayHemiGround, nightHemiGround, t);
    hemiLight.intensity = THREE.MathUtils.lerp(1.18, 0.48, t);

    sunLight.color.lerpColors(daySunColor, nightMoonColor, t);
    sunLight.intensity = THREE.MathUtils.lerp(2.1, 0.65, t);
    sunLight.position.set(
      THREE.MathUtils.lerp(11, -7, t),
      THREE.MathUtils.lerp(13, 14, t),
      THREE.MathUtils.lerp(9, -6, t)
    );

    rimLight.intensity = THREE.MathUtils.lerp(0.5, 0.85, t);

    salonLight.intensity = THREE.MathUtils.lerp(0.35, 3.8, t);
    kitchenLight.intensity = THREE.MathUtils.lerp(0.3, 3.2, t);
    suiteLight.intensity = THREE.MathUtils.lerp(0.25, 2.8, t);
    poolLight.intensity = THREE.MathUtils.lerp(0.15, 2.9, t);
    fireLight.intensity = THREE.MathUtils.lerp(0.3, 2.8, t) * flicker;

    matWarmLamp.emissiveIntensity = THREE.MathUtils.lerp(0.3, 2.1, t);
    matCoveStrip.emissiveIntensity = THREE.MathUtils.lerp(0.2, 1.65, t);
    matPoolLed.emissiveIntensity = THREE.MathUtils.lerp(0.15, 2.0, t);
    matFireEmber.emissiveIntensity = THREE.MathUtils.lerp(0.7, 2.3, t) * flicker;
    matWater.emissiveIntensity = THREE.MathUtils.lerp(0.08, 0.52, t);
    starMat.opacity = THREE.MathUtils.lerp(0.0, 0.82, Math.max(0, (t - 0.3) / 0.7));
  };

  const updateExplode = (explodeAmount: number, hideRoofForPlan = false) => {
    const e = THREE.MathUtils.clamp(explodeAmount, 0, 1);
    roofGroup.visible = !hideRoofForPlan;
    pergolaGroup.visible = !hideRoofForPlan;
    roofGroup.position.y = e * 2.85;
    pergolaGroup.position.y = e * 3.45;
    glassFacadeGroup.position.y = e * 1.35;
    matGlass.opacity = THREE.MathUtils.lerp(0.26, 0.07, e);
  };

  const dispose = () => {
    scene.remove(root);
    scene.remove(starsPoints);
    scene.remove(hemiLight);
    scene.remove(sunLight);
    scene.remove(rimLight);
    disposables.forEach((d) => d.dispose());
  };

  return {
    root,
    roofGroup,
    pergolaGroup,
    glassFacadeGroup,
    waterMesh,
    starsPoints,
    updateLighting,
    updateExplode,
    dispose,
  };
}
