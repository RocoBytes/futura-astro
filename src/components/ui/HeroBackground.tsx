import { useEffect, useRef } from 'react';

interface Props {
  mode?: 'mesh' | 'particles' | 'aurora';
  intensity?: number;
}

export default function HeroBackground({ mode = 'mesh', intensity = 1 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });
  const stateRef = useRef<{
    t: number; w: number; h: number; dpr: number;
    particles: Array<{ x: number; y: number; vx: number; vy: number; r: number; pulsePhase: number }>;
    beams: Array<{ x: number; speed: number; phase: number; width: number; hue: number }>;
    orbs: Array<{ x: number; y: number; r: number; color: [number, number, number]; vx: number; vy: number; phase: number; parX: number; parY: number }>;
    sparks: Array<{ x: number; y: number; vy: number; vx: number; r: number; a: number; pulse: number }>;
  }>({ t: 0, w: 0, h: 0, dpr: 1, particles: [], beams: [], orbs: [], sparks: [] });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    stateRef.current.dpr = dpr;

    const seed = () => {
      const { w, h } = stateRef.current;
      stateRef.current.orbs = [
        { x: w * 0.2, y: h * 0.3, r: Math.max(w, h) * 0.45, color: [74, 108, 247], vx: 0.0005, vy: 0.00035, phase: 0, parX: 0.06, parY: 0.04 },
        { x: w * 0.75, y: h * 0.55, r: Math.max(w, h) * 0.5, color: [122, 73, 247], vx: -0.00042, vy: 0.00055, phase: 1.3, parX: -0.08, parY: 0.05 },
        { x: w * 0.55, y: h * 0.85, r: Math.max(w, h) * 0.4, color: [56, 189, 248], vx: 0.0004, vy: -0.0005, phase: 2.6, parX: 0.05, parY: -0.07 },
        { x: w * 0.1, y: h * 0.9, r: Math.max(w, h) * 0.35, color: [217, 70, 239], vx: -0.0003, vy: -0.0004, phase: 4.0, parX: -0.05, parY: -0.04 },
      ];
      const count = Math.floor((w * h) / 14000);
      stateRef.current.particles = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 1.6 + 0.4, pulsePhase: Math.random() * Math.PI * 2,
      }));
      stateRef.current.beams = Array.from({ length: 6 }, (_, i) => ({
        x: (i / 6) * w + Math.random() * 100,
        speed: 0.0008 + Math.random() * 0.001,
        phase: Math.random() * Math.PI * 2,
        width: 120 + Math.random() * 180,
        hue: [200, 230, 270, 290, 250, 210][i],
      }));
      stateRef.current.sparks = Array.from({ length: 28 }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vy: -(Math.random() * 0.25 + 0.08), vx: (Math.random() - 0.5) * 0.08,
        r: Math.random() * 1.3 + 0.4, a: Math.random() * 0.6 + 0.2,
        pulse: Math.random() * Math.PI * 2,
      }));
    };

    const getContainer = () =>
      (canvas.closest('section') ?? canvas.parentElement) as HTMLElement;

    const resize = () => {
      const rect = getContainer().getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      stateRef.current.w = w; stateRef.current.h = h;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const noiseTile = (() => {
      const size = 128;
      const off = document.createElement('canvas');
      off.width = size; off.height = size;
      const c = off.getContext('2d')!;
      const img = c.createImageData(size, size);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.random() * 255;
        img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v; img.data[i + 3] = 255;
      }
      c.putImageData(img, 0, 0);
      return off;
    })();

    const drawGrain = (alpha = 0.04) => {
      const { w, h, t } = stateRef.current;
      ctx.globalAlpha = alpha;
      const ox = Math.floor((t * 0.05) % 128);
      const oy = Math.floor((t * 0.07) % 128);
      const pattern = ctx.createPattern(noiseTile, 'repeat')!;
      ctx.fillStyle = pattern;
      ctx.save();
      ctx.translate(-ox, -oy);
      ctx.fillRect(ox, oy, w, h);
      ctx.restore();
      ctx.globalAlpha = 1;
    };

    const drawVignette = () => {
      const { w, h } = stateRef.current;
      const v = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
      v.addColorStop(0, 'rgba(0,0,0,0)');
      v.addColorStop(1, 'rgba(0,0,0,0.55)');
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, w, h);
    };

    const drawSparks = (dt: number) => {
      const { w, h, sparks } = stateRef.current;
      for (const s of sparks) {
        s.x += s.vx; s.y += s.vy;
        s.pulse += dt * 0.003;
        if (s.y < -10) { s.y = h + 10; s.x = Math.random() * w; }
        if (s.x < -10) s.x = w + 10;
        if (s.x > w + 10) s.x = -10;
        const pulse = 0.6 + Math.sin(s.pulse) * 0.4;
        const a = s.a * pulse * intensity;
        ctx.fillStyle = `rgba(200,220,255,${a})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r * pulse, 0, Math.PI * 2); ctx.fill();
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 6);
        g.addColorStop(0, `rgba(122,161,255,${a * 0.6})`);
        g.addColorStop(1, 'rgba(122,161,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 6, 0, Math.PI * 2); ctx.fill();
      }
    };

    const drawMesh = (dt: number) => {
      const { w, h, orbs } = stateRef.current;
      stateRef.current.t += dt;
      const t = stateRef.current.t;
      const m = mouseRef.current;
      m.x += (m.tx - m.x) * 0.05; m.y += (m.ty - m.y) * 0.05;
      const mox = m.x - 0.5, moy = m.y - 0.5;
      ctx.fillStyle = '#070a14'; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const orb of orbs) {
        const cx = orb.x + Math.sin(t * orb.vx + orb.phase) * w * 0.22 + mox * w * orb.parX;
        const cy = orb.y + Math.cos(t * orb.vy + orb.phase) * h * 0.22 + moy * h * orb.parY;
        const breath = 1 + Math.sin(t * 0.0012 + orb.phase) * 0.08;
        const r = orb.r * breath;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        const [rr, gg, bb] = orb.color;
        const a = 0.6 * intensity;
        grad.addColorStop(0, `rgba(${rr},${gg},${bb},${a})`);
        grad.addColorStop(0.4, `rgba(${rr},${gg},${bb},${a * 0.4})`);
        grad.addColorStop(1, `rgba(${rr},${gg},${bb},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      }
      drawSparks(dt);
      ctx.globalCompositeOperation = 'source-over';
      drawGrain(0.025); drawVignette();
    };

    const drawParticles = (dt: number) => {
      const { w, h, particles } = stateRef.current;
      stateRef.current.t += dt;
      const t = stateRef.current.t;
      const m = mouseRef.current;
      m.x += (m.tx - m.x) * 0.06; m.y += (m.ty - m.y) * 0.06;
      const mx = m.x * w, my = m.y * h;
      ctx.fillStyle = '#070a14'; ctx.fillRect(0, 0, w, h);
      const bg = ctx.createRadialGradient(mx, my, 0, mx, my, Math.max(w, h) * 0.7);
      bg.addColorStop(0, 'rgba(74,108,247,0.22)'); bg.addColorStop(1, 'rgba(7,10,20,0)');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      for (const p of particles) {
        const dx = mx - p.x, dy = my - p.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 200 * 200) { p.vx += dx * 0.0008; p.vy += dy * 0.0008; }
        p.vx *= 0.985; p.vy *= 0.985;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x += w; if (p.x > w) p.x -= w;
        if (p.y < 0) p.y += h; if (p.y > h) p.y -= h;
      }
      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            const o = (1 - d / 130) * 0.4 * intensity;
            ctx.strokeStyle = `rgba(122,161,255,${o})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        const pulse = 0.7 + Math.sin(t * 0.003 + p.pulsePhase) * 0.3;
        ctx.fillStyle = `rgba(180,200,255,${0.85 * pulse})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * pulse, 0, Math.PI * 2); ctx.fill();
      }
      drawVignette();
    };

    const drawAurora = (dt: number) => {
      const { w, h, beams } = stateRef.current;
      stateRef.current.t += dt;
      const t = stateRef.current.t;
      const m = mouseRef.current;
      m.x += (m.tx - m.x) * 0.05; m.y += (m.ty - m.y) * 0.05;
      const mox = (m.x - 0.5) * w * 0.12;
      ctx.fillStyle = '#04060f'; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const beam of beams) {
        const x = beam.x + Math.sin(t * beam.speed + beam.phase) * w * 0.32 + mox;
        const grad = ctx.createLinearGradient(x, 0, x, h);
        const wobble = Math.sin(t * 0.0015 + beam.phase) * 0.35 + 0.65;
        const a = 0.45 * intensity * wobble;
        grad.addColorStop(0, `hsla(${beam.hue}, 90%, 65%, 0)`);
        grad.addColorStop(0.5, `hsla(${beam.hue}, 90%, 65%, ${a})`);
        grad.addColorStop(1, `hsla(${beam.hue}, 90%, 65%, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(x - beam.width / 2, 0, beam.width, h);
      }
      drawSparks(dt);
      ctx.globalCompositeOperation = 'source-over';
      const horizon = ctx.createLinearGradient(0, h * 0.5, 0, h);
      horizon.addColorStop(0, 'rgba(0,0,0,0)'); horizon.addColorStop(1, 'rgba(0,0,0,0.4)');
      ctx.fillStyle = horizon; ctx.fillRect(0, h * 0.5, w, h * 0.5);
      drawGrain(0.03);
    };

    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      if (mode === 'mesh') drawMesh(dt);
      else if (mode === 'particles') drawParticles(dt);
      else drawAurora(dt);
      rafRef.current = requestAnimationFrame(loop);
    };

    resize();
    rafRef.current = requestAnimationFrame(loop);

    const ro = new ResizeObserver(resize);
    ro.observe(getContainer());

    const onMove = (e: PointerEvent) => {
      if (!canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      mouseRef.current.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      mouseRef.current.ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    };
    window.addEventListener('pointermove', onMove);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [mode, intensity]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        display: 'block', pointerEvents: 'none',
      }}
      aria-hidden="true"
    />
  );
}
