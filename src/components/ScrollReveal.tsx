import { CSSProperties, ReactNode, useRef } from "react";
import { useInView } from "./lib";

type Props = {
  children: ReactNode;
  from?: "up" | "down" | "left" | "right";
  delay?: number;
  distance?: number;
  once?: boolean;
  className?: string;
};

/** Fades and slides its children in when they scroll into view. */
export function ScrollReveal({ children, from = "up", delay = 0, distance = 28, once = true, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, once);
  const [x, y] = { up: [0, distance], down: [0, -distance], left: [distance, 0], right: [-distance, 0] }[from];
  const style = { "--lf-x": `${x}px`, "--lf-y": `${y}px`, "--lf-d": `${delay}s` } as CSSProperties;
  return (
    <div ref={ref} className={`lf-sreveal ${className}`} data-in={inView} style={style}>
      {children}
    </div>
  );
}
