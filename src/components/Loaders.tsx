import { CSSProperties } from "react";

const PARTS = { ring: 0, dots: 3, bars: 4, orbit: 2, pulse: 2 };

type SpinnerProps = { variant?: keyof typeof PARTS; size?: number; color?: string; label?: string; className?: string };

/** Five loading indicators in one: ring, dots, bars, orbit, pulse. Pure CSS, inherits text colour. */
export function Spinner({ variant = "ring", size = 28, color = "currentColor", label = "Loading", className = "" }: SpinnerProps) {
  const style = { "--lf-size": `${size}px`, color } as CSSProperties;
  return (
    <span role="status" aria-label={label} className={`lf-load lf-load-${variant} ${className}`} style={style}>
      {Array.from({ length: PARTS[variant] }, (_, i) => (
        <i key={i} style={{ "--lf-i": i } as CSSProperties} />
      ))}
    </span>
  );
}

type SkeletonProps = { width?: number | string; height?: number | string; radius?: number | string; className?: string };

/** A shimmering placeholder for content that is still loading. Colours: --lf-sk, --lf-sk-hi. */
export function Skeleton({ width = "100%", height = 16, radius = 8, className = "" }: SkeletonProps) {
  return <span className={`lf-skeleton ${className}`} style={{ width, height, borderRadius: radius }} aria-hidden="true" />;
}

/** A tick that draws itself inside a circle. */
export function SuccessCheck({ size = 64, color = "#22c55e" }: { size?: number; color?: string }) {
  return (
    <svg className="lf-check" viewBox="0 0 52 52" width={size} height={size} style={{ color }} role="img" aria-label="Success">
      <circle cx="26" cy="26" r="24" />
      <path d="M15 27l8 8 15-17" />
    </svg>
  );
}
