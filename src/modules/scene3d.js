import * as THREE from 'three';

/**
 * Procedural Studio Environment + Sculptural Liquid-Chrome Torus Knot.
 * Zero external HDR assets required — loads instantaneously and adapts to scroll + mood.
 */

function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x020305);

  const panelGeo = new THREE.PlaneGeometry(1, 1);

  const panels = [
    // Overhead cool softbox
    { pos: [0, 8, 2], rot: [Math.PI / 2, 0, 0], scale: [14, 6, 1], color: 0xe6f6ff, intensity: 2.2 },
    // Left rim strip light
    { pos: [-9, 2, 3], rot: [0, Math.PI / 2.2, 0], scale: [10, 2.2, 1], color: 0x7ae2ff, intensity: 2.4 },
    // Right crisp silver bounce
    { pos: [9, 1, -2], rot: [0, -Math.PI / 2.2, 0], scale: [12, 4, 1], color: 0xffffff, intensity: 1.8 },
    // Rear horizon kicker
    { pos: [0, -3, -9], rot: [-0.25, 0, 0], scale: [18, 2.5, 1], color: 0xc2d5e8, intensity: 1.5 },
    // Deep floor reflection strip
    { pos: [0, -8, 1], rot: [-Math.PI / 2, 0, 0], scale: [12, 5, 1], color: 0x16222c, intensity: 0.9 },
  ];

  for (const p of panels) {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(p.color).multiplyScalar(p.intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(...p.pos);
    mesh.rotation.set(...p.rot);
    mesh.scale.set(...p.scale);
    envScene.add(mesh);
  }

  const rt = pmrem.fromScene(envScene, 0.04);
  panelGeo.dispose();
  pmrem.dispose();
  return rt.texture;
}

