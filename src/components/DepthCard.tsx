import { ReactNode } from "react";
import { resetTilt, trackPointer } from "./lib";

type Props = { children: ReactNode; tilt?: number; className?: string };

/**
 * Tilts in real 3D so its children separate into layers.
 * Give each child a depth with `style={{ "--lf-z": "60px" }}`.
 */
export function DepthCard({ children, tilt = 12, className = "" }: Props) {
  return (
    <div className={`lf-depth ${className}`} onPointerMove={(e) => trackPointer(e, tilt)} onPointerLeave={resetTilt}>
      {children}
    </div>
  );
}
