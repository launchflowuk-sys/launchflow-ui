import { ReactNode, useEffect, useRef } from "react";
import { prefersReducedMotion } from "./lib";

type Props = { children: ReactNode; speed?: number; className?: string };

/** Moves its children slower (or, with a negative speed, faster) than the page scroll. */
export function Parallax({ children, speed = 0.2, className = "" }: Props) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const update = () => {
      if (!outer.current || !inner.current) return;
      const r = outer.current.getBoundingClientRect();
      const fromCentre = r.top + r.height / 2 - innerHeight / 2;
      inner.current.style.transform = `translate3d(0,${fromCentre * -speed}px,0)`;
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [speed]);
  return (
    <div ref={outer} className={className}>
      <div ref={inner} style={{ willChange: "transform" }}>
        {children}
      </div>
    </div>
  );
}
