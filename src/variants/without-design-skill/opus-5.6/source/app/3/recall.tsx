"use client";

import { useState } from "react";
import styles from "./page.module.css";

const FACTS = [
  { before: "Priya can’t have ", answer: "walnuts", after: ".", from: "14 March" },
  { before: "The man who fixed the boiler is called ", answer: "Marek", after: ".", from: "17 October" },
  { before: "The chair from the market is ", answer: "74", after: " cm wide.", from: "Sunday" },
  { before: "The good white at the harbour was an ", answer: "Encruzado", after: ".", from: "2 August" },
  { before: "Tom has had my copy of The Dispossessed for ", answer: "a year", after: ".", from: "21 December" },
];

/** Fill-in-the-blank sentences. Pressing a blank asks Mull for the answer. */
export function Recall() {
  const [shown, setShown] = useState<boolean[]>(() => FACTS.map(() => false));

  return (
    <ul className={styles.facts}>
      {FACTS.map((fact, i) => (
        <li key={fact.answer}>
          <p>
            {fact.before}
            <span className={styles.tail}>
              <button
                type="button"
                className={styles.blank}
                data-shown={shown[i]}
                aria-label={shown[i] ? fact.answer : "Blank. Show the answer"}
                onClick={() => setShown((all) => all.map((v, j) => (j === i ? !v : v)))}
              >
                <span aria-hidden="true">{fact.answer}</span>
              </button>
              {fact.after}
            </span>
          </p>
          <span className={styles.from} data-shown={shown[i]}>
            Your note, {fact.from}
          </span>
        </li>
      ))}
    </ul>
  );
}

const GRUDGE = "What Gareth said about my presentation, spring 2019";

export function LetGo() {
  const [gone, setGone] = useState(false);

  return (
    <div className={styles.letGo}>
      <p className={styles.grudge} data-gone={gone}>
        {GRUDGE.split(" ").map((word, i) => (
          <span key={i} style={{ transitionDelay: gone ? `${((i * 5) % 8) * 90}ms` : "0ms" }}>
            {word}{" "}
          </span>
        ))}
      </p>
      <div className={styles.letGoRow}>
        <button type="button" className={styles.quiet} onClick={() => setGone(!gone)}>
          {gone ? "Bring it back" : "Let it go"}
        </button>
        <p role="status">{gone && "Gone. Mull won’t bring it up again."}</p>
      </div>
    </div>
  );
}
