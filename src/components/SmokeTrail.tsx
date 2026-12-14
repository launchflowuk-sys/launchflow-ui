import { useEffect, useRef } from "react";
import { hasFinePointer, prefersReducedMotion } from "./lib";

type Props = { colors?: string[]; size?: number; mode?: "dark" | "light"; className?: string };
type Puff = { x: number; y: number; vx: number; vy: number; r: number; life: number; color: string };

const SCALE = 0.25; // draw at quarter resolution: cheaper, and the upscale softens it
const MAX_PUFFS = 260;

/**
 * Coloured smoke that trails the pointer across its parent. Drop it in as the first
 * child of a `position: relative` section. `mode="light"` for pale backgrounds.
 */
// ponytail: drifting particles, not a fluid simulation. Swap for a WebGL
// Navier-Stokes solver if you need swirls that push each other around.
export function SmokeTrail({ colors = ["#3b82f6", "#a78bfa", "#22d3ee", "#f472b6"], size = 110, mode = "dark", className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const palette = colors.join(",");

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx || prefersReducedMotion() || !hasFinePointer()) return;
    const list = palette.split(",");
    let puffs: Puff[] = [];
    let last: { x: number; y: number } | null = null;
    let id = 0;
    let turn = 0;

    const fit = () => {
      const r = host.getBoundingClientRect();
      canvas.width = Math.ceil(r.width * SCALE);
      canvas.height = Math.ceil(r.height * SCALE);
    };
    const frame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      puffs = puffs.filter((p) => p.life > 0);
      for (const p of puffs) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy = p.vy * 0.96 - 0.012;
        p.r *= 1.012;
        p.life -= 0.011;
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        glow.addColorStop(0, p.color);
        glow.addColorStop(1, "transparent");
        ctx.globalAlpha = Math.max(0, p.life) ** 2 * 0.55;
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      id = puffs.length ? requestAnimationFrame(frame) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = (e.clientX - r.left) * SCALE;
      const y = (e.clientY - r.top) * SCALE;
      const from = last ?? { x, y };
      const dx = x - from.x;
      const dy = y - from.y;
      const steps = Math.min(6, Math.max(1, Math.round(Math.hypot(dx, dy) / 4)));
      for (let i = 1; i <= steps; i++) {
        puffs.push({
          x: from.x + (dx * i) / steps,
          y: from.y + (dy * i) / steps,
          vx: dx * 0.05 + (Math.random() - 0.5) * 0.5,
          vy: dy * 0.05 + (Math.random() - 0.5) * 0.5,
          r: size * SCALE * (0.5 + Math.random() * 0.5),
          life: 1,
          color: list[Math.floor(turn) % list.length],
        });
      }
      turn += 0.06;
      last = { x, y };
      if (puffs.length > MAX_PUFFS) puffs.splice(0, puffs.length - MAX_PUFFS);
      if (!id) id = requestAnimationFrame(frame);
    };
    const leave = () => {
      last = null;
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(host);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(id);
      observer.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [palette, size]);

  return <canvas ref={ref} className={`lf-smoke ${className}`} data-mode={mode} aria-hidden="true" />;
}
