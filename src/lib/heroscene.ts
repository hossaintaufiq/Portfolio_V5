import * as THREE from "three";

/** A repeatable random sequence, so the world is the same on every visit. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/** Weathered concrete, painted once on a canvas. */
function stoneTexture(rand: () => number) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = "#8d8a86";
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) {
    const v = 60 + rand() * 130;
    g.fillStyle = `rgba(${v},${v - 3},${v - 7},0.16)`;
    g.fillRect(rand() * 512 - 40, rand() * 512 - 40, 20 + rand() * 120, 10 + rand() * 90);
  }
  for (let i = 0; i < 9000; i++) {
    const v = rand() > 0.5 ? 215 : 25;
    g.fillStyle = `rgba(${v},${v},${v},${rand() * 0.22})`;
    g.fillRect(rand() * 512, rand() * 512, 1 + rand() * 2.5, 1 + rand() * 2.5);
  }
  for (let i = 0; i < 26; i++) {
    g.fillStyle = "rgba(20,18,16,0.14)";
    g.fillRect(rand() * 512, rand() * 300, 2 + rand() * 9, 60 + rand() * 260);
  }
  g.strokeStyle = "rgba(15,14,13,0.6)";
  g.lineWidth = 3;
  for (let y = 0; y <= 512; y += 128) {
    g.strokeRect(0, y, 512, 128);
    for (let x = rand() * 180; x < 512; x += 110 + rand() * 170) {
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x, y + 128);
      g.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** A soft round blot used for mist and halos. */
function blot(inner: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, inner);
  r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/** A box whose texture keeps the same grain whatever its size. */
function block(w: number, h: number, d: number, material: THREE.Material) {
  const geometry = new THREE.BoxGeometry(w, h, d);
  const uv = geometry.attributes.uv;
  const faces = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let i = 0; i < uv.count; i++) {
    const [u, v] = faces[Math.floor(i / 4)];
    uv.setXY(i, (uv.getX(i) * u) / 3.2, (uv.getY(i) * v) / 3.2);
  }
  return new THREE.Mesh(geometry, material);
}

function rockGeometry(rand: () => number) {
  const geometry = new THREE.IcosahedronGeometry(1, 1);
  const p = geometry.attributes.position;
  const moved = new Map<string, number>();
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    if (!moved.has(key)) moved.set(key, 0.6 + rand() * 0.75);
    const s = moved.get(key)!;
    p.setXYZ(i, p.getX(i) * s, p.getY(i) * s, p.getZ(i) * s);
  }
  geometry.computeVertexNormals();
  return geometry;
}

