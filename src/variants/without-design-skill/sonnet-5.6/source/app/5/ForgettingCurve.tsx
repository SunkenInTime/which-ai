"use client";

import { useState } from "react";
import styles from "./recall.module.css";

const DAYS = 90;
const REVIEWS = [1, 3, 8, 20, 48];
/** How slowly memory decays after each successive review, in days. */
const STRENGTH = [5, 11, 24, 56, 130, 320];

const unaided = (day: number) => 0.08 + 0.92 * Math.exp(-day / 9);

const resurfaced = (day: number) => {
  const done = REVIEWS.filter((r) => r <= day).length;
  const since = day - (done ? REVIEWS[done - 1] : 0);
  return Math.exp(-since / STRENGTH[done]);
};

const W = 900;
const H = 300;
// Square-root time axis gives the busy first week some room.
const px = (day: number) => Math.sqrt(day / DAYS) * W;
const py = (value: number) => H - value * (H - 12);

function path(fn: (day: number) => number) {
  const samples = Array.from({ length: 361 }, (_, i) => DAYS * (i / 360) ** 2);
  // Sample either side of each review so the jumps are vertical.
  const edges = REVIEWS.flatMap((r) => [r - 0.0001, r]);
  const days = [...samples, ...edges].sort((a, b) => a - b);
  return "M" + days.map((d) => `${px(d).toFixed(1)},${py(fn(d)).toFixed(1)}`).join(" L");
}

const UNAIDED_PATH = path(unaided);
const RESURFACED_PATH = path(resurfaced);

const SAMPLE =
  "The retro only worked once we asked what surprised people, not what went wrong.";

export default function ForgettingCurve() {
  const [day, setDay] = useState(14);
  const alone = unaided(day);
  const kept = resurfaced(day);
  const faded = 1 - alone;

  return (
    <div className={styles.lab}>
      <div className={styles.labHead}>
        <p>
          Day <strong>{day}</strong>
          <span> after you wrote it down</span>
        </p>
        <input
          type="range"
          min={0}
          max={DAYS}
          value={day}
          onChange={(e) => setDay(Number(e.target.value))}
          aria-label="Days since the note was written"
        />
      </div>

      <figure className={styles.chart}>
        <div className={styles.plot}>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Recall over 90 days, with and without resurfacing">
            {[0.25, 0.5, 0.75, 1].map((v) => (
              <line key={v} x1="0" x2={W} y1={py(v)} y2={py(v)} className={styles.gridLine} />
            ))}
            <path d={UNAIDED_PATH} className={styles.alonePath} />
            <path d={RESURFACED_PATH} className={styles.keptPath} />
            <line x1={px(day)} x2={px(day)} y1="0" y2={H} className={styles.cursor} />
          </svg>
          {/* Dots sit outside the SVG so the stretched viewBox cannot squash them. */}
          <span className={styles.dotKept} style={{ left: `${(px(day) / W) * 100}%`, top: `${(py(kept) / H) * 100}%` }} />
          <span className={styles.dotAlone} style={{ left: `${(px(day) / W) * 100}%`, top: `${(py(alone) / H) * 100}%` }} />
        </div>
        <div className={styles.axis} aria-hidden="true">
          {[1, 8, 20, 48, 90].map((d) => (
            <span key={d} style={{ left: `${(px(d) / W) * 100}%` }}>d{d}</span>
          ))}
        </div>
        <figcaption>Illustrative model of memory decay and spaced review. Not measured data.</figcaption>
      </figure>

      <div className={styles.compare}>
        <article>
          <header>
            <span><i className={styles.keyAlone} />Left in a folder</span>
            <b>{Math.round(alone * 100)}%</b>
          </header>
          <p style={{ filter: `blur(${(faded * faded * 4.5).toFixed(2)}px)`, opacity: 1 - faded * 0.55 }}>
            {SAMPLE}
          </p>
        </article>
        <article>
          <header>
            <span><i className={styles.keyKept} />Brought back on time</span>
            <b>{Math.round(kept * 100)}%</b>
          </header>
          <p style={{ opacity: 0.55 + kept * 0.45 }}>{SAMPLE}</p>
        </article>
      </div>
    </div>
  );
}
