import { RefObject, useEffect, useState } from "react";

export const prefersReducedMotion = () =>
  typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export const hasFinePointer = () =>
  typeof matchMedia !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches;

export function useInView(ref: RefObject<Element | null>, once = true, rootMargin = "0px 0px -12% 0px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) io.disconnect();
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, once, rootMargin]);
  return inView;
}

type ElementPointerEvent = import("react").PointerEvent<HTMLElement>;

/** Writes the pointer position into --lf-mx / --lf-my and, with `tilt`, leans the element towards it. */
export function trackPointer(e: ElementPointerEvent, tilt = 0) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width;
  const py = (e.clientY - r.top) / r.height;
  el.style.setProperty("--lf-mx", `${px * 100}%`);
  el.style.setProperty("--lf-my", `${py * 100}%`);
  if (tilt && e.pointerType === "mouse" && !prefersReducedMotion()) {
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * tilt}deg) rotateY(${(px - 0.5) * tilt}deg)`;
  }
}

export const resetTilt = (e: ElementPointerEvent) => {
  e.currentTarget.style.transform = "";
};

/** Click ripple for any element: `<button onPointerDown={ripple}>`. */
export function ripple(e: ElementPointerEvent) {
  if (prefersReducedMotion()) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const size = Math.max(r.width, r.height) * 2;
  const wave = document.createElement("span");
  wave.className = "lf-ripple";
  wave.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
  wave.addEventListener("animationend", () => wave.remove());
  el.classList.add("lf-ripple-host");
  el.append(wave);
}
