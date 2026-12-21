"use client";

import { useState } from "react";
import styles from "./recall.module.css";

const DUE = [
  { age: "3 days ago", text: "Ask what surprised people, not what went wrong." },
  { age: "3 weeks ago", text: "A decision without its reason gets re-argued every quarter." },
  { age: "2 months ago", text: "Read the draft aloud. Cut wherever you run out of breath." },
  { age: "6 months ago", text: "Beans along the north fence, tomatoes where the sun stays late." },
  { age: "1 year ago", text: "You wanted to learn to draw hands. Still?" },
];

const CHOICES = ["Keep", "Connect", "Let go"] as const;

export default function DailyStack() {
  const [done, setDone] = useState<(typeof CHOICES)[number][]>([]);
  const current = DUE[done.length];

  return (
    <div className={styles.stack}>
      <div className={styles.progress} aria-label={`${done.length} of ${DUE.length} reviewed`}>
        {DUE.map((d, i) => (
          <i key={d.text} data-done={i < done.length} />
        ))}
      </div>

      {current ? (
        <>
          <div key={done.length} className={styles.due}>
            <time>You wrote this {current.age}</time>
            <p>{current.text}</p>
          </div>
          <div className={styles.choices}>
            {CHOICES.map((c) => (
              <button type="button" key={c} onClick={() => setDone([...done, c])}>
                {c}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className={styles.due}>
            <time>Done for today</time>
            <p>
              {CHOICES.map((c) => `${done.filter((d) => d === c).length} ${c.toLowerCase()}`).join(", ")}.
              See you tomorrow.
            </p>
          </div>
          <div className={styles.choices}>
            <button type="button" onClick={() => setDone([])}>Start over</button>
          </div>
        </>
      )}
    </div>
  );
}
