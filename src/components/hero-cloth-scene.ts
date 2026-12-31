import {
  Group,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  DoubleSide,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three";

/**
 * Five lengths of cloth in the same units as the still image they replace
 * (public/images/ink/cloth.webp, 1800 x 1700), so one can fade into the other.
 */
const ART = { width: 1800, height: 1700 };
const CLOTH_WIDTH = 292;
const LENGTHS = [1010, 1180, 1330, 1450, 1560];
const DEPTHS = [60, -110, 40, -90, 90];
const CAMERA_DISTANCE = 3000;
const DEG = Math.PI / 180;

/** Seconds: when each round of dipping starts, and how long the ink climbs. */
const ROUND_START = 0.35;
const ROUND_GAP = 0.62;
const ROUND_LENGTH = 1.5;
/**
 * Seconds of free movement before the air dies down. Everything is at rest
 * within five seconds, so the page needs no pause control (WCAG 2.2.2).
 * After that, only the visitor's own pointer or scrolling stirs the cloth.
 */
const OPENING = 3;
const STIR = 0.5;

const cloth = /* glsl */ `
  uniform float uTime, uIndex, uLength, uAir;
  uniform vec2 uSwing, uTrail;
  const float TAU = 6.2831853;
  // u runs across the cloth; t runs down it, 0 at the top of the frame.
  vec3 hang(float u, float t) {
    float ph = uIndex * 2.1, s = max(t, 0.0);
    float drift = uAir * 0.35 * sin(uTime * 0.45 + uIndex);
    float folds = sin(TAU * (2.1 * u + 0.10 * sin(t * uLength / 500.0 + ph)) + ph + drift * s)
      + 0.55 * sin(TAU * (4.3 * u - 0.08 * t) + 1.3 * ph - drift * s)
      + 0.22 * sin(TAU * 7.7 * u + ph * 3.0 + t);
    float z = 26.0 * (0.35 + 0.65 * s) * folds;
    float x = (u - 0.5) * ${CLOTH_WIDTH}.0;
    // Air travels along the row and down each cloth.
    float reach = pow(s, 1.5);
    float gust = 0.7 + 0.6 * pow(0.5 + 0.5 * sin(uTime * 0.62 - uIndex * 0.7), 3.0);
    z += uAir * gust * reach * 82.0 * sin(uTime * 0.95 - uIndex * 0.75 - t * 2.6);
    z += uAir * gust * s * 15.0 * sin(t * 9.5 - uTime * 1.9 + u * 2.4 + ph);
    x += uAir * gust * reach * 18.0 * sin(uTime * 0.6 + uIndex * 1.3 - t * 1.4);
    float twist = uAir * s * 0.46 * sin(uTime * 0.52 + uIndex * 1.9 - t);
    vec2 turned = vec2(x * cos(twist), z + x * sin(twist));
    // The hem follows late, as cloth does.
    vec2 swing = mix(uSwing, uTrail, s) * reach;
    float hem = 7.0 * sin(TAU * 2.1 * u + ph);
    float lift = dot(swing, swing) / (2.0 * uLength);
    return vec3(turned.x + swing.x, -t * (uLength + hem) + lift, turned.y + swing.y);
  }
`;
const clothVertex = /* glsl */ `
  ${cloth}
  varying vec2 vCloth;
  varying vec2 vSlope;
  void main() {
    float u = uv.x, t = 1.0 - uv.y * 1.12;
    vec3 p = hang(u, t);
    vec3 across = hang(u + 0.004, t) - p, down = hang(u, t + 0.004) - p;
    vec3 n = normalize(cross(across, down));
    n *= sign(n.z);
    vSlope = -n.xy / max(abs(n.z), 0.2);
    vCloth = vec2(u, t);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;
const clothFragment = /* glsl */ `
  precision highp float;
  uniform float uIndex, uLength, uDip[5];
  varying vec2 vCloth;
  varying vec2 vSlope;
  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
      mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y) * 2.0 - 1.0;
  }
  void main() {
    vec2 px = vec2(vCloth.x * ${CLOTH_WIDTH}.0, vCloth.y * uLength);
    vec2 seed = px + uIndex * 431.0;
    float depth = 0.035;
    for (int j = 0; j < 5; j++) {
      float f = float(j);
      if (f > uIndex) break;
      float line = mix(uLength + 90.0, uLength * (0.70 - 0.145 * f), uDip[j]);
      float edge = px.y - line - 20.0 * noise(vec2(seed.x / 42.0, f * 7.0 + uIndex))
        - 6.0 * noise(vec2(seed.x / 9.0, f * 3.0));
      depth += 0.30 * (1.0 + 0.10 * vCloth.y) / (1.0 + exp(-edge / (11.0 + 5.0 * f)));
      // Ink gathers along the waterline, more so while it is still climbing.
      depth += (0.05 + 0.10 * (1.0 - uDip[j])) * exp(-pow((edge - 10.0) / 9.0, 2.0));
    }
    depth *= 1.0 + 0.07 * noise(seed / 38.0) + 0.05 * noise(seed / 11.0) + 0.03 * noise(seed / 4.0);
    vec3 ink = exp(-depth * vec3(1.80, 1.74, 1.66)) * vec3(0.965, 0.975, 0.97);
    float nx = vSlope.x * 1.87 + vSlope.y * 2.4, k = 1.0 / sqrt(1.0 + nx * nx);
    float light = (1.0 / sqrt(1.0 + nx * nx * 0.32)) * (1.0 + 0.28 * nx * k);
    light = 0.93 + 0.34 * (light - 0.80);
    float weave = 0.022 * (hash(floor(px / 2.0)) - 0.5);
    gl_FragColor = vec4(ink * (light + weave), 1.0);
  }
