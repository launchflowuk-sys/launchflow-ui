import { useEffect, useRef, useState } from "react";
import { hasFinePointer, prefersReducedMotion } from "./lib";

type Props = { hideNative?: boolean; targets?: string };

/**
 * A dot that tracks the pointer and a ring that trails it. The ring grows over links,
 * buttons and anything with `data-cursor`; `data-cursor="View"` shows that word inside it.
 * Renders nothing on touch devices.
 */
export function Cursor({ hideNative = true, targets = "a, button, [data-cursor]" }: Props) {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => setEnabled(hasFinePointer()), []);

  useEffect(() => {
    const d = dot.current;
    const r = ring.current;
    if (!enabled || !d || !r) return;
    const root = document.documentElement;
    const ease = prefersReducedMotion() ? 1 : 0.18;
    let x = 0, y = 0, rx = 0, ry = 0, id = 0, seen = false;

    const frame = () => {
      rx += (x - rx) * ease;
      ry += (y - ry) * ease;
      r.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      id = Math.abs(x - rx) + Math.abs(y - ry) > 0.1 ? requestAnimationFrame(frame) : 0;
    };
    const show = (visible: boolean) => {
      d.dataset.visible = r.dataset.visible = String(visible);
    };
    const hit = (el: Element | null) => {
      const target = el?.closest(targets) ?? null;
      r.dataset.active = String(!!target);
      r.firstElementChild!.textContent = target?.getAttribute("data-cursor") ?? "";
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!seen) {
        seen = true;
        rx = x;
        ry = y;
      }
      show(true);
      d.style.transform = `translate3d(${x}px,${y}px,0)`;
      hit(e.target instanceof Element ? e.target : null);
      if (!id) id = requestAnimationFrame(frame);
    };
    // The page can move under a still pointer, so re-check what it is over on scroll.
    const scroll = () => {
      if (seen) hit(document.elementFromPoint(x, y));
    };
    const press = (e: PointerEvent) => {
      r.dataset.down = String(e.type === "pointerdown");
    };
    const leave = () => show(false);

    if (hideNative) root.classList.add("lf-cursor-none");
    addEventListener("pointermove", move);
    addEventListener("pointerdown", press);
    addEventListener("pointerup", press);
    root.addEventListener("pointerleave", leave);
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      root.classList.remove("lf-cursor-none");
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", press);
      removeEventListener("pointerup", press);
      root.removeEventListener("pointerleave", leave);
      removeEventListener("scroll", scroll);
    };
  }, [enabled, hideNative, targets]);

  if (!enabled) return null;
  return (
    <>
      <div ref={dot} className="lf-cursor lf-cursor-dot" aria-hidden="true" />
      <div ref={ring} className="lf-cursor lf-cursor-ring" aria-hidden="true">
        <i />
      </div>
    </>
  );
}
