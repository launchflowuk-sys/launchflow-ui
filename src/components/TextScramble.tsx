import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, useInView } from "./lib";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>";
const FRAME_MS = 40;

type Props = { text: string; duration?: number; trigger?: "view" | "hover"; className?: string };

/** Text decodes from random glyphs, left to right. Runs on view, and again on hover. */
export function TextScramble({ text, duration = 1200, trigger = "view", className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const [out, setOut] = useState(text);
  const [runs, setRuns] = useState(0);

  useEffect(() => {
    const active = runs > 0 || (trigger === "view" && inView);
    if (!active || prefersReducedMotion()) return setOut(text);
    const start = performance.now();
    let id = 0;
    let last = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      if (now - last >= FRAME_MS || p === 1) {
        last = now;
        const solved = Math.floor(p * text.length);
        const rest = [...text.slice(solved)].map((c) => (c === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0]));
        setOut(text.slice(0, solved) + rest.join(""));
      }
      if (p < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [text, duration, trigger, inView, runs]);

  return (
    <span ref={ref} className={`lf-scramble ${className}`} onPointerEnter={() => setRuns((n) => n + 1)}>
      <span className="lf-sr">{text}</span>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
