import * as THREE from "three";
import { affected, CALLS, SERVICES } from "./incident";

const LIME = new THREE.Color(0xc8ff3d);
const RED = new THREE.Color(0xff5a4f);
const AMBER = new THREE.Color(0xffb547);
const STEEL = new THREE.Color(0xaab2bd);
const CORE: [number, number, number] = [0, 1.35, 0];

/**
 * Draws the services, the calls between them and the telemetry rising to the
 * agent. `place` receives each label's screen position every frame.
 */
export function mountSystemMap(
  canvas: HTMLCanvasElement,
  { compact, still, place }: { compact: boolean; still: boolean; place: (id: string, x: number, y: number) => void },
) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, failIfMajorPerformanceCaveat: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.5 : 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
  // Three plain lights: no environment map to generate before the first frame.
  const sky = new THREE.HemisphereLight(0xdfeaff, 0x12151a, 1.6);
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(-4, 6, 5);
  const rim = new THREE.DirectionalLight(0xaebfff, 1.4);
  rim.position.set(5, 1, -3);
  const alarm = new THREE.PointLight(LIME, 14, 9);
  alarm.position.set(...CORE);
  scene.add(sky, key, rim, alarm);

  const world = new THREE.Group();
  scene.add(world);

  const metal = (color: THREE.Color) =>
    new THREE.MeshPhongMaterial({ color: color.clone(), specular: 0xffffff, shininess: 70, flatShading: true });

  // The agent: a metal core inside a turning wire shell.
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 0), metal(STEEL));
  core.position.set(...CORE);
  const shellMaterial = new THREE.LineBasicMaterial({ color: LIME.clone(), transparent: true, opacity: 0.4 });
  const shell = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.02, 1)), shellMaterial);
  shell.position.set(...CORE);
  world.add(core, shell);

  // Floor rings under the services.
  const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x5c6570, transparent: true, opacity: 0.35, side: THREE.DoubleSide });
  [1.6, 2.6, 3.6].forEach((r) => {
    const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.012, 96), ringMaterial);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -1.9;
    world.add(ring);
  });

  const shapes: Record<string, THREE.BufferGeometry> = {
    gateway: new THREE.OctahedronGeometry(0.36),
    checkout: new THREE.BoxGeometry(0.46, 0.46, 0.46),
    payment: new THREE.DodecahedronGeometry(0.33),
    postgres: new THREE.CylinderGeometry(0.3, 0.3, 0.46, 24),
    redis: new THREE.TetrahedronGeometry(0.4),
  };
  const nodes = new Map(
    SERVICES.map((s) => {
      const mesh = new THREE.Mesh(shapes[s.id], metal(STEEL));
      mesh.position.set(...s.at);
      world.add(mesh);
      return [s.id, mesh];
    }),
  );

  // Lines and the packets that travel them.
  const dot = new THREE.SphereGeometry(0.05, 10, 8);
  const link = (a: THREE.Vector3, b: THREE.Vector3, lift: number, opacity: number, count: number, from: string) => {
    const mid = a.clone().lerp(b, 0.5);
    mid.y += lift;
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    const material = new THREE.LineBasicMaterial({ color: 0x8b95a1, transparent: true, opacity });
    world.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)), material));
    const paint = new THREE.MeshBasicMaterial({ color: LIME.clone() });
    const packets = Array.from({ length: count }, (_, i) => {
      const p = new THREE.Mesh(dot, paint);
      world.add(p);
      return { mesh: p, offset: i / count };
    });
    return { curve, packets, paint, from };
  };
  const links = [
    ...CALLS.map(([a, b]) => link(nodes.get(a)!.position.clone(), nodes.get(b)!.position.clone(), -0.25, 0.55, compact ? 2 : 3, a)),
    ...SERVICES.map((s) => link(nodes.get(s.id)!.position.clone(), new THREE.Vector3(...CORE), 0.5, 0.18, compact ? 1 : 2, s.id)),
  ];

  const count = compact ? 250 : 700;
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    points.set([(Math.random() - 0.5) * 14, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 8], i * 3);
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(points, 3));
  const dust = new THREE.Points(dustGeometry, new THREE.PointsMaterial({ color: 0xdfe8f5, size: 0.02, transparent: true, opacity: 0.5 }));
  scene.add(dust);

  let fault: string | null = null;
  let knock = new Set<string>();
  let solving = false;

  const pointer = new THREE.Vector2();
  const eased = new THREE.Vector2();
  const clock = new THREE.Timer();
  const spot = new THREE.Vector3();
  let time = 0;

  const colourOf = (id: string) => (id === fault ? RED : knock.has(id) ? AMBER : null);

  let last = 0;
  const loop = (now: number) => {
    if (now - last < 32) return;
    last = now;
    draw();
  };
  const draw = () => {
    clock.update();
    const dt = still ? 0 : Math.min(clock.getDelta(), 0.05);
    time += dt;
    eased.lerp(pointer, 1 - Math.exp(-dt * 3));
    world.rotation.set(eased.y * 0.08, Math.sin(time * 0.18) * 0.16 + eased.x * 0.22, 0);
    core.rotation.set(time * 0.2, time * (solving ? 1.6 : 0.3), 0);
    shell.rotation.set(-time * 0.08, -time * (solving ? 0.9 : 0.12), 0);
    core.scale.setScalar(1 + (solving ? Math.sin(time * 9) * 0.07 : 0));
    alarm.color.copy(fault ? RED : LIME);
    shellMaterial.color.copy(fault && !solving ? RED : LIME);

    nodes.forEach((mesh, id) => {
      const c = colourOf(id);
      const material = mesh.material as THREE.MeshPhongMaterial;
      material.color.copy(c ?? STEEL);
      material.emissive.copy(c ?? STEEL).multiplyScalar(c ? 0.35 + (id === fault ? Math.sin(time * 7) * 0.25 : 0) : 0);
      mesh.rotation.y = time * 0.5;
      mesh.position.y = SERVICES.find((s) => s.id === id)!.at[1] + Math.sin(time + mesh.position.x) * 0.05;
    });
    links.forEach((l) => {
      l.paint.color.copy(colourOf(l.from) ?? LIME);
      l.packets.forEach((p) => l.curve.getPoint((time * (solving ? 0.7 : 0.28) + p.offset) % 1, p.mesh.position));
    });
    dust.rotation.y = time * 0.01;
    renderer.render(scene, camera);

    const { clientWidth: w, clientHeight: h } = canvas;
    const label = (id: string, at: THREE.Vector3, drop: number) => {
      spot.copy(at);
      spot.y += drop;
      spot.applyMatrix4(world.matrixWorld).project(camera);
      place(id, ((spot.x + 1) / 2) * w, ((1 - spot.y) / 2) * h);
    };
    nodes.forEach((mesh, id) => label(id, mesh.position, -0.62));
    label("agent", core.position, 1.3);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Pull back until the widest part of the system fits.
    const half = Math.tan(THREE.MathUtils.degToRad(18));
    camera.position.set(0, 1.5, Math.max(3.5 / (half * camera.aspect), 2.9 / half));
    camera.lookAt(0, -0.1, 0);
    camera.updateProjectionMatrix();
    draw();
  };
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);

  const move = (e: PointerEvent) => pointer.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
  const seen = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting && !still ? loop : null));
  // Compile shaders off the critical path, then start drawing.
  let gone = false;
  void renderer.compileAsync(scene, camera).then(() => {
    if (gone) return;
    resize();
    seen.observe(canvas);
  });
  if (!still) window.addEventListener("pointermove", move, { passive: true });

  return {
    set(next: string | null, investigating: boolean) {
      fault = next;
      knock = new Set(next ? affected(next) : []);
      solving = investigating;
      if (still) draw();
    },
    dispose() {
      gone = true;
      renderer.setAnimationLoop(null);
      seen.disconnect();
      sizes.disconnect();
      window.removeEventListener("pointermove", move);
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose();
        (mesh.material as THREE.Material | undefined)?.dispose();
      });
      renderer.dispose();
    },
  };
}
