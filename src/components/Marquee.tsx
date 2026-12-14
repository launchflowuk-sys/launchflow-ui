import { CSSProperties, ReactNode } from "react";

type Props = { children: ReactNode; speed?: number; reverse?: boolean; pauseOnHover?: boolean; className?: string };

/** An endless horizontal ticker with faded edges. `speed` is seconds per loop. Pure CSS. */
export function Marquee({ children, speed = 30, reverse = false, pauseOnHover = true, className = "" }: Props) {
  const style = { "--lf-speed": `${speed}s`, "--lf-dir": reverse ? "reverse" : "normal" } as CSSProperties;
  return (
    <div className={`lf-marquee ${className}`} data-pause={pauseOnHover} style={style}>
      <div className="lf-marquee-track">{children}</div>
      <div className="lf-marquee-track" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
