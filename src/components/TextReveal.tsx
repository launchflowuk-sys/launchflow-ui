import { CSSProperties, ElementType, useRef } from "react";
import { useInView } from "./lib";

type Props = {
  text: string;
  as?: ElementType;
  by?: "word" | "char";
  stagger?: number;
  delay?: number;
  once?: boolean;
  className?: string;
};

/** Words or letters rise out of a blur, one after another, when scrolled into view. */
export function TextReveal({ text, as: Tag = "p", by = "word", stagger = 0.05, delay = 0, once = true, className = "" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, once);
  let i = 0;
  const unit = (s: string) => {
    const n = i++;
    return (
      <span key={n} className="lf-unit" style={{ "--lf-d": `${delay + n * stagger}s` } as CSSProperties}>
        {s}
      </span>
    );
  };
  return (
    <Tag ref={ref} className={`lf-reveal ${className}`} data-in={inView}>
      <span className="lf-sr">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, w) => (
          <span key={w}>
            <span className="lf-word">{by === "char" ? [...word].map(unit) : unit(word)}</span>{" "}
          </span>
        ))}
      </span>
    </Tag>
  );
}
