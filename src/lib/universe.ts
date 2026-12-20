import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * The hero scene: a metal core inside a wire shell, three orbits carrying
 * small solids, and dust. Returns a function that frees everything.
 */
export function mountUniverse(
  canvas: HTMLCanvasElement,
  { compact, still }: { compact: boolean; still: boolean },
) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !compact, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.25 : 1.6));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
  camera.position.z = 10;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.55;

  const key = new THREE.DirectionalLight(0xdfeaff, 2.2);
  key.position.set(-4, 5, 6);
  const lime = new THREE.PointLight(0xc8ff3d, 40, 14);
  lime.position.set(3, -2, 3);
  scene.add(key, lime);

  const system = new THREE.Group();
  scene.add(system);

  const steel = new THREE.MeshStandardMaterial({ color: 0xaab2bd, metalness: 1, roughness: 0.2, flatShading: true });
  const dark = new THREE.MeshStandardMaterial({ color: 0x4a515c, metalness: 1, roughness: 0.32 });
  const glow = new THREE.MeshBasicMaterial({ color: 0xc8ff3d });

  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 0), steel);
  const shell = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.75, 1)),
    new THREE.LineBasicMaterial({ color: 0xc8ff3d, transparent: true, opacity: 0.22 }),
  );
  system.add(core, shell);

  const solids = [
    new THREE.OctahedronGeometry(0.22),
    new THREE.BoxGeometry(0.28, 0.28, 0.28),
    new THREE.TorusGeometry(0.2, 0.07, 12, 32),
    new THREE.SphereGeometry(0.16, 24, 16),
    new THREE.TetrahedronGeometry(0.26),
  ];
  const orbits = [
    { radius: 2.45, tilt: [1.25, 0.25], speed: 0.22, count: 3 },
    { radius: 3.05, tilt: [1.62, -0.55], speed: -0.15, count: 3 },
    { radius: 3.65, tilt: [1.05, 0.7], speed: 0.1, count: 2 },
  ].map((o, i) => {
    const plane = new THREE.Group();
    plane.rotation.set(o.tilt[0], o.tilt[1], 0);
    plane.add(new THREE.Mesh(new THREE.TorusGeometry(o.radius, 0.008, 6, 160), dark));
    const spin = new THREE.Group();
    for (let k = 0; k < o.count; k++) {
      const a = (k / o.count) * Math.PI * 2 + i;
      const body = new THREE.Mesh(solids[(i * 2 + k) % solids.length], k === 0 ? glow : steel);
      body.position.set(Math.cos(a) * o.radius, Math.sin(a) * o.radius, 0);
      spin.add(body);
    }
    plane.add(spin);
    system.add(plane);
    return { spin, speed: o.speed };
  });

  const count = compact ? 350 : 1100;
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    points[i * 3] = (Math.random() - 0.5) * 22;
    points[i * 3 + 1] = (Math.random() - 0.5) * 14;
    points[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(points, 3));
  const dust = new THREE.Points(
    dustGeometry,
    new THREE.PointsMaterial({ color: 0xdfe8f5, size: 0.025, transparent: true, opacity: 0.55 }),
  );
  scene.add(dust);

  const pointer = new THREE.Vector2();
  const eased = new THREE.Vector2();
  const clock = new THREE.Timer();
  let time = 0;

  const draw = () => {
    clock.update();
    const dt = Math.min(clock.getDelta(), 0.05);
    time += dt;
    eased.lerp(pointer, 1 - Math.exp(-dt * 3));
    core.rotation.set(time * 0.12 + eased.y * 0.4, time * 0.17 + eased.x * 0.6, 0);
    shell.rotation.set(-time * 0.05, -time * 0.08, 0);
    orbits.forEach((o) => (o.spin.rotation.z = time * o.speed));
    system.rotation.set(eased.y * 0.18, eased.x * 0.28, 0);
    dust.rotation.y = time * 0.012 + eased.x * 0.05;
    renderer.render(scene, camera);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Sit to the right on wide screens, above the headline on narrow ones.
    const wide = w > 900;
    const half = Math.tan(THREE.MathUtils.degToRad(20)) * camera.position.z;
    system.position.set(wide ? half * camera.aspect * 0.42 : 0.4, wide ? 0.25 : half * 0.42, 0);
    system.scale.setScalar(wide ? 1 : 0.56);
    if (still) draw();
  };
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  resize();

  const move = (e: PointerEvent) =>
    pointer.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);

  // Draw only while the hero is on screen; browsers already pause hidden tabs.
  const seen = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting && !still ? draw : null);
  });
  seen.observe(canvas);
  if (!still) window.addEventListener("pointermove", move, { passive: true });
  draw();

  return () => {
    renderer.setAnimationLoop(null);
    seen.disconnect();
    sizes.disconnect();
    window.removeEventListener("pointermove", move);
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      mesh.geometry?.dispose();
      (mesh.material as THREE.Material | undefined)?.dispose();
    });
    solids.forEach((g) => g.dispose());
    env.dispose();
    room.dispose();
    pmrem.dispose();
    renderer.dispose();
  };
}
