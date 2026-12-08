"use client";

import { useEffect, useRef } from "react";

const PALETTE = [
  "#8052ff",
  "#9d6bff",
  "#a78bfa",
  "#ffb829",
  "#ffd166",
  "#15846e",
  "#2dd4bf",
  "#ff5ea8",
  "#5eead4",
  "#e6e1ff",
];

interface Particle {
  x: number;
  y: number;
  size: number;
  color: string;
  phase: number;
  amp: number;
  speed: number;
  rot: number;
  rotSpeed: number;
  alpha: number;
  twSpeed: number;
}

function blobRadius(theta: number, R: number): number {
  return (
    R *
    (0.6 +
      0.17 * Math.sin(2 * theta + 1.3) +
      0.12 * Math.sin(3 * theta + 0.5) +
      0.07 * Math.cos(5 * theta + 2.1))
  );
}

function gauss(): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

interface ConstellationProps {
  className?: string;
}

/**
 * Signature brand visual — an organic constellation of tiny outlined
 * triangular particles forming a neural cloud on the black void.
 */
export function Constellation({ className }: ConstellationProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseTarget = useRef({ x: 0, y: 0 });
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let particles: Particle[] = [];
    let w = 0;
    let h = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function build() {
      const R = Math.min(w, h) * 0.5;
      const cx = w / 2;
      const cy = h / 2;
      const target = Math.max(420, Math.min(1150, Math.round((w * h) / 300)));
      particles = [];

      // Organic clusters inside the blob silhouette
      const clusters: { x: number; y: number; s: number }[] = [];
      for (let i = 0; i < 8; i++) {
        const th = Math.random() * Math.PI * 2;
        const rr = blobRadius(th, R) * (0.25 + Math.random() * 0.42);
        clusters.push({
          x: cx + Math.cos(th) * rr,
          y: cy + Math.sin(th) * rr * 0.92,
          s: R * (0.1 + Math.random() * 0.1),
        });
      }

      for (let i = 0; i < target; i++) {
        let x: number;
        let y: number;
        const roll = Math.random();
        if (roll < 0.62) {
          // dense gaussian cluster
          const c = clusters[(Math.random() * clusters.length) | 0];
          x = c.x + gauss() * c.s;
          y = c.y + gauss() * c.s * 0.85;
        } else if (roll < 0.92) {
          // uniform within organic blob, denser toward center
          const th = Math.random() * Math.PI * 2;
          const rr = blobRadius(th, R) * Math.pow(Math.random(), 0.55);
          x = cx + Math.cos(th) * rr;
          y = cy + Math.sin(th) * rr * 0.92;
        } else {
          // ambient scatter across the whole canvas
          x = Math.random() * w;
          y = Math.random() * h;
        }

        const dist = Math.hypot(x - cx, y - cy) / R;
        const size =
          Math.random() < 0.88 ? 1.2 + Math.random() * 2.2 : 3 + Math.random() * 2.6;

        particles.push({
          x,
          y,
          size,
          color: PALETTE[(Math.random() * PALETTE.length) | 0],
          phase: Math.random() * Math.PI * 2,
          amp: 4 + Math.random() * 10,
          speed: 0.2 + Math.random() * 0.5,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.6,
          alpha: dist > 1.05 ? 0.1 + Math.random() * 0.12 : 0.28 + Math.random() * 0.55,
          twSpeed: 0.4 + Math.random() * 1.2,
        });
      }
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function drawFrame(t: number) {
      ctx.clearRect(0, 0, w, h);
      const ox = mouse.current.x * 16;
      const oy = mouse.current.y * 12;
      ctx.lineWidth = 1;
      for (const p of particles) {
        const x = p.x + Math.sin(t * p.speed + p.phase) * p.amp + ox;
        const y = p.y + Math.cos(t * p.speed * 0.85 + p.phase * 1.7) * p.amp * 0.8 + oy;
        const a = Math.max(0.04, p.alpha * (0.72 + 0.28 * Math.sin(t * p.twSpeed + p.phase * 2)));
        const rot = p.rot + t * p.rotSpeed;
        ctx.globalAlpha = a;
        ctx.strokeStyle = p.color;
        ctx.beginPath();
        for (let i = 0; i < 3; i++) {
          const ang = rot + (i * Math.PI * 2) / 3;
          const px = x + Math.cos(ang) * p.size;
          const py = y + Math.sin(ang) * p.size;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function loop(now: number) {
      const t = now / 1000;
      mouse.current.x += (mouseTarget.current.x - mouse.current.x) * 0.045;
      mouse.current.y += (mouseTarget.current.y - mouse.current.y) * 0.045;
      drawFrame(t);
      raf = requestAnimationFrame(loop);
    }

    function onPointer(e: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      mouseTarget.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseTarget.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    resize();

    if (reduced) {
      drawFrame(2);
    } else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
