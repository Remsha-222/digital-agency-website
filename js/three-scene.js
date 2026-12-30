/**
 * CREOV — Real-time 3D hero (Three.js)
 *
 * A sculptural "orbit" composition: an iridescent torus knot core, glass and
 * chrome satellites, and a light particle field. Two coloured lights follow
 * the pointer so the 3D lighting matches the CSS cursor-lighting.
 *
 * Performance safeguards:
 *  • Loaded only on pages with [data-three] (dynamic import from main.js)
 *  • Device-pixel-ratio capped (1.5 desktop / 1.25 mobile)
 *  • Reduced geometry & particle counts on small screens
 *  • Rendering pauses when off-screen or the tab is hidden
 *  • Static single frame for prefers-reduced-motion
 *  • Falls back to a pre-rendered image when WebGL is unavailable
 */
import * as THREE from "three";
import { RoomEnvironment } from "../assets/vendor/RoomEnvironment.js";
import { prefersReducedMotion, isSmallScreen } from "./utils.js";

/**
 * True when hardware-accelerated WebGL is available. Software renderers
 * (SwiftShader, llvmpipe) and Data Saver users get the static artwork instead,
 * because real-time 3D on the CPU would make the page sluggish.
 */
export function hasWebGL() {
  try {
    if (navigator.connection?.saveData) return false;
    const c = document.createElement("canvas");
    const gl = window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"));
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    let force = false;
    try { force = localStorage.getItem("creov-force-3d") === "1"; } catch (e) { /* ignore */ }
    if (!force && /swiftshader|llvmpipe|software|basic render/i.test(renderer)) return false;
    return true;
  } catch (e) {
    return false;
  }
}

