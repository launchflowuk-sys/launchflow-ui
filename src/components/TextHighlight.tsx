import { CSSProperties, ReactNode, useRef } from "react";
import { useInView } from "./lib";

type Props = { children: ReactNode; color?: string; className?: string };

/** A marker stroke that draws itself under the text when it scrolls into view. */
export function TextHighlight({ children, color = "#fde047", className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  return (
    <span ref={ref} className={`lf-mark ${className}`} data-in={inView} style={{ "--lf-mark": color } as CSSProperties}>
      {children}
    </span>
  );
}
