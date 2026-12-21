"use client";

import { useState } from "react";
import { ScrapView, type ScrapId } from "./scraps";
import styles from "./page.module.css";

const ASKED: { q: string; a: string; from: ScrapId[] }[] = [
  {
    q: "Will that chair fit by the window?",
    a: "Yes, with 6 cm to spare.",
    from: ["chair", "gap"],
  },
  {
    q: "What can I bake for Priya?",
    a: "Grandad’s olive oil cake. There isn’t a walnut in it.",
    from: ["priya", "recipe"],
  },
  {
    q: "What was that wine in Lisbon?",
    a: "An Encruzado, on 2 August. It was 19 euros.",
    from: ["receipt"],
  },
  {
    q: "What have I got for the story?",
    a: "A keeper, a foghorn and somewhere to put them.",
    from: ["keeper", "voice", "postcard"],
  },
];

export function Ask() {
  const [picked, setPicked] = useState(0);
  const { a, from } = ASKED[picked];

  return (
    <div className={styles.ask}>
      <div className={styles.questions} role="group" aria-label="Questions to try">
        {ASKED.map((item, i) => (
          <button
            key={item.q}
            type="button"
            aria-pressed={i === picked}
            onClick={() => setPicked(i)}
          >
            {item.q}
          </button>
        ))}
      </div>
      <div className={styles.answer} aria-live="polite">
        <p>{a}</p>
        <div className={styles.found} key={picked} data-count={from.length}>
          {from.map((id) => (
            <div key={id}>
              <ScrapView id={id} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
