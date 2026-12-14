import { useEffect } from "react";
import { hasFinePointer, prefersReducedMotion } from "./lib";

const LINE_HEIGHT_PX = 16;

/**
 * Eases mouse-wheel scrolling on the page. Touch, keyboard, scrollbar and nested
 * scroll areas keep their native behaviour. Drop it in once, near the root.
 */
// ponytail: vertical page scroll only. Swap for Lenis if you need horizontal,
// scroll-snap or programmatic scrollTo easing.
export function SmoothScroll({ ease = 0.1 }: { ease?: number }) {
  useEffect(() => {
    if (prefersReducedMotion() || !hasFinePointer()) return;
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    let current = scrollY, target = scrollY, id = 0;

    const frame = () => {
      current += (target - current) * ease;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        id = 0;
      } else {
        id = requestAnimationFrame(frame);
      }
      scrollTo(0, current);
    };
    const insideScroller = (el: Element | null) => {
      for (; el && el !== root && el !== document.body; el = el.parentElement) {
        const overflow = getComputedStyle(el).overflowY;
        if ((overflow === "auto" || overflow === "scroll") && el.scrollHeight > el.clientHeight) return true;
      }
      return false;
    };
    const wheel = (e: WheelEvent) => {
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (e.ctrlKey || e.defaultPrevented || horizontal || insideScroller(e.target as Element)) return;
      e.preventDefault();
      if (!id) current = target = scrollY;
      const delta = e.deltaY * (e.deltaMode === 1 ? LINE_HEIGHT_PX : 1);
      target = Math.max(0, Math.min(target + delta, root.scrollHeight - innerHeight));
      if (!id) id = requestAnimationFrame(frame);
    };

    addEventListener("wheel", wheel, { passive: false });
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("wheel", wheel);
      root.style.scrollBehavior = previous;
    };
  }, [ease]);
  return null;
}
