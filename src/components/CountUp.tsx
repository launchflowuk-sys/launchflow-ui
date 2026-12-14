import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, useInView } from "./lib";

type Props = { to: number; from?: number; duration?: number; decimals?: number; prefix?: string; suffix?: string; className?: string };

/** Counts to a number when scrolled into view, easing out at the end. */
export function CountUp({ to, from = 0, duration = 1600, decimals = 0, prefix = "", suffix = "", className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) return setValue(to);
    const start = performance.now();
    let id = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setValue(p === 1 ? to : from + (to - from) * (1 - 2 ** (-10 * p)));
      if (p < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [inView, to, from, duration]);

  const digits = { minimumFractionDigits: decimals, maximumFractionDigits: decimals };
  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {prefix}
      {value.toLocaleString("en-GB", digits)}
      {suffix}
    </span>
  );
}
