"use client";

import { useState } from "react";
import styles from "./marginalia.module.css";

const FRAGMENTS = [
  {
    id: "open",
    label: "A spotlight is pointed; a garden is kept.",
    source: "14 March",
    prose: "We talk about attention as a spotlight, something to be aimed. It behaves far more like a garden, something to be kept.",
  },
  {
    id: "weeds",
    label: "Whatever you water grows, weeds included.",
    source: "2 April",
    prose: "Whatever you water grows, and water does not ask whether it has landed on a weed.",
  },
  {
    id: "phone",
    label: "The phone in the other room experiment.",
    source: "19 August",
    prose: "For a week I left the phone in the kitchen. The first two mornings itched. By Friday there were four pages before breakfast.",
  },
  {
    id: "walks",
    label: "Good sentences arrive on walks.",
    source: "7 November",
    prose: "The sentences I keep tend to arrive on foot, somewhere past the canal, when nothing is asking for them.",
  },
  {
    id: "close",
    label: "Tending is a verb you repeat.",
    source: "30 November",
    prose: "None of this is finished once. Tending is the kind of verb you have to do again tomorrow.",
  },
];

export default function DraftComposer() {
  const [chosen, setChosen] = useState<string[]>(["open", "weeds", "walks"]);
  const picked = FRAGMENTS.filter((f) => chosen.includes(f.id));
  const words = picked.reduce((sum, f) => sum + f.prose.split(/\s+/).length, 0);

  const toggle = (id: string) =>
    setChosen((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  return (
    <div className={styles.composer}>
      <fieldset className={styles.fragments}>
        <legend>Your margin notes</legend>
        {FRAGMENTS.map((f) => (
          <label key={f.id}>
            <input type="checkbox" checked={chosen.includes(f.id)} onChange={() => toggle(f.id)} />
            <span>
              {f.label}
              <small>{f.source}</small>
            </span>
          </label>
        ))}
      </fieldset>

      <div className={styles.draft}>
        <div className={styles.draftHead}>
          <span>Draft · On keeping attention</span>
          <span>{words} words</span>
        </div>
        {picked.length === 0 ? (
          <p className={styles.empty}>Pick a note on the left and the page begins.</p>
        ) : (
          picked.map((f, i) => (
            <p key={f.id}>
              {f.prose}
              <sup>{i + 1}</sup>
            </p>
          ))
        )}
        {picked.length > 0 && (
          <ol className={styles.footnotes}>
            {picked.map((f) => (
              <li key={f.id}>From your note of {f.source}.</li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
