import { CSSProperties, ReactNode } from "react";

type Props = { children: ReactNode; colors?: string[]; speed?: number; className?: string };

/** Text filled with a gradient that flows sideways. Pure CSS. */
export function GradientText({ children, colors = ["#60a5fa", "#a78bfa", "#22d3ee"], speed = 6, className = "" }: Props) {
  const style = { "--lf-colors": [...colors, colors[0]].join(","), "--lf-speed": `${speed}s` } as CSSProperties;
  return (
    <span className={`lf-gradient ${className}`} style={style}>
      {children}
    </span>
  );
}
