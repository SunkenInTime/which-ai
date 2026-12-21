"use client";
import { useEffect, useSyncExternalStore, type RefObject } from "react";

const query = "(prefers-reduced-motion: reduce)";
const subscribe = (fn: () => void) => {
  const m = matchMedia(query);
  m.addEventListener("change", fn);
  return () => m.removeEventListener("change", fn);
};
export const useReducedMotion = () => useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false);

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => t * t * (3 - 2 * t);

/** Stable pseudo-random number in 0–1, so server and browser draw the same page. */
export const seeded = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 1e4) / 1e4;
};

/**
 * Calls `draw` every frame while the element is near the screen.
 * `progress` runs 0–1 as a tall track scrolls past its sticky stage.
 */
export function useStage(track: RefObject<HTMLElement | null>, draw: (progress: number, time: number) => void) {
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    let on = false;
    const frame = (time: number) => {
      const r = el.getBoundingClientRect();
      draw(clamp(-r.top / Math.max(1, r.height - innerHeight)), time);
      raf = on ? requestAnimationFrame(frame) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on && !raf) raf = requestAnimationFrame(frame);
    }, { rootMargin: "100px" });
    io.observe(el);
    return () => {
      on = false;
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [track, draw]);
}
