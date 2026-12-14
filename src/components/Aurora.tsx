import { CSSProperties } from "react";

type Props = { colors?: string[]; className?: string };

/** Slow drifting colour clouds for a background. Put it inside a `position: relative` parent. Pure CSS. */
export function Aurora({ colors = ["#2563eb", "#7c3aed", "#06b6d4"], className = "" }: Props) {
  return (
    <div className={`lf-aurora ${className}`} aria-hidden="true">
      {colors.map((color, i) => (
        <i key={i} style={{ background: color, "--lf-i": i } as CSSProperties} />
      ))}
    </div>
  );
}
