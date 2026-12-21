"use client";

import { useRef, useState } from "react";
import { fileUnder, START, type Entry } from "./index-data";
import styles from "./page.module.css";

// Fixed letter ranges, so opening an entry never reshuffles the columns.
const COLUMNS = ["abc", "defghijkl", "mnopqr", "stuvwxyz"];

const columnOf = (term: string) => {
  const at = COLUMNS.findIndex((letters) => letters.includes(term[0].toLowerCase()));
  return at === -1 ? COLUMNS.length - 1 : at;
};

const listed = (terms: string[]) =>
  terms.map((term, i) => ({ term, before: i === 0 ? "" : i === terms.length - 1 ? " and " : ", " }));

export function TheIndex() {
  const [entries, setEntries] = useState(START);
  const [draft, setDraft] = useState("Walked with Dad. He wants lemon cake, not chocolate.");
  const [open, setOpen] = useState<Set<string>>(() => new Set(["walking"]));
  const [filed, setFiled] = useState<string[]>([]);
  const [target, setTarget] = useState<string | null>(null);
  const refs = useRef(new Map<string, HTMLElement>());

  function add(event: React.FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const terms = fileUnder(text, entries);
    if (!terms.length) return;

    const next: Entry[] = entries.map((e) => ({ ...e, notes: e.notes.map((note) => ({ ...note, fresh: false })) }));
    for (const term of terms) {
      let entry = next.find((e) => e.term === term);
      if (!entry) next.push((entry = { term, notes: [], see: [] }));
      if (!entry.notes.some((note) => note.text === text)) {
        entry.notes = [{ text, date: "Today", fresh: true }, ...entry.notes];
      }
      entry.see = [...new Set([...entry.see, ...terms.filter((t) => t !== term)])];
    }
    next.sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));

    setEntries(next);
    setFiled(terms);
    setOpen(new Set(terms));
    setTarget(null);
    setDraft("");
  }

  function jump(term: string) {
    setOpen((o) => new Set(o).add(term));
    setTarget(term);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    refs.current.get(term)?.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
  }

  function toggle(term: string) {
    setOpen((o) => {
      const next = new Set(o);
      if (!next.delete(term)) next.add(term);
      return next;
    });
  }

  return (
    <>
      <form className={styles.composer} onSubmit={add}>
        <label htmlFor="draft">Write a note and watch where it goes</label>
        <div className={styles.field}>
          <textarea
            id="draft"
            rows={2}
            maxLength={120}
            value={draft}
            placeholder="Try another: planted tomatoes before the rain"
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                e.currentTarget.form?.requestSubmit();
              }
            }}
          />
          <button type="submit" disabled={!draft.trim()}>Add note</button>
        </div>
        <p className={styles.status} aria-live="polite">
          {filed.length > 0 && (
            <>
              Filed under{" "}
              {listed(filed).map(({ term, before }) => (
                <span key={term}>
                  {before}
                  <button type="button" onClick={() => jump(term)}>{term}</button>
                </span>
              ))}
              .
            </>
          )}
        </p>
      </form>

      <div className={styles.index}>
        {COLUMNS.map((letters, column) => {
          const mine = entries.filter((e) => columnOf(e.term) === column);
          const heads = [...new Set(mine.map((e) => e.term[0].toUpperCase()))];
          return (
            <div key={letters}>
              {heads.map((head) => (
                <section key={head} className={styles.letter}>
                  <h2>{head}</h2>
                  {mine
                    .filter((e) => e.term[0].toUpperCase() === head)
                    .map((entry) => (
                      <div
                        key={entry.term}
                        ref={(el) => {
                          if (el) refs.current.set(entry.term, el);
                          else refs.current.delete(entry.term);
                        }}
                        className={styles.entry}
                        data-filed={filed.includes(entry.term)}
                        data-target={target === entry.term}
                      >
                        <button
                          type="button"
                          className={styles.term}
                          aria-expanded={open.has(entry.term)}
                          onClick={() => toggle(entry.term)}
                        >
                          <span>{entry.term}</span>
                          <span className={styles.count} aria-label={`${entry.notes.length} notes`}>
                            {entry.notes.length}
                          </span>
                        </button>
                        {open.has(entry.term) && (
                          <ul>
                            {entry.notes.map((note) => (
                              <li key={note.text} data-fresh={note.fresh}>
                                {note.text} <time>{note.date}</time>
                              </li>
                            ))}
                          </ul>
                        )}
                        {entry.see.length > 0 && (
                          <p className={styles.see}>
                            see also{" "}
                            {entry.see.map((term, i) => (
                              <span key={term}>
                                {i > 0 && ", "}
                                <button type="button" onClick={() => jump(term)}>{term}</button>
                              </span>
                            ))}
                          </p>
                        )}
                      </div>
                    ))}
                </section>
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
}
