"use client";

import { useState } from "react";
import styles from "./marginalia.module.css";

const SIDENOTES = {
  garden: {
    title: "Attention is a garden",
    date: "14 March",
    text: "Whatever you water grows, weeds included. The point is not more water. It is choosing where it goes.",
    also: "Also linked from 3 notes",
  },
  simone: {
    title: "On waiting",
    date: "2 May",
    text: "Looking is not the same as grasping. Sometimes the work is to stay with a problem without reaching for the first answer.",
    also: "Also linked from 1 note",
  },
  phone: {
    title: "The phone in the other room",
    date: "19 August",
    text: "Tried it for a week. The first two mornings were itchy. By Friday I had written four pages before looking.",
    also: "Also linked from your daily notes",
  },
  walks: {
    title: "Walking drafts",
    date: "7 November",
    text: "The knot in chapter two came loose somewhere past the canal. Carry a pencil.",
    also: "Also linked from 5 notes",
  },
} as const;

type Key = keyof typeof SIDENOTES;

export default function LivingPage() {
  const [open, setOpen] = useState<Key>("garden");
  const note = SIDENOTES[open];

  const link = (key: Key, label: string) => (
    <button
      type="button"
      className={styles.wikilink}
      aria-pressed={open === key}
      onClick={() => setOpen(key)}
      onMouseEnter={() => setOpen(key)}
      onFocus={() => setOpen(key)}
    >
      {label}
    </button>
  );

  return (
    <div className={styles.living}>
      <article className={styles.sheet}>
        <header>
          <span>Notebook · Essays</span>
          <span>21 December</span>
        </header>
        <h3>On paying attention</h3>
        <p>
          I keep returning to the idea that {link("garden", "attention is a garden")} rather than a
          spotlight. A spotlight is something you point. A garden is something you keep, and it goes
          on growing whether or not you are looking.
        </p>
        <p>
          There is an older version of this in what I wrote about {link("simone", "waiting")}: that
          the best thinking often arrives when you stop grabbing for it. It is also why moving{" "}
          {link("phone", "the phone to another room")} did more than any app blocker.
        </p>
        <p>
          What I still cannot explain is why the good sentences come on {link("walks", "long walks")}{" "}
          and almost never at the desk.
        </p>
      </article>

      <div className={styles.margin}>
        <p className={styles.scrawl} aria-hidden="true">
          hover an underlined phrase ↓
        </p>
        <aside key={open} className={styles.sidenote} aria-live="polite">
          <time>{note.date}</time>
          <h4>{note.title}</h4>
          <p>{note.text}</p>
          <small>{note.also}</small>
        </aside>
      </div>
    </div>
  );
}
