/** Point clouds for the hero scene, one per service and in the order of SERVICES. */

export interface Cloud {
  /** x, y, z per point */
  positions: Float32Array;
  /** 1 for highlighted points, 0 for the rest */
  accents: Float32Array;
}

type Random = () => number;
type Vec = [number, number, number];
type Sampler = () => Vec;
/** Share of the points, where they fall, and whether they are highlighted */
type Part = [weight: number, sample: Sampler, accent?: boolean];

const TAU = Math.PI * 2;

/** Seeded generator (Park-Miller), so every visit draws the same shapes. */
export function createRandom(seed = 7): Random {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

function createSamplers(random: Random) {
  const range = (a: number, b: number) => a + (b - a) * random();
  const sign = () => (random() < 0.5 ? -1 : 1);

  const segment = (a: Vec, b: Vec): Sampler => () => {
    const t = random();
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  };

  const rect = (x0: number, y0: number, x1: number, y1: number, z: number): Sampler => () =>
    [range(x0, x1), range(y0, y1), z];

  const frame = (x0: number, y0: number, x1: number, y1: number, z: number): Sampler => () => {
    const w = x1 - x0;
    const h = y1 - y0;
    let d = random() * 2 * (w + h);
    if (d < w) return [x0 + d, y0, z];
    d -= w;
    if (d < h) return [x1, y0 + d, z];
    d -= h;
    if (d < w) return [x1 - d, y1, z];
    return [x0, y1 - (d - w), z];
  };

  /** Surface of a box given its center and half sizes; `edges` is the share of points on its edges. */
  const box = (center: Vec, half: Vec, edges: number): Sampler => () => {
    const p: Vec = [range(-1, 1), range(-1, 1), range(-1, 1)];
    const axis = Math.floor(random() * 3);
    if (random() < edges) {
      p[(axis + 1) % 3] = sign();
      p[(axis + 2) % 3] = sign();
    } else {
      p[axis] = sign();
    }
    return [center[0] + p[0] * half[0], center[1] + p[1] * half[1], center[2] + p[2] * half[2]];
  };

  const sphere = (c: Vec, r: number): Sampler => () => {
    const u = range(-1, 1);
    const a = range(0, TAU);
    const q = Math.sqrt(1 - u * u);
    return [c[0] + r * q * Math.cos(a), c[1] + r * u, c[2] + r * q * Math.sin(a)];
  };

  const ring = (y: number, r: number, jitter: number): Sampler => () => {
    const a = range(0, TAU);
    return [r * Math.cos(a), y + range(-jitter, jitter), r * Math.sin(a)];
  };

  const disc = (y: number, r: number): Sampler => () => {
    const a = range(0, TAU);
    const q = r * Math.sqrt(random());
    return [q * Math.cos(a), y, q * Math.sin(a)];
  };

  const wall = (y0: number, y1: number, r: number): Sampler => () => {
    const a = range(0, TAU);
    return [r * Math.cos(a), range(y0, y1), r * Math.sin(a)];
  };

  return { range, sign, segment, rect, frame, box, sphere, ring, disc, wall };
}

type Samplers = ReturnType<typeof createSamplers>;

/** Layered browser windows */
function web({ frame, segment, sphere, rect }: Samplers): Part[] {
  return [
    [9, frame(-1.5, -1.05, 1.5, 1.05, 0.35)],
    [4, segment([-1.5, 0.75, 0.35], [1.5, 0.75, 0.35])],
    [1, sphere([-1.33, 0.9, 0.35], 0.04)],
    [1, sphere([-1.18, 0.9, 0.35], 0.04)],
    [1, sphere([-1.03, 0.9, 0.35], 0.04)],
    [13, rect(-1.28, -0.05, 0.12, 0.52, 0.35)],
    [3, rect(-1.28, -0.3, -0.1, -0.2, 0.35)],
    [3, rect(-1.28, -0.5, -0.35, -0.4, 0.35)],
    [6, rect(-1.28, -0.88, -0.62, -0.66, 0.42), true],
    [5, frame(0.35, -0.88, 1.28, 0.52, 0.35)],
    [7, rect(0.35, 0.02, 1.28, 0.52, 0.35)],
    [3, rect(0.35, -0.3, 1.1, -0.2, 0.35)],
    [3, rect(0.35, -0.5, 0.9, -0.4, 0.35)],
    [8, frame(-1.2, -0.8, 1.8, 1.3, -0.35)],
    [4, segment([-1.2, 1, -0.35], [1.8, 1, -0.35])],
    [3, rect(-1.2, -0.8, 1.8, 1.3, -0.35)],
    [7, frame(-0.9, -0.55, 2.1, 1.55, -1.05)],
    [2, rect(-0.9, -0.55, 2.1, 1.55, -1.05)],
  ];
}

/** Hub with eight connected workspaces */
function support({ box, ring, segment }: Samplers): Part[] {
  const parts: Part[] = [[14, box([0, 0, 0], [0.34, 0.34, 0.34], 0.4), true], [6, ring(0, 1.55, 0.008)]];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const center: Vec = [1.55 * Math.cos(a), i % 2 ? 0.62 : -0.62, 1.55 * Math.sin(a)];
    parts.push([6, box(center, [0.2, 0.2, 0.2], 0.5)], [2.6, segment([0, 0, 0], center)]);
  }
  return parts;
}

