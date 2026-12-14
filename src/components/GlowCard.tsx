import { ReactNode } from "react";
import { resetTilt, trackPointer } from "./lib";

type Props = { children: ReactNode; tilt?: number; className?: string };

/** A card with a soft light that follows the pointer and a slight 3D tilt. Set tilt to 0 for none. */
export function GlowCard({ children, tilt = 6, className = "" }: Props) {
  return (
    <div className={`lf-glow ${className}`} onPointerMove={(e) => trackPointer(e, tilt)} onPointerLeave={resetTilt}>
      {children}
    </div>
  );
}
