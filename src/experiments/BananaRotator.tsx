import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { useAchievements } from '../lib/achievements';

type V = [number, number, number];
interface Face { pts: V[]; part: 'skin' | 'stem' | 'tip'; u: number; side: number }

/** A real 3D banana: a five-sided tube swept along a curve, painted back to front on a canvas. */
function buildBanana(): Face[] {
  const RINGS = 34, SIDES = 20;
  const rings: V[][] = [];
  for (let i = 0; i <= RINGS; i++) {
    const u = i / RINGS;
    const a = -1.05 + u * 2.1;
    const cx = Math.sin(a) * 1.55;
    const cy = (1 - Math.cos(a)) * 1.55 - 0.42;
    const body = Math.pow(Math.sin(Math.PI * (0.035 + u * 0.93)), 0.55);
    const radius = u < 0.09 ? 0.085 + Math.max(0, u - 0.04) * 3.2 : 0.36 * body;
    const ring: V[] = [];
    for (let j = 0; j < SIDES; j++) {
      const t = (j / SIDES) * Math.PI * 2;
      const r = radius * (1 + 0.065 * Math.cos(5 * t));
      // Cross-section lies in the plane normal to the spine; canvas y points down, so flip cy.
      ring.push([cx - Math.sin(a) * Math.cos(t) * r, -(cy + Math.cos(a) * Math.cos(t) * r), Math.sin(t) * r]);
    }
    rings.push(ring);
  }
  const faces: Face[] = [];
  for (let i = 0; i < RINGS; i++)
    for (let j = 0; j < SIDES; j++) {
      const k = (j + 1) % SIDES;
      const u = i / RINGS;
      faces.push({ pts: [rings[i][j], rings[i + 1][j], rings[i + 1][k], rings[i][k]], part: u < 0.09 ? 'stem' : u > 0.955 ? 'tip' : 'skin', u, side: j });
    }
  faces.push({ pts: rings[0], part: 'tip', u: 0, side: 0 }, { pts: [...rings[RINGS]].reverse(), part: 'tip', u: 1, side: 0 });
  return faces;
}

const FACES = buildBanana();
const RIPENESS = ['Aggressively green', 'Nearly there', 'Perfect (11 seconds)', 'Freckled', 'Banana bread destiny'];
const SKIN: V[] = [[126, 176, 46], [206, 205, 40], [255, 214, 16], [240, 178, 20], [214, 154, 44]];