/** Shield with a check mark */
function security({ range, sign, segment }: Samplers, random: Random): Part[] {
  const halfWidth = (y: number) => {
    if (y > -0.1) return 1.12;
    const t = (-0.1 - y) / 1.45;
    return 1.12 * Math.sqrt(Math.max(0, 1 - Math.pow(t, 1.7)));
  };
  const top = (x: number) => 0.95 + 0.4 * Math.pow(1 - Math.abs(x) / 1.12, 1.4);

  const outline = (scale: number, z: number): Sampler => () => {
    const side = sign();
    if (random() < 0.3) {
      const x = range(0, 1.12);
      return [side * x * scale, top(x) * scale, z];
    }
    const y = Math.max(-1.55, Math.min(0.95, 1.05 - 2.6 * Math.pow(random(), 0.85)));
    return [side * halfWidth(y) * scale, y * scale, z];
  };

  const face = (side: number): Sampler => () => {
    // Rejection sampling: most tries land inside the shield
    for (let n = 0; n < 40; n++) {
      const x = range(-1.12, 1.12);
      const y = range(-1.55, 1.35);
      if (y < top(x) && Math.abs(x) < halfWidth(y)) {
        const bulge = 1 - Math.min(1, (x * x) / 1.25 + (y * y) / 2.4);
        return [x, y, side * (0.16 + 0.26 * bulge)];
      }
    }
    return [0, 0, 0];
  };

  const stroke = (a: Vec, b: Vec): Sampler => {
    const line = segment(a, b);
    return () => {
      const [x, y] = line();
      return [x + range(-0.075, 0.075), y + range(-0.075, 0.075), 0.5 + range(-0.04, 0.04)];
    };
  };

  return [
    [13, outline(1, 0.16)],
    [13, outline(1, -0.16)],
    [7, outline(1.16, 0)],
    [16, face(1)],
    [8, face(-1)],
    [5, stroke([-0.46, -0.02, 0], [-0.12, -0.38, 0]), true],
    [8, stroke([-0.12, -0.38, 0], [0.52, 0.42, 0]), true],
  ];
}

