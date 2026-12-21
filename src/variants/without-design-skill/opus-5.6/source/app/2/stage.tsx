"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { GROUPS, LINKS, NOTES, STAGE_EVENT, type StageProgress } from "./notes";
import styles from "./page.module.css";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => n * n * (3 - 2 * n);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const CAPTIONS = [
  {
    title: "The light goes off.",
    text: "Sixteen things went into Mull today: a few thoughts, a photo, something you said into your phone on the stairs.",
    from: 0,
    to: 0.28,
  },
  {
    title: "It looks for what goes together.",
    text: "Each note is read against everything you’ve ever kept. The chair meets the gap by the window. The radio shifts meet the lighthouse.",
    from: 0.33,
    to: 0.64,
  },
  {
    title: "By five, everything has company.",
    text: "Nothing was filed, moved or renamed. Every note is where you left it, and now it knows its neighbours.",
    from: 0.69,
    to: 1.01,
  },
];

const at = (x: number, y: number) => ({ "--x": x, "--y": y }) as CSSProperties;

export function Stage() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = root.current;
    if (!stage) return;
    const notes = [...stage.querySelectorAll<HTMLElement>("[data-note]")];
    const lines = [...stage.querySelectorAll<SVGLineElement>("line")];
    const names = [...stage.querySelectorAll<HTMLElement>("[data-group]")];
    const captions = [...stage.querySelectorAll<HTMLElement>("[data-caption]")];
    const narrow = window.matchMedia("(max-width: 56rem)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let last: StageProgress = { progress: 0, arriving: 0 };

    const draw = () => {
      const progress = still.matches ? 1 : last.progress;
      const arriving = still.matches ? 1 : last.arriving;
      const small = narrow.matches;

      const points = NOTES.map((note, i) => {
        const wait = ((i * 7) % 16) / 16;
        const t = ease(clamp((progress - 0.26 - wait * 0.12) / 0.26));
        const from = small ? note.mFrom : note.from;
        const to = small ? note.mTo : note.to;
        const x = mix(from[0], to[0], t);
        const y = mix(from[1], to[1], t);
        const el = notes[i];
        el.style.setProperty("--x", x.toFixed(2));
        el.style.setProperty("--y", y.toFixed(2));
        // Labels dim in transit so crossing paths don't turn into a tangle.
        el.style.setProperty("--label", (1 - 0.85 * Math.sin(Math.PI * t)).toFixed(2));
        el.style.opacity = (0.3 + 0.7 * clamp((arriving - wait * 0.6) / 0.4)).toFixed(2);
        return [x, y];
      });

      lines.forEach((line, i) => {
        const link = LINKS[i];
        const t = ease(clamp((progress - 0.56 - (i % 3) * 0.035) / 0.1));
        const [ax, ay] = points[link.a];
        const [bx, by] = points[link.b];
        line.setAttribute("x1", ax.toFixed(2));
        line.setAttribute("y1", ay.toFixed(2));
        line.setAttribute("x2", mix(ax, bx, t).toFixed(2));
        line.setAttribute("y2", mix(ay, by, t).toFixed(2));
        line.style.opacity = t > 0 ? "1" : "0";
      });

      names.forEach((name, i) => {
        const place = small ? GROUPS[i].mAt : GROUPS[i].at;
        name.style.setProperty("--x", String(place[0]));
        name.style.setProperty("--y", String(place[1]));
        name.style.opacity = clamp((progress - 0.68 - i * 0.03) / 0.08).toFixed(2);
      });

      captions.forEach((caption, i) => {
        const { from, to } = CAPTIONS[i];
        const shown = still.matches || (progress >= from && progress < to);
        caption.dataset.shown = String(shown);
      });
    };

    const onProgress = (event: Event) => {
      last = (event as CustomEvent<StageProgress>).detail;
      draw();
    };

    draw();
    stage.addEventListener(STAGE_EVENT, onProgress);
    narrow.addEventListener("change", draw);
    still.addEventListener("change", draw);
    return () => {
      stage.removeEventListener(STAGE_EVENT, onProgress);
      narrow.removeEventListener("change", draw);
      still.removeEventListener("change", draw);
    };
  }, []);

  return (
    <section className={styles.stage} data-scene="stage" ref={root}>
      <div className={styles.pin}>
        <div className={styles.captions}>
          {CAPTIONS.map((caption, i) => (
            <div key={caption.title} data-caption data-shown={i === 0}>
              <h2>{caption.title}</h2>
              <p>{caption.text}</p>
            </div>
          ))}
        </div>
        <div className={styles.field} aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            {LINKS.map((link) => (
              <line
                key={`${link.a}-${link.b}`}
                className={link.bright ? styles.bright : undefined}
                style={{ opacity: 0 }}
              />
            ))}
          </svg>
          {GROUPS.map((group) => (
            <p
              key={group.name}
              className={styles.group}
              data-group
              style={{ ...at(group.at[0], group.at[1]), opacity: 0 }}
            >
              {group.name}
            </p>
          ))}
          {NOTES.map((note, i) => (
            <p
              key={note.text}
              className={`${styles.star} ${i === 8 || i === 9 ? styles.starBright : ""}`}
              data-note
              style={at(note.from[0], note.from[1])}
            >
              {note.text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
