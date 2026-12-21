"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

// [text, kept]: phrases marked kept are the ones highlighted in Hindmind.
const NOTE: [string, boolean][] = [
  ["She thinks chapter two should open on the flood, not the census. Start with the neighbour carrying a piano upstairs, then explain why nobody left. Cut the statistics to one line. Ask her cousin Ravi for", false],
  ["the photos of Mill Street;", true],
  ["he kept them in a biscuit tin.", false],
  ["Send a draft by the ninth.", true],
  ["The thing to hold on to is what her grandmother called it:", false],
  ["the year the river came indoors.", true],
];

// The words that tend to survive: a name, an image, not much else.
const STICKY = new Set(["flood,", "piano", "Ravi", "river", "biscuit"]);

const WORDS = NOTE.map(([text, kept], phrase) => ({ words: text.split(" "), kept, phrase }));
const TOTAL = WORDS.reduce((n, p) => n + p.words.length, 0);

/** A stable pseudo-random strength in [0, 1) so the same words fade every time. */
function strength(word: string, index: number) {
  if (STICKY.has(word)) return 0.97;
  const x = Math.sin((index + 1) * 91.73) * 43758.5453;
  return x - Math.floor(x);
}

const AGES = [
  { label: "Just now", cut: 0 },
  { label: "Tomorrow", cut: 0.4 },
  { label: "Friday", cut: 0.68 },
  { label: "Next month", cut: 0.91 },
];

export function Forgetting() {
  const [age, setAge] = useState(0);
  const [kept, setKept] = useState(false);
  const timers = useRef<number[]>([]);

  const stopAutoplay = () => timers.current.forEach(window.clearTimeout);

  // Let the note age on its own once, up to the day the headline names.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timers.current = still
      ? [window.setTimeout(() => setAge(2), 0)]
      : [window.setTimeout(() => setAge(1), 1600), window.setTimeout(() => setAge(2), 3200)];
    return stopAutoplay;
  }, []);

  let index = 0;
  let remaining = 0;
  const phrases = WORDS.map(({ words, kept: marked, phrase }) => (
    <span key={phrase} className={marked && kept ? styles.marked : styles.phrase}>
      {words.map((word, i) => {
        const s = strength(word, index++);
        const cut = AGES[age].cut;
        const state = kept || s >= cut ? (kept || s >= cut + 0.12 || cut === 0 ? "clear" : "faint") : "gone";
        if (state !== "gone") remaining++;
        return (
          <span key={i}>
            <span className={styles.word} data-state={state} style={{ transitionDelay: `${(index % 7) * 60}ms` }}>
              {word}
            </span>{" "}
          </span>
        );
      })}
    </span>
  ));

  const share = Math.round((remaining / TOTAL) * 100);

  return (
    <div className={styles.lab}>
      <article className={styles.note}>
        <h2>Call with Priya, Tuesday</h2>
        <p>{phrases}</p>
      </article>

      <div className={styles.controls}>
        <fieldset className={styles.where}>
          <legend className="sr-only">Where the note is kept</legend>
          {[false, true].map((value) => (
            <label key={String(value)}>
              <input
                type="radio"
                name="where"
                className="sr-only"
                checked={kept === value}
                onChange={() => {
                  stopAutoplay();
                  setKept(value);
                }}
              />
              <span>{value ? "In Hindmind" : "In your head"}</span>
            </label>
          ))}
        </fieldset>

        <label className={styles.when}>
          <span>Read it again</span>
          <input
            type="range"
            min={0}
            max={AGES.length - 1}
            step={1}
            value={age}
            aria-valuetext={AGES[age].label}
            onChange={(e) => {
              stopAutoplay();
              setAge(Number(e.target.value));
            }}
          />
        </label>
        <div className={styles.ticks}>
          {AGES.map((a, i) => (
            <button
              key={a.label}
              type="button"
              aria-pressed={age === i}
              onClick={() => {
                stopAutoplay();
                setAge(i);
              }}
            >
              {a.label}
            </button>
          ))}
        </div>

        <p className={styles.tally} aria-live="polite">
          {kept
            ? "All of it, whenever you come back. The yellow parts are what it will bring up first."
            : age === 0
              ? "Every word is still with you."
              : `About ${share}% of the words are left.`}
        </p>
        <p className={styles.caveat}>An illustration of forgetting, not a measurement of yours.</p>
      </div>
    </div>
  );
}
