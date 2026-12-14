import { PointerEvent, ReactNode, useRef } from "react";
import { prefersReducedMotion } from "./lib";

type Props = { children: ReactNode; strength?: number; className?: string };

/** The child is pulled towards the pointer and springs back when it leaves. */
export function Magnetic({ children, strength = 0.35, className = "" }: Props) {
  const inner = useRef<HTMLSpanElement>(null);

  const move = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion() || !inner.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * strength;
    const dy = (e.clientY - (r.top + r.height / 2)) * strength;
    inner.current.dataset.active = "true";
    inner.current.style.transform = `translate3d(${dx}px,${dy}px,0)`;
  };
  const leave = () => {
    if (!inner.current) return;
    inner.current.dataset.active = "false";
    inner.current.style.transform = "";
  };

  return (
    <span className={`lf-magnetic ${className}`} onPointerMove={move} onPointerLeave={leave}>
      <span ref={inner} className="lf-magnetic-in">
        {children}
      </span>
    </span>
  );
}
