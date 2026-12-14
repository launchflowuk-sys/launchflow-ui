import { CSSProperties, ElementType, useEffect, useRef } from "react";
import { prefersReducedMotion } from "./lib";

type Props = { text: string; as?: ElementType; className?: string };

const START = 0.85; // viewport fraction where the first word starts to fill
const END = 0.35; // viewport fraction where the last word is full

/** Faint text that fills in word by word as you scroll through it. */
export function ScrollTextFill({ text, as: Tag = "p", className = "" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return void el.style.setProperty("--lf-p", "1");
    const update = () => {
      const r = el.getBoundingClientRect();
      const start = innerHeight * START;
      const p = (start - r.top) / (start - innerHeight * END + r.height);
      el.style.setProperty("--lf-p", String(Math.max(0, Math.min(1, p))));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  return (
    <Tag ref={ref} className={`lf-fill ${className}`} style={{ "--lf-n": words.length } as CSSProperties}>
      {words.map((word, i) => (
        <span key={i} style={{ "--lf-i": i } as CSSProperties}>
          {word}{" "}
        </span>
      ))}
    </Tag>
  );
}
