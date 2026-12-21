"use client";

import { Fragment, useState } from "react";
import styles from "./recall.module.css";

const ASKS = [
  {
    q: "What did I learn about running retros?",
    a: "Mostly that the question matters more than the format. Asking what surprised people got further than asking what went wrong [1]. You also noted that the quietest person spoke only when notes were written first [2].",
    sources: [
      { title: "Retro, platform team", date: "3 March" },
      { title: "Book notes: facilitation", date: "17 June" },
    ],
  },
  {
    q: "Why did we drop the weekly newsletter?",
    a: "You decided it in September: open rates held, but writing it took a full day [1]. The plan was to revisit if someone else wanted to own it [2].",
    sources: [
      { title: "Decision log", date: "9 September" },
      { title: "1:1 with Sam", date: "11 September" },
    ],
  },
  {
    q: "That restaurant in Lisbon someone mentioned?",
    a: "Priya’s tip: the small grill place near the tram stop, order the sardines, no bookings [1]. You added that it closes on Mondays [2].",
    sources: [
      { title: "Dinner at Priya’s", date: "22 April" },
      { title: "Trip: Lisbon", date: "2 May" },
    ],
  },
];

export default function AskPast() {
  const [pick, setPick] = useState(0);
  const ask = ASKS[pick];

  return (
    <div className={styles.ask}>
      <ul>
        {ASKS.map((item, i) => (
          <li key={item.q}>
            <button type="button" aria-pressed={i === pick} onClick={() => setPick(i)}>
              {item.q}
              <span aria-hidden="true">→</span>
            </button>
          </li>
        ))}
      </ul>
      <div key={pick} className={styles.answer} aria-live="polite">
        <p>
          {ask.a.split(/(\[\d\])/).map((part, i) =>
            /^\[\d\]$/.test(part) ? <sup key={i}>{part[1]}</sup> : <Fragment key={i}>{part}</Fragment>,
          )}
        </p>
        <ol>
          {ask.sources.map((s, i) => (
            <li key={s.title}>
              <b>{i + 1}</b>
              <span>{s.title}</span>
              <time>{s.date}</time>
            </li>
          ))}
        </ol>
        <small>Sample answer from a demo notebook.</small>
      </div>
    </div>
  );
}