export function createScene3D(canvas, moods, initialMood = 'ice') {
  const fallbackEl = document.getElementById('webgl-fallback');
  let renderer;

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    fallbackEl?.classList.add('is-visible');
    return {
      setMood() {},
      setPaused() {},
      setScrollProgress() {},
      dispose() {},
    };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 6.2);

  // Procedural studio reflections
  const envMap = createStudioEnvironment(renderer);
  scene.environment = envMap;

  // Main group that responds to scroll choreography
  const heroGroup = new THREE.Group();
  scene.add(heroGroup);

  // Sculptural liquid-chrome torus knot
  const knotGeo = new THREE.TorusKnotGeometry(1.18, 0.34, 240, 48, 2, 3);
  const knotMat = new THREE.MeshPhysicalMaterial({
    color: 0xd9e1ea,
    metalness: 0.96,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.07,
    reflectivity: 1.0,
    envMapIntensity: 1.35,
  });
  const knotMesh = new THREE.Mesh(knotGeo, knotMat);
  heroGroup.add(knotMesh);

  // Subtle brushed orbital framing ring for architectural depth
  const ringGeo = new THREE.TorusGeometry(2.15, 0.012, 18, 180);
  const ringMat = new THREE.MeshPhysicalMaterial({
    color: moods[initialMood]?.ringColor ?? 0x52d9ff,
    metalness: 0.85,
    roughness: 0.25,
    transparent: true,
    opacity: 0.55,
    envMapIntensity: 1.1,
  });
  const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
  orbitalRing.rotation.x = Math.PI * 0.38;
  orbitalRing.rotation.y = Math.PI * 0.12;
  heroGroup.add(orbitalRing);

  // Dynamic studio lights (smoothly lerped on mood switch)
  const moodPreset = moods[initialMood] || moods.ice;
  const keyLight = new THREE.DirectionalLight(moodPreset.keyLight, 2.2);
  keyLight.position.set(4.5, 5.5, 5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(moodPreset.rimLight, 24, 18, 1.4);
  rimLight.position.set(-4.2, -1.8, 3.2);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(moodPreset.fillLight, 14, 18, 1.6);
  fillLight.position.set(3.5, -3.5, -2.5);
  scene.add(fillLight);

  const ambientLight = new THREE.AmbientLight(0x0c1015, 0.65);
  scene.add(ambientLight);

  // Target colors for smooth mood transitions
  const targetKeyColor = new THREE.Color(moodPreset.keyLight);
  const targetRimColor = new THREE.Color(moodPreset.rimLight);
  const targetFillColor = new THREE.Color(moodPreset.fillLight);
  const targetRingColor = new THREE.Color(moodPreset.ringColor);

  // Interactive state
  let scrollProgress = 0;
  let smoothScroll = 0;
  let pointerX = 0;
  let pointerY = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;
  let isPaused = false;
  let disposed = false;
  let rafId = null;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = new THREE.Clock();
  let accumulatedTime = 0;

  function onPointerMove(e) {
    pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    pointerY = (e.clientY / window.innerHeight) * 2 - 1;
  }

  function onResize() {
    if (disposed) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
  }

  function onContextLost(e) {
    e.preventDefault();
    fallbackEl?.classList.add('is-visible');
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  canvas.addEventListener('webglcontextlost', onContextLost, false);

  function computeScrollPose(p) {
    const isMobile = window.innerWidth < 900;
    const mobileScale = isMobile ? 0.68 : 1;

    // 4-act choreography:
    // 0.00 -> 0.28 : Hero (right-of-center editorial framing)
    // 0.28 -> 0.58 : About (shifts gracefully right so copy breathes)
    // 0.58 -> 0.85 : Interests & Hobbies (pulls back to subtle atmospheric backdrop)
    // 0.85 -> 1.00 : Connect (returns low-center for dramatic closing frame)
    let x = isMobile ? 0 : 1.95;
    let y = 0.05;
    let z = isMobile ? 7.8 : 6.45;
    let scale = 1.0 * mobileScale;
    let rotOffsetX = 0.25;
    let rotOffsetY = 0.0;

    if (p < 0.3) {
      const t = p / 0.3;
      const e = t * t * (3 - 2 * t);
      x = THREE.MathUtils.lerp(isMobile ? 0 : 1.95, isMobile ? 0 : 2.25, e);
      y = THREE.MathUtils.lerp(0.05, -0.05, e);
      z = THREE.MathUtils.lerp(isMobile ? 7.8 : 6.45, isMobile ? 8.2 : 5.75, e);
      scale = THREE.MathUtils.lerp(1.0, 0.94, e) * mobileScale;
      rotOffsetX = THREE.MathUtils.lerp(0.25, 0.72, e);
      rotOffsetY = THREE.MathUtils.lerp(0, 1.05, e);
    } else if (p < 0.72) {
      const t = (p - 0.3) / 0.42;
      const e = t * t * (3 - 2 * t);
      x = THREE.MathUtils.lerp(isMobile ? 0 : 2.15, 0, e);
      y = THREE.MathUtils.lerp(-0.05, 0.42, e);
      z = THREE.MathUtils.lerp(isMobile ? 8.2 : 5.45, isMobile ? 9.8 : 8.2, e);
      scale = THREE.MathUtils.lerp(0.94, 1.18, e) * mobileScale;
      rotOffsetX = THREE.MathUtils.lerp(0.72, 1.35, e);
      rotOffsetY = THREE.MathUtils.lerp(1.05, 2.65, e);
    } else {
      const t = (p - 0.72) / 0.28;
      const e = t * t * (3 - 2 * t);
      x = THREE.MathUtils.lerp(0, isMobile ? 0 : 1.75, e);
      y = THREE.MathUtils.lerp(0.42, -0.18, e);
      z = THREE.MathUtils.lerp(isMobile ? 9.8 : 8.2, isMobile ? 8.2 : 5.9, e);
      scale = THREE.MathUtils.lerp(1.18, 0.96, e) * mobileScale;
      rotOffsetX = THREE.MathUtils.lerp(1.35, 0.35, e);
      rotOffsetY = THREE.MathUtils.lerp(2.65, 3.85, e);
    }

    return { x, y, z, scale, rotOffsetX, rotOffsetY };
  }

  function animate() {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);

    const dt = Math.min(clock.getDelta(), 0.05);
    if (!isPaused && !prefersReduced) {
      accumulatedTime += dt;
    }

    // Smooth input damping
    smoothScroll = THREE.MathUtils.lerp(smoothScroll, scrollProgress, 0.065);
    smoothPointerX = THREE.MathUtils.lerp(smoothPointerX, pointerX, 0.055);
    smoothPointerY = THREE.MathUtils.lerp(smoothPointerY, pointerY, 0.055);

    // Smooth lighting mood color transitions
    keyLight.color.lerp(targetKeyColor, 0.06);
    rimLight.color.lerp(targetRimColor, 0.06);
    fillLight.color.lerp(targetFillColor, 0.06);
    ringMat.color.lerp(targetRingColor, 0.06);

    const pose = computeScrollPose(smoothScroll);

    // Group position & scale
    heroGroup.position.x = THREE.MathUtils.lerp(heroGroup.position.x, pose.x + smoothPointerX * 0.18, 0.08);
    heroGroup.position.y = THREE.MathUtils.lerp(
      heroGroup.position.y,
      pose.y + Math.sin(accumulatedTime * 0.7) * 0.09 - smoothPointerY * 0.14,
      0.08
    );
    heroGroup.scale.setScalar(THREE.MathUtils.lerp(heroGroup.scale.x, pose.scale, 0.08));

    camera.position.z = THREE.MathUtils.lerp(camera.position.z, pose.z, 0.065);

    // Sculptural continuous rotation + scroll twist + pointer tilt
    knotMesh.rotation.x = accumulatedTime * 0.18 + pose.rotOffsetX + smoothPointerY * 0.24;
    knotMesh.rotation.y = accumulatedTime * 0.26 + pose.rotOffsetY + smoothPointerX * 0.34;
    knotMesh.rotation.z = Math.sin(accumulatedTime * 0.22) * 0.12;

    // Counter-rotating framing ring
    orbitalRing.rotation.z = -accumulatedTime * 0.12 + smoothScroll * Math.PI * 0.8;
    orbitalRing.rotation.y = Math.PI * 0.12 + smoothPointerX * 0.2;
    orbitalRing.rotation.x = Math.PI * 0.38 + smoothPointerY * 0.15;

    // Keep rim light subtly alive
    rimLight.position.x = -4.2 + Math.sin(accumulatedTime * 0.45) * 1.1;
    rimLight.position.y = -1.6 + Math.cos(accumulatedTime * 0.35) * 1.1;

    renderer.render(scene, camera);
  }

  // Render first crisp frame immediately for preloader synchronization
  animate();

  return {
    setMood(moodKey) {
      const next = moods[moodKey];
      if (!next) return;
      targetKeyColor.setHex(next.keyLight);
      targetRimColor.setHex(next.rimLight);
      targetFillColor.setHex(next.fillLight);
      targetRingColor.setHex(next.ringColor);
    },

    setPaused(paused) {
      isPaused = Boolean(paused);
    },

    setScrollProgress(p) {
      scrollProgress = THREE.MathUtils.clamp(p, 0, 1);
    },

    dispose() {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      knotGeo.dispose();
      knotMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      envMap.dispose();
      renderer.dispose();
    },
  };
}