export function initHeroScene(container) {
  if (!container || !hasWebGL()) return null;
  const variant = container.dataset.three || "hero";
  const reduced = prefersReducedMotion();
  const small = isSmallScreen();

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: !small, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.setAttribute("aria-hidden", "true");
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 14);

  /* ---------- Lights ---------- */
  scene.add(new THREE.AmbientLight(0xffffff, 0.25));
  const keyBlue = new THREE.PointLight(0x3b6cff, 60, 30, 1.6);
  const keyViolet = new THREE.PointLight(0xa45cff, 60, 30, 1.6);
  const rim = new THREE.DirectionalLight(0x9fe8ff, 1.4);
  keyBlue.position.set(-5, 3, 6);
  keyViolet.position.set(5, -2, 6);
  rim.position.set(0, 6, -4);
  scene.add(keyBlue, keyViolet, rim);

  /* ---------- Composition ---------- */
  const group = new THREE.Group();
  scene.add(group);

  const segs = small ? 160 : 300;
  const core = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.75, 0.52, segs, small ? 24 : 40, 2, 3),
    new THREE.MeshPhysicalMaterial({
      color: 0x8f86ff, metalness: 0.55, roughness: 0.16,
      clearcoat: 1, clearcoatRoughness: 0.08,
      iridescence: 1, iridescenceIOR: 1.6, iridescenceThicknessRange: [180, 620],
      envMapIntensity: 1.25,
    })
  );
  group.add(core);

  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xc8d4ff, metalness: 0, roughness: 0.05, transmission: small ? 0 : 0.92, thickness: 1.2,
    ior: 1.45, transparent: true, opacity: small ? 0.55 : 1, envMapIntensity: 1.3, clearcoat: 1,
  });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.12, envMapIntensity: 1.4 });
  const violet = new THREE.MeshPhysicalMaterial({ color: 0x5b3dff, metalness: 0.3, roughness: 0.25, clearcoat: 1, emissive: 0x1a0b5c, emissiveIntensity: 0.4 });

  const satellites = [
    { geo: new THREE.IcosahedronGeometry(0.85, small ? 3 : 6), mat: glass, pos: [3.4, 1.9, 0.6], speed: 0.6 },
    { geo: new THREE.SphereGeometry(0.42, 48, 48), mat: chrome, pos: [-3.1, -1.7, 1.4], speed: 0.9 },
    { geo: new THREE.TorusGeometry(0.62, 0.2, 32, 96), mat: violet, pos: [-2.7, 2.4, -0.6], speed: 0.75 },
    { geo: new THREE.CapsuleGeometry(0.28, 0.9, 12, 32), mat: chrome, pos: [2.8, -2.4, 0.8], speed: 1.1 },
    { geo: new THREE.OctahedronGeometry(0.5, 0), mat: glass, pos: [0.4, 3.1, -1.4], speed: 0.8 },
  ].map((s, i) => {
    const m = new THREE.Mesh(s.geo, s.mat);
    m.position.set(...s.pos);
    m.userData = { base: new THREE.Vector3(...s.pos), speed: s.speed, phase: i * 1.7 };
    group.add(m);
    return m;
  });

  // Orbit ring (thin line) to tie the composition together
  const ringGeo = new THREE.RingGeometry(4.15, 4.17, 160);
  const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0x8a8cff, transparent: true, opacity: 0.25, side: THREE.DoubleSide }));
  ring.rotation.x = Math.PI * 0.42;
  group.add(ring);

  /* ---------- Particles ---------- */
  const count = variant === "mini" ? 180 : small ? 220 : 650;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 6 + Math.random() * 10;
    const t = Math.random() * Math.PI * 2;
    const p = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(p) * Math.cos(t);
    positions[i * 3 + 1] = r * Math.sin(p) * Math.sin(t) * 0.6;
    positions[i * 3 + 2] = r * Math.cos(p) - 6;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({ color: 0xb4b8ff, size: 0.045, transparent: true, opacity: 0.7, depthWrite: false, sizeAttenuation: true });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  /* ---------- Theme awareness ---------- */
  const applyTheme = () => {
    const light = document.documentElement.dataset.theme === "light";
    pMat.color.set(light ? 0x5a5fd0 : 0xb4b8ff);
    pMat.opacity = light ? 0.45 : 0.7;
    ring.material.color.set(light ? 0x4b4fd6 : 0x8a8cff);
    renderer.toneMappingExposure = light ? 1.15 : 1.05;
    if (!running) renderer.render(scene, camera);
  };
  window.addEventListener("themechange", applyTheme);

  /* ---------- Layout ---------- */
  const layout = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (variant === "mini") { group.position.set(0, 0, 0); group.scale.setScalar(0.85); return; }
    if (w < 860) { group.position.set(0, -2.5, 0); group.scale.setScalar(0.58); }
    else { const wide = w / h; group.position.set(Math.min(4.4, 1.6 + wide * 1.3), 0, 0); group.scale.setScalar(w > 1300 ? 0.78 : 0.68); }
  };
  const ro = new ResizeObserver(layout);
  ro.observe(container);
  layout();

  /* ---------- Pointer ---------- */
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  /* ---------- Loop ---------- */
  const clock = new THREE.Clock();
  let running = false;
  let visible = true;
  let raf = 0;

  const render = () => {
    const t = clock.getElapsedTime();
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;

    core.rotation.x = t * 0.12 + pointer.y * 0.35;
    core.rotation.y = t * 0.18 + pointer.x * 0.5;
    group.rotation.y = pointer.x * 0.18;
    group.rotation.x = pointer.y * 0.1;

    satellites.forEach((m) => {
      const { base, speed, phase } = m.userData;
      m.position.y = base.y + Math.sin(t * speed + phase) * 0.28;
      m.position.x = base.x + Math.cos(t * speed * 0.7 + phase) * 0.15;
      m.rotation.x = t * speed * 0.5;
      m.rotation.y = t * speed * 0.4;
    });
    ring.rotation.z = t * 0.05;
    particles.rotation.y = t * 0.015 + pointer.x * 0.05;

    keyBlue.position.set(-5 + pointer.x * 6, 3 - pointer.y * 4, 6);
    keyViolet.position.set(5 + pointer.x * 3, -2 - pointer.y * 3, 6);

    renderer.render(scene, camera);
  };

  const loop = () => {
    if (!running) return;
    render();
    raf = requestAnimationFrame(loop);
  };
  const start = () => {
    if (running || reduced || !visible || document.hidden) return;
    running = true;
    clock.start();
    raf = requestAnimationFrame(loop);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visible ? start() : stop();
  }, { threshold: 0.01 });
  io.observe(container);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

  // First frame (and the only one for reduced motion)
  applyTheme();
  render();
  start();
  container.closest(".hero, .notfound")?.classList.add("has-webgl");
  container.classList.add("is-ready");

  return {
    destroy() {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("themechange", applyTheme);
      renderer.dispose();
      container.innerHTML = "";
    },
  };
}
