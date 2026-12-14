import { useEffect, useRef } from "react";

/** A thin bar across the top of the page that fills as you scroll. */
export function ScrollProgress({ height = 3, color = "#0f172a" }: { height?: number; color?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);
  return <div ref={ref} className="lf-progress" style={{ height, background: color }} aria-hidden="true" />;
}