export default function BananaRotator() {
  const { unlock } = useAchievements();
  const reduced = useReducedMotion();
  const canvas = useRef<HTMLCanvasElement>(null);
  const rot = useRef({ yaw: 0.2, pitch: 0.18, v: 0, total: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [auto, setAuto] = useState(!reduced);
  const [speed, setSpeed] = useState(30);
  const [ripe, setRipe] = useState(2);
  const [degrees, setDegrees] = useState(0);
  const settings = useRef({ auto, speed, ripe });
  settings.current = { auto, speed, ripe };

  const turn = (dYaw: number, dPitch = 0) => {
    const r = rot.current;
    r.yaw += dYaw;
    r.pitch = Math.max(-1.45, Math.min(1.45, r.pitch + dPitch));
    r.total += Math.abs(dYaw);
  };

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext('2d')!;
    let frame = 0, last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const { auto, speed, ripe } = settings.current;
      const r = rot.current;
      if (!drag.current) {
        if (auto) { r.yaw += (speed / 40) * dt; r.total += (speed / 40) * dt; }
        if (Math.abs(r.v) > 0.001) { r.yaw += r.v; r.total += Math.abs(r.v); r.v *= 0.95; }
      }
      const dpr = window.devicePixelRatio || 1;
      const w = el.clientWidth, h = el.clientHeight;
      if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) {
        el.width = Math.round(w * dpr);
        el.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const size = Math.min(w / 3.3, h / 2.7);
      ctx.fillStyle = 'rgba(23,21,15,0.16)';
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2 + size * 1.15, size * (0.55 + 0.75 * Math.abs(Math.cos(r.yaw))), size * 0.13, 0, 0, Math.PI * 2);
      ctx.fill();
      const cy = Math.cos(r.yaw), sy = Math.sin(r.yaw), cp = Math.cos(r.pitch), sp = Math.sin(r.pitch);
      const spin = ([x, y, z]: V): V => {
        const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
        return [x1, y * cp - z1 * sp, y * sp + z1 * cp];
      };
      const painted = FACES.map((f) => {
        const p = f.pts.map(spin);
        return { f, p, depth: p.reduce((s, v) => s + v[2], 0) / p.length };
      }).sort((a, b) => a.depth - b.depth);
      for (const { f, p } of painted) {
        const a: V = [p[1][0] - p[0][0], p[1][1] - p[0][1], p[1][2] - p[0][2]];
        const b: V = [p[2][0] - p[0][0], p[2][1] - p[0][1], p[2][2] - p[0][2]];
        let n: V = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
        const len = Math.hypot(...n) || 1;
        n = [n[0] / len, n[1] / len, n[2] / len];
        if (n[2] < 0) n = [-n[0], -n[1], -n[2]];
        const light = Math.max(0, n[0] * -0.4 + n[1] * -0.65 + n[2] * 0.65);
        let base: V = f.part === 'skin' ? SKIN[ripe] : f.part === 'stem' ? [125, 118, 36] : [66, 46, 20];
        const spotted = f.part === 'skin' && ripe >= 3 && (Math.sin(f.u * 431 + f.side * 97) * 43758.5453 % 1 + 1) % 1 < (ripe === 4 ? 0.22 : 0.08);
        if (spotted) base = [104, 66, 28];
        if (f.part === 'skin' && f.side % 4 === 0) base = [base[0] * 0.86, base[1] * 0.86, base[2] * 0.86];
        const k = 0.72 + light * 0.45, gloss = Math.pow(light, 14) * 90;
        const color = `rgb(${base.map((c) => Math.min(255, c * k + gloss) | 0).join(',')})`;
        ctx.beginPath();
        p.forEach((v, i) => {
          const persp = 5 / (5 - v[2]);
          const x = w / 2 + v[0] * size * persp, y = h / 2 + v[1] * size * persp;
          if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        });
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.fill();
        ctx.stroke();
      }
      const deg = Math.floor((r.total * 180) / Math.PI);
      setDegrees(deg);
      if (deg >= 1080) unlock('spin');
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [unlock]);

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="panel gridpaper relative overflow-hidden !bg-cobalt on-dark">
        <canvas
          ref={canvas}
          tabIndex={0}
          role="img"
          aria-label="Three dimensional banana. Drag, or use the arrow keys, to rotate it."
          data-cursor="spin"
          className="block h-[380px] w-full cursor-grab touch-none active:cursor-grabbing md:h-[500px]"
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, y: e.clientY }; rot.current.v = 0; }}
          onPointerMove={(e) => {
            if (!drag.current) return;
            const dx = (e.clientX - drag.current.x) * 0.011;
            turn(dx, (e.clientY - drag.current.y) * -0.008);
            rot.current.v = reduced ? 0 : dx;
            drag.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
          onKeyDown={(e) => {
            const move = ({ ArrowLeft: [-0.3, 0], ArrowRight: [0.3, 0], ArrowUp: [0, 0.2], ArrowDown: [0, -0.2] } as Record<string, number[]>)[e.key];
            if (move) { e.preventDefault(); turn(move[0], move[1]); }
          }}
        />
        <p className="label pointer-events-none absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-paper">Drag or use arrow keys</p>
      </div>
      <div className="panel flex flex-col gap-5 p-6">
        <div>
          <p className="label">Total banana rotation</p>
          <p className="font-display text-6xl font-extrabold tabular-nums" data-testid="degrees">{degrees}°</p>
          <p className="text-sm">{degrees < 1080 ? `${1080 - degrees}° until the banana respects you.` : 'The banana respects you.'}</p>
        </div>
        <label className="block">
          <span className="label">Auto spin speed: {speed} rpm-ish</span>
          <input type="range" min={5} max={300} value={speed} onChange={(e) => { setSpeed(+e.target.value); setAuto(true); }} />
        </label>
        <label className="block">
          <span className="label">Ripeness: {RIPENESS[ripe]}</span>
          <input type="range" min={0} max={4} value={ripe} onChange={(e) => setRipe(+e.target.value)} aria-valuetext={RIPENESS[ripe]} />
        </label>
        <div className="flex flex-wrap gap-3">
          <button className="btn btn-volt" onClick={() => setAuto(!auto)}>
            {auto ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />} {auto ? 'Pause' : 'Auto spin'}
          </button>
          <button className="btn" onClick={() => { rot.current = { yaw: 0.2, pitch: 0.18, v: 0, total: 0 }; setAuto(false); setRipe(2); }}>
            <RotateCcw size={18} aria-hidden /> Reset
          </button>
        </div>
      </div>
    </div>
  );
}