`;
const shadowVertex = /* glsl */ `
  ${cloth}
  varying vec2 vPx;
  void main() {
    vec2 px = vec2(uv.x * ${CLOTH_WIDTH + 200}.0 - 100.0, (1.0 - uv.y * 1.12) * (uLength + 100.0));
    vPx = px;
    vec3 middle = hang(0.5, clamp(px.y / uLength, 0.0, 1.0));
    vec3 p = vec3(px.x - ${CLOTH_WIDTH / 2}.0 + middle.x + 34.0 + middle.z * 0.25, -px.y - 22.0, -70.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;
const shadowFragment = /* glsl */ `
  precision highp float;
  uniform float uLength;
  varying vec2 vPx;
  void main() {
    float a = smoothstep(-55.0, 55.0, vPx.x) * smoothstep(-55.0, 55.0, ${CLOTH_WIDTH}.0 - vPx.x)
      * smoothstep(-55.0, 55.0, uLength - vPx.y);
    gl_FragColor = vec4(0.0, 0.0, 0.0, 0.20 * a);
  }
`;

const clamp = (n: number, low: number, high: number) =>
  Math.min(high, Math.max(low, n));
const easeOut = (n: number) => 1 - Math.pow(1 - n, 3.2);

export type ClothScene = { dispose: () => void };

/**
 * Draws into `canvas`, lined up with `frame` (the box the still image fills).
 * Throws when WebGL is unavailable. Calls `onGiveUp` if the device cannot keep
 * up, so the caller can go back to the still image.
 */
export function startClothScene({
  canvas,
  frame,
  intro,
  onReady,
  onGiveUp,
}: {
  canvas: HTMLCanvasElement;
  frame: HTMLElement;
  intro: boolean;
  onReady: () => void;
  onGiveUp: () => void;
}): ClothScene {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  const row = new Group();
  scene.add(row);
  const camera = new PerspectiveCamera(30, 1, 100, 6000);
  const clothShape = new PlaneGeometry(1, 1, 72, 48);
  const shadowShape = new PlaneGeometry(1, 1, 1, 24);

  const time = { value: 0 };
  const air = { value: 0 };
  const dip = { value: new Array<number>(5).fill(intro ? 0 : 1) };
  const gap = (1700 - 5 * CLOTH_WIDTH) / 5;
  const cloths = LENGTHS.map((length, i) => {
    const uniforms = {
      uTime: time,
      uAir: air,
      uDip: dip,
      uIndex: { value: i },
      uLength: { value: length },
      uSwing: { value: new Vector2() },
      uTrail: { value: new Vector2() },
    };
    const fabric = new Mesh(
      clothShape,
      new ShaderMaterial({
        uniforms,
        vertexShader: clothVertex,
        fragmentShader: clothFragment,
        side: DoubleSide,
        // Opaque, but listed as transparent so it is drawn after the shadows.
        transparent: true,
      }),
    );
    const shadow = new Mesh(
      shadowShape,
      new ShaderMaterial({
        uniforms,
        vertexShader: shadowVertex,
        fragmentShader: shadowFragment,
        transparent: true,
        depthWrite: false,
        depthTest: false,
      }),
    );
    const x = gap / 2 + i * (CLOTH_WIDTH + gap) + CLOTH_WIDTH / 2;
    shadow.renderOrder = 0;
    fabric.renderOrder = 1;
    for (const mesh of [fabric, shadow]) {
      mesh.frustumCulled = false;
      mesh.position.x = x - ART.width / 2;
      row.add(mesh);
    }
    return { x, fabric, uniforms, velocity: new Vector2() };
  });

  let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
  let view = { x: 0, y: 0, scale: 1 };
  const resize = () => {
    const outer = canvas.getBoundingClientRect();
    const inner = frame.getBoundingClientRect();
    if (!outer.width || !inner.width) return;
    // The same crop as the image: object-fit cover, object-position 50% 30%.
    const scale = Math.max(inner.width / ART.width, inner.height / ART.height);
    const left =
      (ART.width - inner.width / scale) * 0.5 -
      (inner.left - outer.left) / scale;
    const top =
      (ART.height - inner.height / scale) * 0.3 -
      (inner.top - outer.top) / scale;
    const width = outer.width / scale;
    const height = outer.height / scale;
    view = { x: left, y: top, scale };
    camera.aspect = width / height;
    camera.fov = (2 * Math.atan(height / 2 / CAMERA_DISTANCE)) / DEG;
    camera.position.set(
      left + width / 2 - ART.width / 2,
      -(top + height / 2),
      CAMERA_DISTANCE,
    );
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(outer.width, outer.height, false);
  };

  let turnTarget = 0;
  let turn = 0;
  let lastPointer: { x: number; y: number; at: number } | null = null;
  const stir = () => {
    stirredAt = clock;
    resting = false;
    run();
  };
  const onPointer = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const box = canvas.getBoundingClientRect();
    if (event.clientY > box.bottom || event.clientY < box.top) {
      lastPointer = null;
      return;
    }
    turnTarget = (event.clientX / window.innerWidth - 0.5) * 2;
    const x = (event.clientX - box.left) / view.scale + view.x;
    const y = (event.clientY - box.top) / view.scale + view.y;
    const now = performance.now();
    if (lastPointer && now > lastPointer.at) {
      const seconds = Math.max((now - lastPointer.at) / 1000, 0.008);
      const speed = clamp((x - lastPointer.x) / seconds, -5000, 5000);
      for (const c of cloths) {
        const near = Math.exp(-Math.pow((x - c.x) / 230, 2));
        const low = clamp(y / c.uniforms.uLength.value, 0.15, 1);
        c.velocity.x += speed * near * low * 0.045;
        c.velocity.y -= Math.abs(speed) * near * low * 0.05;
      }
    }
    lastPointer = { x, y, at: now };
    stir();
  };

  let frameId = 0;
  let previous = 0;
  let clock = 0; // seconds of running time
  let elapsed = 0; // seconds of air, which slows to a stop
  let pace = 1;
  let stirredAt = OPENING - STIR;
  let resting = false;
  let visible = true;
  let ready = false;
  let sample = { frames: 0, seconds: 0 };

  const draw = () => {
    if (intro)
      dip.value.forEach((_, j) => {
        dip.value[j] = easeOut(
          clamp((clock - ROUND_START - j * ROUND_GAP) / ROUND_LENGTH, 0, 1),
        );
      });
    // Everything starts flat and still, matching the image, then takes on air.
    const settle = easeOut(clamp(clock / 3.5, 0, 1));
    time.value = elapsed;
    air.value = settle;
    row.rotation.y =
      settle * (7 * Math.sin(elapsed * 0.3 + 0.5) + 8 * turn) * DEG;
    cloths.forEach((c, i) => {
      c.fabric.position.z = DEPTHS[i] * settle;
    });
    renderer.render(scene, camera);
  };

  const step = (real: number) => {
    const dt = Math.min(real, 0.05);
    clock += real;
    const moving = clock - stirredAt < STIR;
    pace +=
      ((moving ? 1 : 0) - pace) * (1 - Math.exp(-dt * (moving ? 4 : 2.6)));
    elapsed += dt * pace;
    let motion = pace + Math.abs(turnTarget - turn);
    turn += (turnTarget - turn) * (1 - Math.exp(-dt * 2.2));
    for (const c of cloths) {
      const swing = c.uniforms.uSwing.value;
      const trail = c.uniforms.uTrail.value;
      // A damped pendulum, with the hem catching up behind it.
      c.velocity.x += (-7.5 * swing.x - 1.5 * c.velocity.x) * dt;
      c.velocity.y += (-7.5 * swing.y - 1.5 * c.velocity.y) * dt;
      swing.x = clamp(swing.x + c.velocity.x * dt, -110, 110);
      swing.y = clamp(swing.y + c.velocity.y * dt, -260, 260);
      trail.lerp(swing, 1 - Math.exp(-dt * 5));
      motion += (swing.length() + trail.length() + c.velocity.length()) / 100;
    }
    const inked = !intro || clock > ROUND_START + 4 * ROUND_GAP + ROUND_LENGTH;
    // Hold this pose, and stop drawing, once nothing visible is changing.
    if (!moving && inked && motion < 0.02) {
      pace = 0;
      resting = true;
    }
  };

  const tick = (now: number) => {
    frameId = requestAnimationFrame(tick);
    const real = previous ? (now - previous) / 1000 : 0;
    previous = now;
    step(Math.min(real, 0.25));
    draw();
    if (!ready) {
      ready = true;
      onReady();
      return;
    }
    if (resting) {
      run();
      return;
    }
    // Judge speed over two seconds: lower the resolution once, then give up.
    if (real > 0 && real < 1) {
      sample.frames++;
      sample.seconds += real;
    }
    if (sample.seconds > 2) {
      const fps = sample.frames / sample.seconds;
      sample = { frames: 0, seconds: 0 };
      if (fps < 40 && pixelRatio > 1) {
        pixelRatio = 1;
        resize();
      } else if (fps < 22) onGiveUp();
    }
  };

  const run = () => {
    const active = visible && !resting;
    if (active && !frameId) {
      previous = 0;
      frameId = requestAnimationFrame(tick);
    } else if (!active && frameId) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
    canvas.dataset.moving = String(active);
  };

  const resizer = new ResizeObserver(() => {
    resize();
    if (!frameId && ready) draw();
  });
  const watcher = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  });
  const onLost = (event: Event) => {
    event.preventDefault();
    onGiveUp();
  };
  resize();
  resizer.observe(canvas);
  resizer.observe(frame);
  watcher.observe(canvas);
  canvas.addEventListener("webglcontextlost", onLost);
  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("scroll", stir, { passive: true });
  run();

  return {
    dispose() {
      cancelAnimationFrame(frameId);
      resizer.disconnect();
      watcher.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", stir);
      clothShape.dispose();
      shadowShape.dispose();
      row.children.forEach((child) =>
        ((child as Mesh).material as ShaderMaterial).dispose(),
      );
      renderer.dispose();
    },
  };
}
