"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { STAGE_EVENT, type StageProgress } from "./notes";
import styles from "./page.module.css";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Faint unlabelled stars. Fixed seed so server and client agree. */
const STARS = (() => {
  let seed = 41;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 90 }, () => ({
    x: +(next() * 100).toFixed(2),
    y: +(next() * 100).toFixed(2),
    r: +(0.5 + next() * 0.7).toFixed(2),
    o: +(0.15 + next() * 0.4).toFixed(2),
  }));
})();

function toClock(minutes: number) {
  const m = Math.floor(minutes) % (24 * 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
}

/**
 * Owns the sky and the clock. Scroll position is read once per frame and turned
 * into CSS variables: --night (dusk to dark) and --dawn (dark to sunrise). From
 * there the page's own background takes over.
 */
export function Night({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const stage = el?.querySelector<HTMLElement>("[data-scene=stage]");
    const clock = el?.querySelector<HTMLElement>("[data-clock]");
    if (!el || !stage || !clock) return;

    let frame = 0;

    const draw = () => {
      frame = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const stageTop = stage.offsetTop;
      const stageEnd = Math.max(stageTop + 1, stageTop + stage.offsetHeight - vh);
      const light = stageEnd + vh * 0.85;

      const dawn = clamp((y - stageEnd) / (light - stageEnd));
      el.style.setProperty("--night", clamp(y / (vh * 0.75)).toFixed(3));
      el.style.setProperty("--dawn", dawn.toFixed(3));
      el.dataset.light = String(dawn > 0.6);

      const marks: [number, number][] = [
        [0, 22 * 60 + 10],
        [stageTop, 23 * 60],
        [stageEnd, 29 * 60],
        [stageEnd + vh * 1.5, 30 * 60 + 55],
      ];
      let time = marks[marks.length - 1][1];
      for (let i = 1; i < marks.length; i++) {
        const [y0, t0] = marks[i - 1];
        const [y1, t1] = marks[i];
        if (y <= y1) {
          time = t0 + (t1 - t0) * clamp((y - y0) / (y1 - y0));
          break;
        }
      }
      clock.textContent = toClock(time);

      const progress = clamp((y - stageTop) / (stageEnd - stageTop));
      const arriving = clamp((y - (stageTop - vh * 0.7)) / (vh * 0.7));
      stage.dispatchEvent(
        new CustomEvent<StageProgress>(STAGE_EVENT, { detail: { progress, arriving } }),
      );
    };

    const request = () => {
      frame ||= requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <div className={className} ref={root} data-light="false">
      <div className={styles.sky} aria-hidden="true">
        <div className={styles.dark}>
          <svg width="100%" height="100%">
            {STARS.map((s, i) => (
              <circle key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} opacity={s.o} />
            ))}
          </svg>
        </div>
        <div className={styles.glow} />
        <div className={styles.dawn} />
      </div>
      <header className={styles.top}>
        <a href="#" className={styles.mark}>
          Mull
        </a>
      </header>
      {children}
    </div>
  );
}

export function Clock() {
  return (
    <div className={styles.clockTrack} aria-hidden="true">
      <span className={styles.clock} data-clock>
        22:10
      </span>
    </div>
  );
}
