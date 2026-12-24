import {
  BufferAttribute,
  BufferGeometry,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from 'three';
import { buildClouds, createRandom } from './shapes.ts';

export interface SceneOptions {
  canvas: HTMLCanvasElement;
  /** Receives the pointer; drawing stops while it is off screen */
  host: HTMLElement;
  /** Index of the first shape */
  start: number;
  onFirstFrame(): void;
  /** The sequence moved on by itself */
  onAdvance(index: number): void;
  /** The browser took the WebGL context away */
  onLost(): void;
}

export interface SceneHandle {
  goTo(index: number): void;
  /** Paused: no sequence and no idle movement. Shapes still change on goTo. */
  setPlaying(playing: boolean): void;
  dispose(): void;
}

const POINTS = 16_000;
const MORPH_SECONDS = 1.7;
const HOLD_SECONDS = 4.6;
const FOV = 36;
const CAMERA_Z = 6.9;

const VERTEX = /* glsl */ `
  attribute vec3 target;
  attribute float accent, targetAccent, seed;
  uniform float uMorph, uTime, uSize, uPush;
  uniform vec2 uPointer;
  varying float vAccent, vDepth, vGradient, vFade;

  void main() {
    // Each point leaves at its own moment, and swirls on the way
    float t = clamp(uMorph * 1.6 - seed * 0.6, 0.0, 1.0);
    t = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
    vec3 p = mix(position, target, t);
    p += sin(3.14159 * t) * 0.42 * vec3(sin(seed * 40.0 + p.y * 2.0), cos(seed * 63.0 + p.x * 2.0), sin(seed * 91.0 + p.z));
    p += 0.011 * vec3(sin(uTime * 1.3 + seed * 60.0), cos(uTime * 1.1 + seed * 80.0), sin(uTime + seed * 99.0));

    // The pointer pushes nearby points away
    vec4 world = modelMatrix * vec4(p, 1.0);
    vec2 away = world.xy - uPointer;
    float force = uPush * exp(-dot(away, away) * 4.5);
    world.xy += normalize(away + vec2(0.0001)) * force * (0.22 + seed * 0.2);
    world.z += force * (seed - 0.2) * 0.9;

    vec4 view = viewMatrix * world;
    gl_Position = projectionMatrix * view;
    // Points vanish before the canvas edge, which would cut them in a straight line
    vFade = 1.0 - smoothstep(0.8, 0.97, length(gl_Position.xy / gl_Position.w));
    vAccent = mix(accent, targetAccent, t);
    vGradient = smoothstep(-1.5, 1.5, world.x * 0.8 - world.y * 0.6);
    vDepth = smoothstep(-8.6, -5.2, view.z);
    gl_PointSize = uSize * (1.5 + seed * seed * 2.0 + vAccent * 0.5) * (6.6 / -view.z);
  }
`;

// The two brand colors are --accent and --accent-2
const FRAGMENT = /* glsl */ `
  varying float vAccent, vDepth, vGradient, vFade;

  void main() {
    float alpha = smoothstep(0.5, 0.34, length(gl_PointCoord - 0.5));
    vec3 brand = mix(vec3(0.478, 0.631, 1.0), vec3(0.776, 0.604, 1.0), vGradient);
    vec3 color = mix(brand * mix(0.72, 1.08, vDepth), vec3(1.0), vAccent * 0.9);
    gl_FragColor = vec4(color, alpha * vFade * mix(0.34, 0.95, vDepth));
  }
`;

/** Same easing as the vertex shader: how far a point is on its way. */
function progress(morph: number, seed: number): number {
  const t = Math.max(0, Math.min(1, morph * 1.6 - seed * 0.6));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

/** Throws when the browser cannot create a WebGL context. */
export function createScene({ canvas, host, start, onFirstFrame, onAdvance, onLost }: SceneOptions): SceneHandle {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const random = createRandom();
  const clouds = buildClouds(POINTS, random);

  // Points start as a cloud that thins out evenly, and gather into the first shape
  const spread = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(random() * Math.PI * 2);
  const scattered = new Float32Array(POINTS * 3).map(() => spread() * 0.95);
  const seeds = new Float32Array(POINTS).map(() => random());

  const position = new BufferAttribute(scattered, 3);
  const target = new BufferAttribute(clouds[start].positions.slice(), 3);
  const accent = new BufferAttribute(new Float32Array(POINTS), 1);
  const targetAccent = new BufferAttribute(clouds[start].accents.slice(), 1);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', position);
  geometry.setAttribute('target', target);
  geometry.setAttribute('accent', accent);
  geometry.setAttribute('targetAccent', targetAccent);
  geometry.setAttribute('seed', new BufferAttribute(seeds, 1));

  const uniforms = {
    uMorph: { value: 0 },
    uTime: { value: 0 },
    uSize: { value: 1 },
    uPointer: { value: new Vector2(9, 9) },
    uPush: { value: 0 },
  };
  const material = new ShaderMaterial({
    uniforms,
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  const scene = new Scene();
  scene.add(points);
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 50);
  camera.position.z = CAMERA_Z;

  let current = start;
  let playing = true;
  let held = 0;
  let flow = 1; // idle movement: 1 moving, 0 still
  let frame = 0;
  let last = 0;
  let onScreen = true;
  let drawn = false;
  const pointer = { at: new Vector2(9, 9), push: 0, tiltX: 0, tiltY: 0 };
  const tilt = { x: 0, y: 0 };

  function goTo(index: number) {
    held = 0;
    if (index === current) return;
    current = index;
    // Freeze every point where it is now, so an interrupted change does not jump
    const morph = uniforms.uMorph.value;
    for (let i = 0; i < POINTS; i++) {
      const t = progress(morph, seeds[i]);
      for (let j = i * 3; j < i * 3 + 3; j++) position.array[j] += (target.array[j] - position.array[j]) * t;
      accent.array[i] += (targetAccent.array[i] - accent.array[i]) * t;
    }
    target.array.set(clouds[index].positions);
    targetAccent.array.set(clouds[index].accents);
    for (const attribute of [position, target, accent, targetAccent]) attribute.needsUpdate = true;
    uniforms.uMorph.value = 0;
  }

  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    // The first timestamp after starting can be older than `last`
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;

    flow += ((playing ? 1 : 0) - flow) * Math.min(1, dt * 4);
    uniforms.uTime.value += dt * flow;
    uniforms.uMorph.value = Math.min(1, uniforms.uMorph.value + dt / MORPH_SECONDS);
    uniforms.uPush.value += (pointer.push - uniforms.uPush.value) * Math.min(1, dt * 5);
    uniforms.uPointer.value.lerp(pointer.at, Math.min(1, dt * 9));

    tilt.x += (-pointer.tiltY * 0.16 - tilt.x) * dt * 3;
    tilt.y += (pointer.tiltX * 0.3 - tilt.y) * dt * 3;
    const time = uniforms.uTime.value;
    points.rotation.set(0.2 + Math.sin(time * 0.23) * 0.05 + tilt.x, -0.42 + Math.sin(time * 0.32) * 0.34 + tilt.y, 0);

    if (playing) {
      held += dt;
      if (held > HOLD_SECONDS) {
        goTo((current + 1) % clouds.length);
        onAdvance(current);
      }
    }
    renderer.render(scene, camera);
    if (!drawn) {
      drawn = true;
      onFirstFrame();
    }
  }

  /** Runs the frame loop only while someone can see it. */
  function updateLoop() {
    cancelAnimationFrame(frame);
    if (!onScreen || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    uniforms.uSize.value = renderer.getPixelRatio() * Math.max(0.8, height / 760);
  }

  function onPointerMove(event: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 2 - 1;
    const y = 1 - ((event.clientY - box.top) / box.height) * 2;
    const halfHeight = Math.tan((FOV * Math.PI) / 360) * CAMERA_Z;
    pointer.at.set(x * halfHeight * camera.aspect, y * halfHeight);
    pointer.tiltX = clamp(x);
    pointer.tiltY = clamp(y);
    pointer.push = 1;
  }

  function onPointerLeave() {
    pointer.push = pointer.tiltX = pointer.tiltY = 0;
  }

  const events = new AbortController();
  const { signal } = events;
  host.addEventListener('pointermove', onPointerMove, { signal });
  host.addEventListener('pointerleave', onPointerLeave, { signal });
  document.addEventListener('visibilitychange', updateLoop, { signal });
  canvas.addEventListener('webglcontextlost', onLost, { signal });
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const visibility = new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1].isIntersecting;
    updateLoop();
  });
  visibility.observe(host);
  resize();

  return {
    goTo,
    setPlaying(next) {
      playing = next;
      held = 0;
    },
    dispose() {
      cancelAnimationFrame(frame);
      events.abort();
      resizeObserver.disconnect();
      visibility.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
