import { CSSProperties, ReactNode } from "react";

type Props = { children: ReactNode; base?: string; shine?: string; speed?: number; className?: string };

/** A band of light sweeps across the text. Pure CSS. */
export function ShinyText({ children, base = "#0f172a", shine = "#cbd5e1", speed = 3, className = "" }: Props) {
  const style = { "--lf-base": base, "--lf-shine": shine, "--lf-speed": `${speed}s` } as CSSProperties;
  return (
    <span className={`lf-shiny ${className}`} style={style}>
      {children}
    </span>
  );
}