const SKY = {
  vertex: `varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragment: `
    varying vec3 v; uniform float time;
    float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
      return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
    float fbm(vec2 p){ float a = 0.5, s = 0.0; for(int k=0;k<5;k++){ s += a*n(p); p *= 2.05; a *= 0.5; } return s; }
    void main(){
      vec2 p = vec2(v.x * 3.2 + time * 0.008, v.y * 6.0);
      float cloud = fbm(p + fbm(p * 0.7) * 1.4);
      float sun = exp(-4.5 * length(vec2(v.x - 0.04, (v.y - 0.02) * 1.5)));
      float side = smoothstep(-0.75, 0.25, v.x);
      vec3 col = mix(vec3(0.008,0.010,0.015), vec3(0.20,0.185,0.19), side);
      col += smoothstep(0.38, 0.82, cloud) * mix(vec3(0.045,0.053,0.070), vec3(0.62,0.50,0.42), side * 0.8 + sun * 0.5);
      col += sun * vec3(1.0,0.66,0.40) * (0.45 + cloud * 0.6);
      col *= 1.0 - smoothstep(0.25, 0.7, v.y) * 0.7;
      gl_FragColor = vec4(col, 1.0);
    }`,
};

export function mountHero(canvas: HTMLCanvasElement, { compact, still }: { compact: boolean; still: boolean }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", failIfMajorPerformanceCaveat: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.25 : 1.4));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;

  const rand = seeded(42);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x625b5a, 0.015);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 400);

  const skyUniforms = { time: { value: 0 } };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(200, 32, 24),
    new THREE.ShaderMaterial({ uniforms: skyUniforms, vertexShader: SKY.vertex, fragmentShader: SKY.fragment, side: THREE.BackSide, depthWrite: false }),
  );
  scene.add(sky);

  scene.add(new THREE.HemisphereLight(0xc2d0ec, 0x3a2e24, 1.9));
  const back = new THREE.DirectionalLight(0xffc795, 3);
  back.position.set(9, 7, -8);
  const front = new THREE.DirectionalLight(0xd5def2, 2.3);
  front.position.set(-9, 8, 9);
  const door = new THREE.PointLight(0xffb066, 90, 24, 1.6);
  door.position.set(0, 3.4, 2.6);
  scene.add(back, front, door);

  const stone = stoneTexture(rand);
  const concrete = new THREE.MeshStandardMaterial({ map: stone, bumpMap: stone, bumpScale: 2.2, roughness: 0.86, metalness: 0.08, color: 0xc4bfb9 });
  const glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.1, 1.15), fog: false });
  const metal = new THREE.MeshStandardMaterial({ color: 0x8c9099, metalness: 0.85, roughness: 0.28 });

  /* ---------------------------------- monolith ---------------------------------- */
  // Turned a little so two faces and their depth show.
  const monolith = new THREE.Group();
  monolith.rotation.y = -0.42;
  monolith.scale.setScalar(1.02);
  monolith.position.y = -0.5;
  scene.add(monolith);
  // [width, height, depth, x, y, z]: two legs, a bridge and towers above them.
  const masses: number[][] = [
    [3.3, 5.2, 4.2, -2.55, 5.7, 0],
    [3.3, 5.2, 4.2, 2.55, 5.7, 0],
    [2.2, 2.4, 3.6, 0, 7.5, -0.1],
    [2.4, 4.2, 3, -4.6, 7.6, -0.4],
    [1.5, 3.2, 3.4, 4.7, 7.2, 0.2],
    [2.1, 3.6, 2.6, -2.2, 9.6, -0.3],
    [2.6, 4.6, 2.8, 2.3, 9.9, -0.6],
    [1.4, 2.2, 2.2, 0, 9.3, -0.8],
    [1.1, 2.6, 1.6, -5.6, 9.2, 0.2],
    [1.6, 1.2, 4.8, -3.4, 3.6, 0.1],
    [1.6, 1.2, 4.8, 3.4, 3.6, 0.1],
  ];
  masses.forEach(([w, h, d, x, y, z]) => {
    const m = block(w, h, d, concrete);
    m.position.set(x, y, z);
    monolith.add(m);
    // Smaller slabs break up every face.
    for (let i = 0; i < (compact ? 7 : 14); i++) {
      const bw = 0.25 + rand() * w * 0.42;
      const bh = 0.2 + rand() * h * 0.3;
      const slab = block(bw, bh, 0.12 + rand() * 0.45, concrete);
      const facing = rand() > 0.4;
      const side = rand() > 0.5 ? 1 : -1;
      slab.position.set(
        facing ? x + (rand() - 0.5) * (w - bw) : x + (side * w) / 2,
        y + (rand() - 0.5) * (h - bh),
        facing ? z + d / 2 : z + (rand() - 0.5) * (d - bw),
      );
      if (!facing) slab.rotation.y = Math.PI / 2;
      monolith.add(slab);
    }
  });
  // The lit doorway and a few seams of light.
  const seams: number[][] = [
    [0.13, 3.5, -0.86, 4.75, 2.14],
    [0.13, 3.5, 0.86, 4.75, 2.14],
    [1.85, 0.13, 0, 6.45, 2.14],
    [0.05, 2.9, -0.6, 4.45, 1.9],
    [0.05, 2.9, 0.6, 4.45, 1.9],
    [1.25, 0.05, 0, 5.9, 1.9],
    [0.07, 1.5, -3.95, 8.6, 1.13],
    [1.7, 0.06, 3.1, 4.25, 2.55],
    [0.06, 1.1, 3.9, 6.6, 2.13],
  ];
  const flare = blot("rgba(255,184,110,0.9)");
  const haloMaterial = new THREE.SpriteMaterial({ map: flare, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending });
  seams.forEach(([w, h, x, y, z]) => {
    const s = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), glow);
    s.position.set(x, y, z);
    monolith.add(s);
    const halo = new THREE.Sprite(haloMaterial);
    halo.position.set(x, y, z + 0.1);
    halo.scale.set(w + 0.75, h + 0.75, 1);
    monolith.add(halo);
  });

  const haze = blot("rgba(255,190,130,0.75)");
  const sprite = (map: THREE.Texture, x: number, y: number, z: number, w: number, h: number, opacity: number, additive: boolean) => {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({ map, transparent: true, opacity, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending }),
    );
    s.position.set(x, y, z);
    s.scale.set(w, h, 1);
    scene.add(s);
    return s;
  };
  sprite(haze, 0, 4.2, 2.4, 2.6, 7.5, 0.55, true); // beam falling to the ground
  sprite(haze, 0, 3.8, -4, 17, 9, 0.5, true); // light behind the mass

  const ring = new THREE.Mesh(new THREE.TorusGeometry(8.3, 0.07, 10, 220), metal);
  ring.position.set(0, 6.6, -0.5);
  ring.rotation.set(1.36, -0.16, 0);
  scene.add(ring);

  /* ----------------------------------- rocks ------------------------------------ */
  const shapes = [rockGeometry(rand), rockGeometry(rand), rockGeometry(rand), rockGeometry(rand)];
  const rockStone = new THREE.MeshStandardMaterial({ map: stone, roughness: 0.95, color: 0x6d6863, flatShading: true });
  const rocks = Array.from({ length: compact ? 22 : 46 }, (_, i) => {
    const r = new THREE.Mesh(shapes[i % shapes.length], rockStone);
    const big = i < 5;
    const side = i % 2 ? 1 : -1;
    const size = big ? 0.75 + rand() * 0.7 : 0.08 + rand() * 0.34;
    r.position.set(side * (6.5 + rand() * (big ? 6 : 11)), 2 + rand() * 10, -5 + rand() * (big ? 5 : 9));
    r.scale.set(size, size * (0.7 + rand() * 0.9), size);
    r.rotation.set(rand() * 6, rand() * 6, rand() * 6);
    scene.add(r);
    return { mesh: r, y: r.position.y, spin: (rand() - 0.5) * 0.16, phase: rand() * 6 };
  });

  /* ------------------------------ ground and figure ----------------------------- */
  const wet = new THREE.MeshStandardMaterial({ map: stone, roughness: 0.32, metalness: 0.7, color: 0x35332f });
  const dais = (radius: number, height: number, sides: number, y: number, z: number) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.04, height, sides), wet);
    m.position.set(0, y, z);
    m.rotation.y = rand();
    scene.add(m);
  };
  dais(2.3, 0.22, 9, 0.11, 2.6);
  dais(3.8, 0.24, 11, -0.12, 2.2);
  dais(7.5, 0.3, 9, -0.4, 1);
  for (let i = 0; i < 70; i++) {
    const slab = block(0.6 + rand() * 2.6, 0.1 + rand() * 0.3, 0.5 + rand() * 1.8, wet);
    const a = rand() * Math.PI * 2;
    const d = 6.5 + rand() * 10;
    slab.position.set(Math.cos(a) * d, -0.65 + rand() * 0.2, Math.sin(a) * d * 0.7);
    slab.rotation.set((rand() - 0.5) * 0.12, rand() * 3, (rand() - 0.5) * 0.12);
    scene.add(slab);
  }
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), wet);
  sea.rotation.x = -Math.PI / 2;
  sea.position.y = -0.8;
  scene.add(sea);
  // The doorway's reflection on the wet stone.
  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 6),
    new THREE.MeshBasicMaterial({ map: haze, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(0, 0.24, 3.4);
  scene.add(pool);

  const figure = new THREE.Group();
  const cloth = new THREE.MeshStandardMaterial({ color: 0x0b0c0f, roughness: 0.9 });
  const part = (g: THREE.BufferGeometry, x: number, y: number, z = 0, tilt = 0) => {
    const m = new THREE.Mesh(g, cloth);
    m.position.set(x, y, z);
    m.rotation.z = tilt;
    figure.add(m);
  };
  part(new THREE.CapsuleGeometry(0.095, 0.72, 4, 10), -0.14, 0.45, 0, -0.05);
  part(new THREE.CapsuleGeometry(0.095, 0.72, 4, 10), 0.14, 0.45, 0, 0.05);
  part(new THREE.CapsuleGeometry(0.23, 0.46, 6, 14), 0, 1.22);
  part(new THREE.CapsuleGeometry(0.07, 0.62, 4, 8), -0.28, 1.14, 0, -0.08);
  part(new THREE.CapsuleGeometry(0.07, 0.62, 4, 8), 0.28, 1.14, 0, 0.08);
  part(new THREE.CapsuleGeometry(0.17, 0.26, 4, 10), 0, 1.24, 0.2);
  part(new THREE.SphereGeometry(0.155, 20, 16), 0, 1.79);
  figure.position.set(0, 0.22, 3.1);
  figure.scale.setScalar(1.28);
  scene.add(figure);

  /* ------------------------------ mountains and mist ---------------------------- */
  const ridge = new THREE.MeshStandardMaterial({ color: 0x0d0e12, roughness: 1, flatShading: true });
  for (let i = 0; i < (compact ? 16 : 30); i++) {
    const h = 2 + rand() * 7;
    const g = new THREE.ConeGeometry(3 + rand() * 6, h, 7, 4);
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      if (p.getY(k) < h / 2 - 0.01) {
        p.setXYZ(k, p.getX(k) + (rand() - 0.5) * 1.6, p.getY(k) + (rand() - 0.5) * 0.9, p.getZ(k) + (rand() - 0.5) * 1.6);
      }
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, ridge);
    const x = (rand() - 0.5) * 100;
    m.position.set(x, -0.8 + h / 2 - (Math.abs(x) < 9 ? 1.8 : 0), -22 - rand() * 30);
    scene.add(m);
  }
  const cloud = blot("rgba(190,180,175,0.5)");
  const mists = Array.from({ length: compact ? 8 : 18 }, () => {
    const s = sprite(cloud, (rand() - 0.5) * 44, -0.2 + rand() * 1.6, -16 + rand() * 12, 6 + rand() * 9, 1.6 + rand() * 1.8, 0.16 + rand() * 0.2, false);
    return { s, x: s.position.x, phase: rand() * 6 };
  });

  const embers = new Float32Array((compact ? 120 : 320) * 3);
  for (let i = 0; i < embers.length; i += 3) embers.set([(rand() - 0.5) * 22, rand() * 11, -4 + rand() * 11], i);
  const emberGeometry = new THREE.BufferGeometry();
  emberGeometry.setAttribute("position", new THREE.BufferAttribute(embers, 3));
  const dust = new THREE.Points(emberGeometry, new THREE.PointsMaterial({ color: 0xffd2a0, size: 0.035, transparent: true, opacity: 0.7 }));
  scene.add(dust);

  /* ---------------------------------- rendering --------------------------------- */
  const pointer = new THREE.Vector2();
  const eased = new THREE.Vector2();
  const clock = new THREE.Timer();
  let time = 0;
  let exploring = false;
  let tour = 0;
  let distance = 17;

  const draw = () => {
    clock.update();
    const dt = still ? 0 : Math.min(clock.getDelta(), 0.05);
    time += dt;
    eased.lerp(pointer, 1 - Math.exp(-dt * 2.5));
    tour += ((exploring ? 1 : 0) - tour) * (still ? 1 : 1 - Math.exp(-dt * 1.4));

    // At rest the camera only breathes; exploring swings it around the monolith.
    const angle = eased.x * (0.07 + tour * 0.75) + Math.sin(time * 0.22) * tour * 0.35;
    const d = distance * (1 - tour * 0.1);
    camera.position.set(Math.sin(angle) * d, 1.7 - eased.y * (0.3 + tour * 1.2) + tour * 1.6, Math.cos(angle) * d);
    camera.lookAt(0, 4.7 + tour * 0.4, 0);

    skyUniforms.time.value = time;
    monolith.position.y = -0.5 + Math.sin(time * 0.45) * 0.14;
    door.intensity = 90 + Math.sin(time * 1.7) * 14;
    ring.rotation.z = time * 0.05;
    rocks.forEach((r) => {
      r.mesh.position.y = r.y + Math.sin(time * 0.5 + r.phase) * 0.22;
      r.mesh.rotation.y += r.spin * dt;
    });
    mists.forEach((m) => (m.s.position.x = m.x + Math.sin(time * 0.07 + m.phase) * 2.5));
    dust.position.y = (time * 0.12) % 1.5;
    renderer.render(scene, camera);
  };

  // Where the monolith sits on screen: right of the headline, or above it.
  const frame = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const wide = w / h > 1.15 && (w >= 900 || h <= 500);
    const half = Math.tan(THREE.MathUtils.degToRad(19));
    distance = wide ? Math.max(18.5, 15 / (half * camera.aspect)) : Math.min(40, 8.2 / (half * camera.aspect));
    const shift = wide && !exploring ? 0.265 : 0;
    camera.setViewOffset(w, h, -shift * w, wide ? 0 : h * 0.23, w, h);
    draw();
  };

  let last = 0;
  const loop = (now: number) => {
    if (now - last < 32) return;
    last = now;
    draw();
  };

  const sizes = new ResizeObserver(frame);
  const seen = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting && !still ? loop : null));
  const move = (e: PointerEvent) => pointer.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
  if (!still) window.addEventListener("pointermove", move, { passive: true });

  let gone = false;
  const ready = renderer.compileAsync(scene, camera).then(() => {
    if (gone) return;
    sizes.observe(canvas);
    frame();
    seen.observe(canvas);
  });

  return {
    ready,
    explore(on: boolean) {
      exploring = on;
      frame();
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
      [stone, haze, cloud, flare].forEach((t) => t.dispose());
      renderer.dispose();
    },
  };
}
