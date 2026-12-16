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

function createArchitecturalTexture(
  kind: 'limestone' | 'oakPlanks' | 'slateTile' | 'marbleVein' | 'wovenRug' | 'waterRipple',
  repeatX: number,
  repeatY: number,
  disposables: Array<{ dispose: () => void }>
): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    if (kind === 'limestone') {
      ctx.fillStyle = '#eceae3';
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 1600; i++) {
        const x = (i * 73) % size;
        const y = (i * 137) % size;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(180,174,160,0.14)' : 'rgba(255,255,255,0.18)';
        ctx.fillRect(x, y, 3, 2);
      }
      ctx.strokeStyle = 'rgba(165,160,148,0.34)';
      ctx.lineWidth = 1.5;
      for (let y = 0; y < size; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(size, y);
        ctx.stroke();
      }
      for (let row = 0; row < 4; row++) {
        const offset = (row % 2) * 64;
        for (let x = offset; x < size; x += 128) {
          ctx.beginPath();
          ctx.moveTo(x, row * 64);
          ctx.lineTo(x, (row + 1) * 64);
          ctx.stroke();
        }
      }
    } else if (kind === 'oakPlanks') {
      ctx.fillStyle = '#8b6446';
      ctx.fillRect(0, 0, size, size);
      const plankH = 32;
      for (let row = 0; row < size / plankH; row++) {
        const y = row * plankH;
        const toneShift = (row % 3) * 8 - 8;
        ctx.fillStyle = `rgb(${132 + toneShift}, ${95 + Math.round(toneShift * 0.7)}, ${66 + Math.round(toneShift * 0.5)})`;
        ctx.fillRect(0, y + 1, size, plankH - 2);

        // Subtle fine grain lines
        ctx.strokeStyle = 'rgba(65, 42, 26, 0.14)';
        ctx.lineWidth = 1;
        for (let g = 0; g < 6; g++) {
          const gy = y + 4 + g * 4;
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(size, gy);
          ctx.stroke();
        }
        // Plank joints
        const jointX = ((row * 97) % 192) + 32;
        ctx.strokeStyle = 'rgba(46, 30, 18, 0.45)';
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(size, y);
        ctx.moveTo(jointX, y);
        ctx.lineTo(jointX, y + plankH);
        ctx.stroke();
      }
    } else if (kind === 'slateTile') {
      ctx.fillStyle = '#333b3b';
      ctx.fillRect(0, 0, size, size);
      for (let y = 0; y < size; y += 64) {
        for (let x = 0; x < size; x += 64) {
          const v = ((x + y) % 128 === 0) ? 5 : -4;
          ctx.fillStyle = `rgb(${54 + v}, ${61 + v}, ${62 + v})`;
          ctx.fillRect(x + 2, y + 2, 60, 60);
        }
      }
      ctx.strokeStyle = 'rgba(18,22,22,0.75)';
      ctx.lineWidth = 2;
      for (let p = 0; p < size; p += 64) {
        ctx.beginPath();
        ctx.moveTo(0, p);
        ctx.lineTo(size, p);
        ctx.moveTo(p, 0);
        ctx.lineTo(p, size);
        ctx.stroke();
      }
    } else if (kind === 'marbleVein') {
      ctx.fillStyle = '#e7e4dc';
      ctx.fillRect(0, 0, size, size);
      ctx.strokeStyle = 'rgba(110, 108, 102, 0.25)';
      ctx.lineWidth = 2;
      for (let v = 0; v < 7; v++) {
        ctx.beginPath();
        let px = 0;
        let py = (v * 37) % size;
        ctx.moveTo(px, py);
        for (let step = 1; step <= 8; step++) {
          px = step * (size / 8);
          py = py + (((step + v) % 2 === 0) ? 14 : -11);
          ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    } else if (kind === 'wovenRug') {
      ctx.fillStyle = '#dedad0';
      ctx.fillRect(0, 0, size, size);
      for (let y = 0; y < size; y += 6) {
        ctx.fillStyle = y % 12 === 0 ? 'rgba(195,189,176,0.35)' : 'rgba(255,255,255,0.22)';
        ctx.fillRect(0, y, size, 2);
      }
      for (let x = 0; x < size; x += 8) {
        ctx.fillStyle = 'rgba(165,160,148,0.18)';
        ctx.fillRect(x, 0, 2, size);
      }
    } else if (kind === 'waterRipple') {
      ctx.fillStyle = '#146f68';
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 24; i++) {
        const y = i * 11;
        ctx.strokeStyle = 'rgba(153, 246, 228, 0.16)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let x = 0; x <= size; x += 16) {
          const wy = y + Math.sin((x / size) * Math.PI * 2 + i) * 3;
          if (x === 0) ctx.moveTo(x, wy);
          else ctx.lineTo(x, wy);
        }
        ctx.stroke();
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  disposables.push(texture);
  return texture;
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

  // ── Procedural Architectural Textures ──────────────────────────────────────
  const texLimestone = createArchitecturalTexture('limestone', 5, 3, disposables);
  const texOakFloor = createArchitecturalTexture('oakPlanks', 4, 3, disposables);
  const texTeakDeck = createArchitecturalTexture('oakPlanks', 5, 3, disposables);
  const texSlateFloor = createArchitecturalTexture('slateTile', 3, 5, disposables);
  const texMarble = createArchitecturalTexture('marbleVein', 2, 1, disposables);
  const texRug = createArchitecturalTexture('wovenRug', 4, 3, disposables);
  const texWater = createArchitecturalTexture('waterRipple', 3, 2, disposables);

  // ── Architectural Material Palette ─────────────────────────────────────────
  const matChalkStone = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf0eee8,
      map: texLimestone,
      roughness: 0.72,
      metalness: 0.03,
    })
  );
  const matMineralStone = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd9d6cd,
      map: texLimestone,
      roughness: 0.8,
      metalness: 0.04,
    })
  );
  const matCypressSlate = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x162925,
      roughness: 0.56,
      metalness: 0.14,
    })
  );
  const matBathSlate = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x424a4b,
      map: texSlateFloor,
      roughness: 0.45,
      metalness: 0.12,
    })
  );
  const matWalnutFloor = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x9b714f,
      map: texOakFloor,
      roughness: 0.55,
      metalness: 0.05,
    })
  );
  const matWalnut = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x5c3e28,
      roughness: 0.58,
      metalness: 0.05,
    })
  );
  const matTerracotta = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xb8432b,
      roughness: 0.62,
      metalness: 0.07,
    })
  );
  const matClayAccent = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe86f52,
      roughness: 0.46,
      metalness: 0.1,
    })
  );
  const matBlackSteel = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1a2220,
      roughness: 0.34,
      metalness: 0.78,
    })
  );
  const matChrome = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd9dfde,
      roughness: 0.2,
      metalness: 0.88,
    })
  );
  const matLinen = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf4f3ef,
      roughness: 0.9,
      metalness: 0.0,
    })
  );
  const matWovenRug = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xebe8df,
      map: texRug,
      roughness: 0.95,
      metalness: 0.0,
    })
  );
  const matTeak = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x865d3f,
      map: texTeakDeck,
      roughness: 0.68,
      metalness: 0.04,
    })
  );
  const matForestMarble = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x172e28,
      roughness: 0.24,
      metalness: 0.16,
    })
  );
  const matLightMarble = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf3f1eb,
      map: texMarble,
      roughness: 0.26,
      metalness: 0.08,
    })
  );
  const matCeramicWhite = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfbfaf7,
      roughness: 0.18,
      metalness: 0.06,
    })
  );
  const matGlass = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xaed4cf,
      transparent: true,
      opacity: 0.25,
      roughness: 0.08,
      metalness: 0.1,
      reflectivity: 0.85,
      depthWrite: false,
    })
  );
  const matFrostedGlass = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xdfe7e5,
      transparent: true,
      opacity: 0.56,
      roughness: 0.42,
      metalness: 0.08,
      depthWrite: false,
    })
  );
  const matSmokeGlass = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x1f302c,
      transparent: true,
      opacity: 0.48,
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

  // Emissive lamps animated Day <-> Night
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
      color: 0x1c847b,
      map: texWater,
      emissive: 0x0a3d38,
      emissiveIntensity: 0.12,
      roughness: 0.12,
      metalness: 0.15,
      transparent: true,
      opacity: 0.9,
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

  // ── 1. Base Plinth & Exterior Terrace Deck ─────────────────────────────────
  const baseGroup = new THREE.Group();
  root.add(baseGroup);

  // Pavilion ground slab spans x: [-6.0 .. +4.8] (10.8m), z: [-3.8 .. +4.4]
  addBox(baseGroup, [12.8, 0.42, 9.8], [-0.55, -0.21, 0.25], matCypressSlate, false, true);
  addBox(baseGroup, [12.9, 0.05, 9.9], [-0.55, -0.02, 0.25], matTerracotta, false, false);
  // Main interior floor slab
  addBox(baseGroup, [10.8, 0.16, 5.1], [-0.55, 0.08, -1.35], matChalkStone, false, true);

  // Terrace: West Teak Lounge Deck & East Mineral Pool Surround
  addBox(baseGroup, [6.2, 0.14, 3.3], [-2.85, 0.07, 2.75], matTeak, false, true);
  addBox(baseGroup, [4.6, 0.14, 3.3], [2.55, 0.07, 2.75], matMineralStone, false, true);

  // Frameless Glass Terrace Balustrade along South & East edges
  addBox(baseGroup, [10.8, 0.85, 0.04], [-0.55, 0.56, 4.38], matGlass, false, false);
  addBox(baseGroup, [0.04, 0.85, 3.3], [4.83, 0.56, 2.75], matGlass, false, false);
  [-5.95, -3.55, -1.15, 1.25, 3.65, 4.83].forEach((px) => {
    addBox(baseGroup, [0.05, 0.88, 0.05], [px, 0.56, 4.38], matBlackSteel, false, false);
  });

  // Infinity Pool
  addBox(baseGroup, [3.9, 0.18, 2.4], [2.45, 0.06, 2.75], matCypressSlate, false, true);
  const waterGeo = trackGeo(new THREE.PlaneGeometry(3.75, 2.25, isMobile ? 6 : 12, isMobile ? 5 : 10));
  waterGeo.rotateX(-Math.PI / 2);
  const waterMesh = new THREE.Mesh(waterGeo, matWater);
  waterMesh.position.set(2.45, 0.175, 2.75);
  baseGroup.add(waterMesh);

  addBox(baseGroup, [3.7, 0.03, 0.04], [2.45, 0.14, 1.66], matPoolLed, false, false);
  addBox(baseGroup, [3.7, 0.03, 0.04], [2.45, 0.14, 3.84], matPoolLed, false, false);

  // Pool Loungers (2) + side table
  [-0.55, 0.45].forEach((offsetX) => {
    const lx = 0.05 + offsetX;
    addBox(baseGroup, [0.58, 0.12, 1.38], [lx, 0.2, 2.72], matLinen);
    const backrest = addBox(baseGroup, [0.58, 0.08, 0.5], [lx, 0.35, 2.02], matLinen);
    backrest.rotation.x = 0.45;
  });

  // Outdoor Firepit Lounge (West Terrace Deck)
  addBox(baseGroup, [2.4, 0.24, 0.68], [-3.2, 0.26, 2.0], matLinen);
  addBox(baseGroup, [2.4, 0.45, 0.16], [-3.2, 0.42, 1.74], matLinen);
  addBox(baseGroup, [0.68, 0.24, 1.5], [-4.35, 0.26, 2.68], matLinen);
  const fireBowl = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.46, 0.38, 0.22, 16)),
    matCypressSlate
  );
  fireBowl.position.set(-3.1, 0.25, 2.98);
  baseGroup.add(fireBowl);
  const fireCore = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.28, 0.22, 0.08, 14)),
    matFireEmber
  );
  fireCore.position.set(-3.1, 0.36, 2.98);
  baseGroup.add(fireCore);

  // ── 2. Structural Exterior Walls & Architectural Partitions ─────────────────
  const interiorGroup = new THREE.Group();
  root.add(interiorGroup);

  // Back North Wall with high transom opening above bathroom
  addBox(interiorGroup, [10.8, 3.05, 0.22], [-0.55, 1.65, -3.79], matChalkStone);
  // High Bathroom Garden Transom Accent Frame (x: -5.45 .. -3.55)
  addBox(interiorGroup, [1.85, 0.42, 0.26], [-4.55, 2.48, -3.79], matGlass, false, false);

  // West Perimeter Wall (Terracotta exterior stone wrap)
  addBox(interiorGroup, [0.22, 3.05, 4.95], [-5.88, 1.65, -1.35], matTerracotta);

  // Interior architectural partitions between wings
  // Separation Kitchen/Suite (x: -3.22) from Bathroom Spa (west wing x: -5.75 .. -3.22)
  addBox(interiorGroup, [0.16, 2.85, 2.75], [-3.22, 1.56, -2.35], matBathSlate);
  addBox(interiorGroup, [0.16, 2.85, 1.2], [-3.22, 1.56, 0.48], matBathSlate); // Leaves doorway pass-through at z = -0.55

  // Partition between Kitchen & Salon (partial stone pylon)
  addBox(interiorGroup, [0.14, 2.4, 2.1], [0.18, 1.34, -2.6], matMineralStone);

  // Slatted walnut screen between Kitchen (North) & Suite Parentale (South)
  for (let i = 0; i < 6; i++) {
    addBox(interiorGroup, [0.08, 2.45, 0.1], [-2.85 + i * 0.52, 1.38, -1.2], matWalnut);
  }

  // ── 3. ROOM A: SALON PANORAMIQUE & SALLE À MANGER (East Wing) ───────────────
  // Textured woven bouclé rug + chimney hearth
  addBox(interiorGroup, [3.35, 0.025, 2.35], [2.45, 0.175, -1.15], matWovenRug, false, true);
  addBox(interiorGroup, [2.15, 2.85, 0.28], [2.55, 1.56, -3.52], matTerracotta);
  addBox(interiorGroup, [2.2, 2.8, 0.03], [2.55, 1.56, -3.65], matCoveStrip, false, false);
  addBox(interiorGroup, [1.5, 0.86, 0.05], [2.55, 1.65, -3.36], matForestMarble);
  addBox(interiorGroup, [1.3, 0.08, 0.18], [2.55, 0.42, -3.38], matFireEmber, false, false);

  // L-shaped sofa facing Mediterranean glazing + terracotta accent pillows
  addBox(interiorGroup, [2.45, 0.34, 0.86], [2.45, 0.34, -0.52], matLinen);
  addBox(interiorGroup, [2.45, 0.42, 0.2], [2.45, 0.62, -0.18], matLinen);
  addBox(interiorGroup, [0.85, 0.34, 1.6], [3.3, 0.34, -1.5], matLinen);
  addBox(interiorGroup, [0.34, 0.26, 0.14], [1.75, 0.6, -0.35], matTerracotta);
  addBox(interiorGroup, [0.34, 0.26, 0.14], [2.85, 0.6, -0.35], matTerracotta);

  // Coffee table in Forest Marble & Black Steel
  addBox(interiorGroup, [1.12, 0.07, 0.72], [2.25, 0.44, -1.52], matLightMarble);
  addBox(interiorGroup, [0.86, 0.22, 0.5], [2.25, 0.28, -1.52], matBlackSteel);

  // Compact Dining Table + 4 chairs near pass-through between Salon & Cuisine
  addBox(interiorGroup, [1.15, 0.06, 0.76], [0.95, 0.82, -2.55], matWalnut);
  addBox(interiorGroup, [0.16, 0.66, 0.42], [0.95, 0.48, -2.55], matBlackSteel);
  [
    [0.95, -3.05],
    [0.95, -2.05],
    [0.25, -2.55],
    [1.65, -2.55],
  ].forEach(([cx, cz]) => {
    addBox(interiorGroup, [0.34, 0.38, 0.34], [cx, 0.36, cz], matMineralStone);
  });

  const ringChandelier = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.65, 0.032, 8, 28)),
    matWarmLamp
  );
  ringChandelier.rotation.x = Math.PI / 2;
  ringChandelier.position.set(2.45, 2.58, -1.25);
  interiorGroup.add(ringChandelier);

  // ── 4. ROOM B: CUISINE OUVERTE & ÎLOT CALCAIRE (North-Center) ─────────────
  // Tall architectural cabinetry bank (off-white matte + matte black appliance niche)
  addBox(interiorGroup, [2.1, 2.55, 0.58], [-1.95, 1.42, -3.4], matLinen);
  addBox(interiorGroup, [0.95, 2.35, 0.6], [-0.4, 1.35, -3.38], matBlackSteel); // Fridge/oven column
  addBox(interiorGroup, [2.05, 1.15, 0.04], [-1.95, 1.38, -3.65], matCoveStrip, false, false);
  // Side sink counter return with chrome gooseneck faucet
  addBox(interiorGroup, [0.58, 0.88, 1.7], [-2.82, 0.58, -2.55], matLightMarble);
  addBox(interiorGroup, [0.06, 0.25, 0.06], [-2.82, 1.12, -2.55], matChrome);

  // Monolithic Waterfall Marble Island (matches room-kitchen.webp!)
  addBox(interiorGroup, [2.2, 0.88, 0.92], [-1.55, 0.58, -2.15], matLinen);
  addBox(interiorGroup, [2.28, 0.07, 1.0], [-1.55, 1.04, -2.15], matLightMarble);
  // Black induction cooktop inset on island
  addBox(interiorGroup, [0.76, 0.02, 0.46], [-1.55, 1.085, -2.2], matBlackSteel);

  // Three sculptural kitchen island stools facing south toward living/suite
  [-2.25, -1.55, -0.85].forEach((sx) => {
    const leg = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.04, 0.05, 0.64, 10)),
      matBlackSteel
    );
    leg.position.set(sx, 0.46, -1.48);
    interiorGroup.add(leg);
    const seat = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.18, 0.17, 0.08, 12)),
      matMineralStone
    );
    seat.position.set(sx, 0.81, -1.48);
    interiorGroup.add(seat);
  });

  // Linear recessed ceiling light over kitchen
  addBox(interiorGroup, [1.9, 0.04, 0.06], [-1.55, 2.38, -2.15], matWarmLamp, false, false);

  // ── 5. ROOM C: SUITE PARENTALE (South-Center) ──────────────────────────────
  // Warm brushed oak parquet floor
  addBox(interiorGroup, [3.2, 0.028, 2.25], [-1.5, 0.175, -0.02], matWalnutFloor, false, true);

  // Bed frame, plush linen duvet, terracotta throw, wide walnut slatted headboard
  addBox(interiorGroup, [1.88, 0.24, 2.02], [-1.55, 0.28, -0.02], matWalnut);
  addBox(interiorGroup, [1.7, 0.22, 1.84], [-1.55, 0.46, 0.02], matLinen);
  addBox(interiorGroup, [1.72, 0.09, 0.72], [-1.55, 0.55, 0.48], matTerracotta);
  addBox(interiorGroup, [0.64, 0.14, 0.36], [-1.92, 0.6, -0.66], matLinen);
  addBox(interiorGroup, [0.64, 0.14, 0.36], [-1.18, 0.6, -0.66], matLinen);
  addBox(interiorGroup, [2.75, 1.48, 0.1], [-1.55, 0.92, -0.98], matWalnut);

  // Side tables + suspended warm globes
  [-2.62, -0.48].forEach((bx) => {
    addBox(interiorGroup, [0.42, 0.36, 0.4], [bx, 0.34, -0.78], matCypressSlate);
    const globe = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.1, 10, 10)),
      matWarmLamp
    );
    globe.position.set(bx, 0.68, -0.78);
    interiorGroup.add(globe);
  });

  // Smoked glass wardrobe alcove (right border of Suite)
  addBox(interiorGroup, [0.48, 2.2, 1.4], [-0.15, 1.25, -0.08], matSmokeGlass);
  addBox(interiorGroup, [0.04, 2.0, 1.25], [0.06, 1.25, -0.08], matCoveStrip, false, false);

  // ── 6. ROOM D: SALLE DE BAIN SPA ARDOISE (West Wing x: -5.8..-3.3) ────────
  // Large-format charcoal slate porcelain floor
  addBox(interiorGroup, [2.45, 0.03, 4.65], [-4.55, 0.175, -1.35], matBathSlate, false, true);

  // Walk-in Frosted Glass Rain Shower Zone (Back North of West Wing)
  addBox(interiorGroup, [1.95, 2.15, 0.05], [-4.65, 1.22, -2.05], matFrostedGlass, false, false);
  // Ceiling rain showerhead
  addBox(interiorGroup, [0.36, 0.04, 0.36], [-4.55, 2.65, -2.85], matChrome, false, false);
  addBox(interiorGroup, [0.04, 0.4, 0.04], [-4.55, 2.85, -2.85], matChrome, false, false);

  // Sculptural Matte White Freestanding Oval Tub along West wall
  addBox(interiorGroup, [0.88, 0.56, 1.72], [-5.15, 0.46, -0.15], matCeramicWhite);
  // Tub rim & recessed interior shadow basin
  addBox(interiorGroup, [0.68, 0.06, 1.48], [-5.15, 0.74, -0.15], matWater, false, false);
  // Floor-standing black tap tower
  addBox(interiorGroup, [0.05, 0.85, 0.05], [-4.95, 0.58, -1.12], matBlackSteel);

  // Floating Dark Slate Vanity + Dual Ceramic Vessel Sinks + Backlit Round Mirror on East Wall
  addBox(interiorGroup, [0.54, 0.42, 1.65], [-3.6, 0.68, -0.15], matCypressSlate);
  addBox(interiorGroup, [0.56, 0.06, 1.68], [-3.6, 0.91, -0.15], matBathSlate);
  [-0.5, 0.2].forEach((vz) => {
    const basin = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.18, 0.15, 0.14, 16)),
      matCeramicWhite
    );
    basin.position.set(-3.6, 1.0, vz);
    interiorGroup.add(basin);
  });
  // Circular backlit vanity mirror
  const mirrorHalo = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.42, 0.42, 0.03, 24)),
    matWarmLamp
  );
  mirrorHalo.rotation.z = Math.PI / 2;
  mirrorHalo.position.set(-3.32, 1.62, -0.15);
  interiorGroup.add(mirrorHalo);

  // ── 7. EXPLODABLE GLASS CURTAIN WALLS ──────────────────────────────────────
  const glassFacadeGroup = new THREE.Group();
  root.add(glassFacadeGroup);

  addBox(glassFacadeGroup, [10.7, 2.95, 0.05], [-0.55, 1.62, 1.12], matGlass, false, false);
  addBox(glassFacadeGroup, [0.05, 2.95, 4.9], [4.84, 1.62, -1.35], matGlass, false, false);

  [-5.85, -3.22, -0.8, 1.6, 4.84].forEach((mx) => {
    addBox(glassFacadeGroup, [0.07, 3.0, 0.09], [mx, 1.65, 1.13], matBlackSteel);
  });
  [-3.7, -1.3, 1.13].forEach((mz) => {
    addBox(glassFacadeGroup, [0.09, 3.0, 0.07], [4.84, 1.65, mz], matBlackSteel);
  });

  // Exterior Architectural Facade Sconces
  [-5.82, -0.8, 4.8].forEach((sx) => {
    addBox(glassFacadeGroup, [0.1, 0.28, 0.08], [sx, 2.2, 1.22], matBlackSteel, false, false);
    addBox(glassFacadeGroup, [0.06, 0.14, 0.04], [sx, 2.15, 1.24], matWarmLamp, false, false);
  });

  // ── 8. EXPLODABLE ROOF & BIOCLIMATIC PERGOLA ───────────────────────────────
  const roofGroup = new THREE.Group();
  root.add(roofGroup);

  addBox(roofGroup, [6.7, 0.24, 5.5], [-2.8, 3.22, -1.35], matChalkStone);
  addBox(roofGroup, [4.6, 0.24, 1.75], [2.75, 3.22, -3.22], matChalkStone);
  addBox(roofGroup, [4.6, 0.24, 1.75], [2.75, 3.22, 0.52], matChalkStone);
  addBox(roofGroup, [1.4, 0.24, 2.05], [4.35, 3.22, -1.35], matChalkStone);
  addBox(roofGroup, [1.1, 0.24, 2.05], [0.95, 3.22, -1.35], matChalkStone);
  addBox(roofGroup, [2.3, 0.06, 2.0], [2.65, 3.28, -1.35], matGlass, false, false);
  addBox(roofGroup, [11.25, 0.09, 5.55], [-0.55, 3.35, -1.35], matBlackSteel);
  addBox(roofGroup, [10.7, 0.03, 5.1], [-0.55, 3.09, -1.35], matCoveStrip, false, false);

  const pergolaGroup = new THREE.Group();
  root.add(pergolaGroup);

  addBox(pergolaGroup, [5.9, 0.14, 0.12], [-2.95, 3.26, 3.7], matBlackSteel);
  addBox(pergolaGroup, [0.12, 0.14, 2.6], [-5.85, 3.26, 2.4], matBlackSteel);
  addBox(pergolaGroup, [0.12, 0.14, 2.6], [-0.05, 3.26, 2.4], matBlackSteel);
  addBox(pergolaGroup, [0.11, 3.1, 0.11], [-5.85, 1.7, 3.65], matCypressSlate);
  addBox(pergolaGroup, [0.11, 3.1, 0.11], [-0.05, 1.7, 3.65], matCypressSlate);

  for (let i = 0; i < 9; i++) {
    const blade = addBox(
      pergolaGroup,
      [5.65, 0.04, 0.12],
      [-2.95, 3.26, 1.35 + i * 0.27],
      matClayAccent,
      false,
      false
    );
    blade.rotation.x = 0.28;
  }

  // ── 9. Mediterranean Cypress Trees ─────────────────────────────────────────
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

  createCypressTree(-6.45, -3.2, 1.05);
  createCypressTree(-6.45, 3.85, 0.88);
  createCypressTree(5.4, -3.35, 1.1);

  // ── 10. Subtle Night Sky Stars ─────────────────────────────────────────────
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

  // ── 11. Day / Night Lighting Rig ───────────────────────────────────────────
  const hemiLight = new THREE.HemisphereLight(0xf7f6f2, 0x354743, 1.18);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff1dc, 2.05);
  sunLight.position.set(11, 13, 9);
  if (!isMobile) {
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 36;
    sunLight.shadow.camera.left = -10;
    sunLight.shadow.camera.right = 10;
    sunLight.shadow.camera.top = 10;
    sunLight.shadow.camera.bottom = -10;
    sunLight.shadow.bias = -0.0005;
  }
  scene.add(sunLight);

  const rimLight = new THREE.DirectionalLight(0x9be0d6, 0.52);
  rimLight.position.set(-11, 6, -8);
  scene.add(rimLight);

  const salonLight = new THREE.PointLight(0xffb56b, 0.4, 9, 1.6);
  salonLight.position.set(2.45, 2.35, -1.25);
  root.add(salonLight);

  const kitchenLight = new THREE.PointLight(0xffbe7b, 0.35, 8, 1.6);
  kitchenLight.position.set(-1.55, 2.15, -2.15);
  root.add(kitchenLight);

  const suiteLight = new THREE.PointLight(0xffab62, 0.3, 7, 1.6);
  suiteLight.position.set(-1.55, 1.8, -0.05);
  root.add(suiteLight);

  const bathLight = new THREE.PointLight(0xfef2e4, 0.35, 6.5, 1.6);
  bathLight.position.set(-4.55, 2.2, -1.0);
  root.add(bathLight);

  const poolLight = new THREE.PointLight(0x2dd4bf, 0.2, 6, 1.8);
  poolLight.position.set(2.45, 0.55, 2.75);
  root.add(poolLight);

  const fireLight = new THREE.PointLight(0xe86f52, 0.3, 5.5, 1.8);
  fireLight.position.set(-3.1, 0.75, 2.98);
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
    hemiLight.intensity = THREE.MathUtils.lerp(1.22, 0.52, t);

    sunLight.color.lerpColors(daySunColor, nightMoonColor, t);
    sunLight.intensity = THREE.MathUtils.lerp(2.1, 0.72, t);
    sunLight.position.set(
      THREE.MathUtils.lerp(11, -7, t),
      THREE.MathUtils.lerp(13, 14, t),
      THREE.MathUtils.lerp(9, -6, t)
    );

    rimLight.intensity = THREE.MathUtils.lerp(0.5, 0.88, t);

    salonLight.intensity = THREE.MathUtils.lerp(0.35, 3.8, t);
    kitchenLight.intensity = THREE.MathUtils.lerp(0.3, 3.2, t);
    suiteLight.intensity = THREE.MathUtils.lerp(0.25, 2.8, t);
    bathLight.intensity = THREE.MathUtils.lerp(0.3, 2.8, t);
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
    matGlass.opacity = THREE.MathUtils.lerp(0.25, 0.06, e);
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
