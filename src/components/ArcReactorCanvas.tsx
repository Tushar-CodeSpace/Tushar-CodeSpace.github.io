import React, { useEffect, useRef } from 'react';
import { DomainFocus } from '../types';

interface ArcReactorCanvasProps {
  focus: DomainFocus;
  overdrive: boolean;
  onPulse?: () => void;
}

export const ArcReactorCanvas: React.FC<ArcReactorCanvasProps> = ({ focus, overdrive, onPulse }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const shockwaveRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let angle = 0;

    const palette =
      overdrive || focus === 'ROBOTICS'
        ? { main: '#f59e0b', mainRgb: '245, 158, 11', sub: '#00e5ff', subRgb: '0, 229, 255' }
        : focus === 'AUTOMATION'
          ? { main: '#10b981', mainRgb: '16, 185, 129', sub: '#00e5ff', subRgb: '0, 229, 255' }
          : { main: '#00e5ff', mainRgb: '0, 229, 255', sub: '#f59e0b', subRgb: '245, 158, 11' };

    const spherePoints: Array<[number, number, number]> = [];
    for (let lat = -3; lat <= 3; lat++) {
      const phi = (lat / 4) * (Math.PI / 2);
      const ringCount = Math.max(4, Math.round(14 * Math.cos(phi)));
      for (let i = 0; i < ringCount; i++) {
        const theta = (i / ringCount) * Math.PI * 2;
        spherePoints.push([
          Math.cos(phi) * Math.cos(theta),
          Math.sin(phi),
          Math.cos(phi) * Math.sin(theta),
        ]);
      }
    }

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const size = Math.min(canvas.parentElement?.clientWidth || 380, 380);
      if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
        canvas.style.width = `${size}px`;
        canvas.style.height = `${size}px`;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      const speed = overdrive ? 0.032 : 0.011;
      angle += speed;

      const cx = size / 2 + pointerRef.current.x * 8;
      const cy = size / 2 + pointerRef.current.y * 8;
      const rOuter = size * 0.43;

      // Ambient reactor radial halo
      const grad = ctx.createRadialGradient(cx, cy, rOuter * 0.08, cx, cy, rOuter * 1.08);
      grad.addColorStop(0, `rgba(${palette.mainRgb}, ${overdrive ? 0.36 : 0.2})`);
      grad.addColorStop(0.55, `rgba(${palette.mainRgb}, 0.06)`);
      grad.addColorStop(1, 'rgba(2, 6, 13, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, rOuter * 1.08, 0, Math.PI * 2);
      ctx.fill();

      // Shockwave ring on click/overdrive
      if (shockwaveRef.current > 0.01) {
        const swRadius = rOuter * (1.05 - shockwaveRef.current * 0.7);
        ctx.strokeStyle = `rgba(${palette.subRgb}, ${shockwaveRef.current * 0.85})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, swRadius, 0, Math.PI * 2);
        ctx.stroke();
        shockwaveRef.current *= 0.92;
      }

      // Outer calibrated degree ticks (72 ticks)
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2 + angle * 0.25;
        const major = i % 6 === 0;
        const r1 = rOuter * (major ? 0.9 : 0.94);
        const r2 = rOuter;
        ctx.strokeStyle = major
          ? `rgba(${palette.mainRgb}, 0.75)`
          : `rgba(${palette.mainRgb}, 0.22)`;
        ctx.lineWidth = major ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
        ctx.stroke();
      }

      // Segmented Mark-VII Reactor Coils (10 glowing wedges)
      const segCount = 10;
      const segRadius = rOuter * 0.75;
      for (let i = 0; i < segCount; i++) {
        const aStart = (i / segCount) * Math.PI * 2 - angle * 0.65;
        const aEnd = aStart + (Math.PI * 2) / segCount - 0.14;
        ctx.strokeStyle = `rgba(${palette.mainRgb}, ${overdrive ? 0.95 : 0.78})`;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, segRadius, aStart, aEnd);
        ctx.stroke();
      }

      // Counter-rotating dual telemetry dashed rings
      ctx.save();
      ctx.setLineDash([12, 8, 3, 8]);
      ctx.strokeStyle = `rgba(${palette.subRgb}, 0.55)`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, rOuter * 0.58, angle * 1.1, angle * 1.1 + Math.PI * 1.82);
      ctx.stroke();
      ctx.restore();

      // 3D Projected Robotics Gyro Lattice inside core
      const tiltX = 0.45 + pointerRef.current.y * 0.25;
      const rotY = angle * 1.4 + pointerRef.current.x * 0.4;
      const sphereR = rOuter * 0.39;

      spherePoints.forEach(([px, py, pz]) => {
        const x1 = px * Math.cos(rotY) - pz * Math.sin(rotY);
        const z1 = px * Math.sin(rotY) + pz * Math.cos(rotY);
        const y2 = py * Math.cos(tiltX) - z1 * Math.sin(tiltX);
        const z2 = py * Math.sin(tiltX) + z1 * Math.cos(tiltX);

        const persp = 2.4 / (2.4 - z2);
        const sx = cx + x1 * sphereR * persp;
        const sy = cy + y2 * sphereR * persp;
        const alpha = Math.max(0.15, (z2 + 1) * 0.48);

        ctx.fillStyle = z2 > 0.2 ? `rgba(${palette.subRgb}, ${alpha})` : `rgba(${palette.mainRgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, z2 > 0 ? 2.1 : 1.3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Inner Arc Core Ring + Stark Triangle Crest
      ctx.strokeStyle = `rgba(${palette.mainRgb}, 0.95)`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, rOuter * 0.22, 0, Math.PI * 2);
      ctx.stroke();

      const triR = rOuter * 0.14;
      ctx.strokeStyle = `rgba(${palette.subRgb}, 0.9)`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = Math.PI / 2 + (i * Math.PI * 2) / 3;
        const tx = cx + Math.cos(a) * triR;
        const ty = cy + Math.sin(a) * triR;
        if (i === 0) ctx.moveTo(tx, ty);
        else ctx.lineTo(tx, ty);
      }
      ctx.closePath();
      ctx.stroke();

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [focus, overdrive]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current = { x: nx, y: ny };
  };

  const handleClick = () => {
    shockwaveRef.current = 1;
    if (onPulse) onPulse();
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      title="Click to pulse Arc Core diagnostics"
      className="relative flex items-center justify-center cursor-pointer select-none focus:outline-none group"
    >
      <canvas ref={canvasRef} className="block max-w-full" />

      {/* Corner HUD Telemetry Callouts */}
      <div className="pointer-events-none absolute top-3 left-3 font-mono text-[10px] tracking-wider text-cyan-300/90 bg-stark-panel/80 border border-cyan-500/25 px-2.5 py-1 rounded">
        CORE // {overdrive ? 'OVERDRIVE' : '99.98%'}
      </div>
      <div className="pointer-events-none absolute top-3 right-3 font-mono text-[10px] tracking-wider text-amber-300/90 bg-stark-panel/80 border border-amber-500/25 px-2.5 py-1 rounded">
        PLC // &lt;15ms
      </div>
      <div className="pointer-events-none absolute bottom-3 left-3 font-mono text-[10px] tracking-wider text-emerald-300/90 bg-stark-panel/80 border border-emerald-500/25 px-2.5 py-1 rounded">
        KERNEL // GO + LINUX
      </div>
      <div className="pointer-events-none absolute bottom-3 right-3 font-mono text-[10px] tracking-wider text-slate-300/80 bg-stark-panel/80 border border-slate-700 px-2.5 py-1 rounded group-hover:border-cyan-400/50 transition-colors">
        [CLICK TO PULSE]
      </div>
    </div>
  );
};