/** Network sphere: each node links to its four nearest neighbors */
function intelligence({ sphere, segment }: Samplers): Part[] {
  const count = 64;
  const nodes = Array.from({ length: count }, (_, i): Vec => {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996; // golden angle
    return [1.5 * r * Math.cos(a), 1.5 * y, 1.5 * r * Math.sin(a)];
  });

  const parts: Part[] = [[16, sphere([0, 0, 0], 0.42), true], [6, sphere([0, 0, 0], 0.3), true]];
  nodes.forEach((node, i) => {
    parts.push([0.5, sphere(node, 0.06)]);
    nodes
      .map((other, j) => ({ j, distance: Math.hypot(node[0] - other[0], node[1] - other[1], node[2] - other[2]) }))
      .sort((a, b) => a.distance - b.distance)
      .slice(1, 5)
      .filter(({ j }) => j > i)
      .forEach(({ j }) => parts.push([0.55, segment(node, nodes[j])]));
    if (i % 5 === 0) parts.push([0.7, segment([0, 0, 0], node)]);
  });
  return parts;
}

/** Rising columns with an arrow */
function seo({ range, box, segment }: Samplers, random: Random): Part[] {
  const columns = Array.from({ length: 5 }, (_, i): Part => {
    const h = 0.26 + i * 0.23;
    return [5 + i * 1.6, box([-1.44 + i * 0.72, -1.25 + h, 0], [0.24, h, 0.24], 0.5), i === 4];
  });
  const curve: Sampler = () => {
    const t = random();
    return [-1.6 + 3 * t, -0.35 + 1.65 * Math.pow(t, 1.5) + range(-0.012, 0.012), 0.45];
  };
  return [
    ...columns,
    [4, curve],
    [1.5, segment([1.4, 1.3, 0.45], [1.02, 1.24, 0.45])],
    [1.5, segment([1.4, 1.3, 0.45], [1.36, 0.9, 0.45])],
    [6, () => [range(-1.9, 1.9), -1.27, range(-0.7, 0.7)]],
  ];
}

/** Three stacked cylinders */
function databases({ ring, wall, disc }: Samplers): Part[] {
  return [-1, 0, 1].flatMap((y): Part[] => {
    const accent = y === 0;
    return [
      [5, ring(y + 0.34, 1.15, 0.006), accent],
      [5, ring(y - 0.34, 1.15, 0.006), accent],
      [9, wall(y - 0.34, y + 0.34, 1.15), accent],
      [6, disc(y + 0.34, 1.15), accent],
      [2, disc(y - 0.34, 1.15), accent],
    ];
  });
}

/** Modular cube with one module sliding out */
function sap({ box }: Samplers): Part[] {
  const parts: Part[] = [];
  for (const x of [-1, 1]) {
    for (const y of [-1, 1]) {
      for (const z of [-1, 1]) {
        const out = x > 0 && y > 0 && z > 0;
        const shift = out ? 0.3 : 0;
        const center: Vec = [x * 0.52 + shift - 0.08, y * 0.52 + shift - 0.12, z * 0.52 + shift];
        parts.push([out ? 9 : 7, box(center, [0.4, 0.4, 0.4], 0.62), out]);
      }
    }
  }
  return parts;
}

function shuffled(count: number, random: Random): number[] {
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function sampleCloud(parts: Part[], count: number, random: Random): Cloud {
  const total = parts.reduce((sum, [weight]) => sum + weight, 0);
  const positions = new Float32Array(count * 3);
  const accents = new Float32Array(count);
  // Shuffled, so points cross the whole figure when one shape becomes another
  const order = shuffled(count, random);

  let part = 0;
  let limit = parts[0][0] / total;
  for (let i = 0; i < count; i++) {
    while (i / count >= limit && part < parts.length - 1) limit += parts[++part][0] / total;
    const [, sample, accent] = parts[part];
    positions.set(sample(), order[i] * 3);
    accents[order[i]] = accent ? 1 : 0;
  }
  return { positions, accents };
}

export function buildClouds(count: number, random: Random): Cloud[] {
  const samplers = createSamplers(random);
  const shapes = [
    web(samplers),
    support(samplers),
    security(samplers, random),
    intelligence(samplers),
    seo(samplers, random),
    databases(samplers),
    sap(samplers),
  ];
  return shapes.map((parts) => sampleCloud(parts, count, random));
}
