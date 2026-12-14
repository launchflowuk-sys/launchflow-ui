import { PointerEvent, ReactNode } from "react";
import { prefersReducedMotion } from "./lib";

type Props = { children: ReactNode; tilt?: number; className?: string };

/** A card with a soft light that follows the pointer and a slight 3D tilt. Set tilt to 0 for none. */
export function GlowCard({ children, tilt = 6, className = "" }: Props) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--lf-mx", `${px * 100}%`);
    el.style.setProperty("--lf-my", `${py * 100}%`);
    if (tilt && e.pointerType === "mouse" && !prefersReducedMotion()) {
      el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * tilt}deg) rotateY(${(px - 0.5) * tilt}deg)`;
    }
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "";
  };
  return (
    <div className={`lf-glow ${className}`} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}
