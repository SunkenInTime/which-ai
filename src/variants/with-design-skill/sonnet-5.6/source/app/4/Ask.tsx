"use client";

import { useRef, useState } from "react";
import styles from "./page.module.css";

const MEMORIES = [
  {
    chip: "that ramen place someone mentioned",
    keys: ["ramen", "noodle", "noodles", "restaurant", "jo"],
    answer: "Menya Kaze, on Orchard Street.",
    detail: "Jo told you to get the black garlic one, and to go early.",
    sources: [
      ["Voice note, 14 March", "“Jo says Menya Kaze, black garlic, go before seven.”"],
      ["Photo, 2 April", "The menu in the window, opening hours circled"],
    ],
  },
  {
    chip: "the quote about maps",
    keys: ["map", "maps", "territory", "quote"],
    answer: "“The map is not the territory.”",
    detail: "Alfred Korzybski. You saved it while you were planning the redesign.",
    sources: [
      ["Web clipping, 9 January", "An essay on general semantics, one paragraph highlighted"],
      ["Your note, 11 January", "“Dashboards lie a little. Remember the map line.”"],
    ],
  },
  {
    chip: "why we picked the blue supplier",
    keys: ["supplier", "vendor", "blue", "picked", "chose"],
    answer: "They could ship in nine days, not six weeks.",
    detail: "The price was about the same. Sam raised their returns policy as the one risk.",
    sources: [
      ["Meeting notes, 3 June", "“Going with Blue. Lead time decides it.”"],
      ["Email from Sam, 4 June", "“Just check what happens to damaged stock.”"],
    ],
  },
  {
    chip: "how wide is the spare room window",
    keys: ["window", "spare", "wide", "width", "blind", "blinds", "bedroom"],
    answer: "118 centimetres wide, 96 tall.",
    detail: "You measured it for blinds and never ordered them.",
    sources: [["Photo, 20 August", "Your tape measure against the frame"]],
  },
];

function match(question: string) {
  const words: string[] = question.toLowerCase().match(/[a-z]+/g) ?? [];
  let best: (typeof MEMORIES)[number] | null = null;
  let score = 0;
  for (const memory of MEMORIES) {
    const hits = memory.keys.filter((k) => words.includes(k)).length;
    if (hits > score) [best, score] = [memory, hits];
  }
  return best;
}

export function Ask() {
  const [text, setText] = useState("");
  const [asked, setAsked] = useState(MEMORIES[0].chip);
  const [turn, setTurn] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const found = match(asked);

  function ask(question: string) {
    setAsked(question);
    setTurn((t) => t + 1);
  }

  return (
    <div className={styles.ask}>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          if (text.trim()) ask(text.trim());
          else input.current?.focus();
        }}
      >
        <label htmlFor="question" className="sr-only">Ask your notes</label>
        <input
          id="question"
          ref={input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What was that thing about…"
          autoComplete="off"
          maxLength={80}
        />
        <button type="submit">Ask</button>
      </form>

      <div className={styles.chips} role="group" aria-label="Example questions">
        {MEMORIES.map((m) => (
          <button
            key={m.chip}
            type="button"
            aria-pressed={asked === m.chip}
            onClick={() => {
              setText(m.chip);
              ask(m.chip);
            }}
          >
            {m.chip}
          </button>
        ))}
      </div>

      <div className={styles.answer} aria-live="polite">
        <p className={styles.asked}>You asked: “{asked}”</p>
        {found ? (
          <div key={turn} className={styles.found}>
            <div>
              <p className={styles.big}>
                {found.answer.split(" ").map((word, i) => (
                  <span key={i}>
                    <span className={styles.recall} style={{ animationDelay: `${i * 90}ms` }}>{word}</span>{" "}
                  </span>
                ))}
              </p>
              <p className={styles.detail}>{found.detail}</p>
            </div>
            <div className={styles.sources}>
              <h2>From your notes</h2>
              <ul>
                {found.sources.map(([where, what]) => (
                  <li key={where}>
                    <strong>{where}</strong>
                    <span>{what}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div key={turn} className={styles.found}>
            <div>
              <p className={styles.big}>Nothing saved about that.</p>
              <p className={styles.detail}>
                This demo only holds four memories, so try one of the questions above. The app
                searches everything you’ve saved, and says so when it comes up empty.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
