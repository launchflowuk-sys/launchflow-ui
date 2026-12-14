import { CSSProperties, ReactNode } from "react";

type Props = { children: ReactNode; color?: string; speed?: number; className?: string };

/** A light that runs round the border of whatever it wraps. Pure CSS. */
export function BorderBeam({ children, color = "#60a5fa", speed = 4, className = "" }: Props) {
  const style = { "--lf-beam": color, "--lf-speed": `${speed}s` } as CSSProperties;
  return (
    <div className={`lf-beam ${className}`} style={style}>
      {children}
    </div>
  );
}
