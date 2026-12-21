"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CURVE, describe, fromAxis, kept, TICKS, toAxis } from "./memory";
import styles from "./page.module.css";

// Each word carries the order in which it slips: 0 goes first.
const PITCH: [word: string, order: number][] = [
  ["Mull", 32], ["is", 3], ["a", 0], ["second", 30], ["brain", 31], ["for", 5],
  ["the", 1], ["things", 21], ["you’d", 9], ["otherwise", 14], ["lose.", 28],
  ["Tell", 24], ["it", 2], ["once,", 26], ["in", 4], ["a", 6], ["few", 13],
  ["words", 22], ["or", 7], ["a", 8], ["photo.", 23], ["Months", 27],
  ["later,", 16], ["when", 10], ["that", 11], ["thing", 18], ["finally", 15],
  ["matters,", 29], ["it’s", 12], ["there", 17], ["beside", 19], ["your", 20],
  ["cursor.", 25],
];

const STEPS = 1000;

export function Chart() {
  const [step, setStep] = useState(0);
  const [second, setSecond] = useState(false);
  const cancel = useRef<() => void>(() => {});

  // Plays itself once: a month passes, then the second brain takes over.
  // Any touch of the controls hands it to the visitor.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wait = 1400;
    const run = 4200;
    const hold = 900;
    let frame = 0;
    let start = 0;

    const tick = (now: number) => {
      start ||= now;
      const t = now - start - wait;
      const p = Math.min(1, Math.max(0, t / run));
      setStep(Math.round((1 - (1 - p) ** 1.6) * STEPS));
      if (t < run + hold) frame = requestAnimationFrame(tick);
      else setSecond(true);
    };
    frame = requestAnimationFrame(tick);
    cancel.current = () => cancelAnimationFrame(frame);
    return () => cancelAnimationFrame(frame);
  }, []);

  const choose = useCallback((value: boolean) => {
    cancel.current();
    setSecond(value);
  }, []);

  const minutes = fromAxis(step / STEPS);
  const share = second ? 1 : kept(minutes);
  const lost = PITCH.length - Math.round(share * PITCH.length);
  const percent = Math.round(share * 100);

  return (
    <section className={styles.hero} data-second={second}>
      <div className={styles.plot} aria-hidden="true">
        <div className={styles.flood} />
        <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <path d={CURVE} />
        </svg>
      </div>

      <div className={styles.copy}>
        <h1>
          You&rsquo;ll forget most of this by tomorrow.{" "}
          <span className={styles.reply}>
            <span>Mull</span> <span>won&rsquo;t</span>.
          </span>
        </h1>
        <p className={styles.pitch}>
          {PITCH.map(([word, order], i) => (
            <span key={i}>
              <span className={styles.word} data-lost={order < lost}>
                {word}
              </span>{" "}
            </span>
          ))}
        </p>
        <div className={styles.controls}>
          <fieldset className={styles.brains}>
            <legend className="sr-only">Whose memory</legend>
            <label>
              <input
                type="radio"
                name="brain"
                checked={!second}
                onChange={() => choose(false)}
              />
              <span>First brain</span>
            </label>
            <label>
              <input
                type="radio"
                name="brain"
                checked={second}
                onChange={() => choose(true)}
              />
              <span>Second brain</span>
            </label>
          </fieldset>
          <a className={styles.button} href="#start">
            Get Mull
          </a>
        </div>
      </div>

      <p className={styles.readout}>
        <b>{percent}%</b> left {describe(minutes)}
      </p>

      <div className={styles.axis}>
        <input
          type="range"
          min={0}
          max={STEPS}
          value={step}
          aria-label="Time since you read this"
          aria-valuetext={`${percent}% left ${describe(minutes)}`}
          onPointerDown={() => cancel.current()}
          onKeyDown={() => cancel.current()}
          onChange={(e) => {
            cancel.current();
            setStep(Number(e.target.value));
          }}
        />
        <div className={styles.ticks} aria-hidden="true">
          {TICKS.map((tick) => (
            <span
              key={tick.label}
              data-minor={tick.minor}
              style={{ left: `${toAxis(tick.minutes) * 100}%` }}
            >
              {tick.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
