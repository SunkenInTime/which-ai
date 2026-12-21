"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { annotate, STARTERS } from "./notes";
import styles from "./page.module.css";

/** One ruled line, in px. Matches --r in the stylesheet. */
const LINE = 32;
const OPENING = "Dinner here on ";

export function Editor() {
  const [text, setText] = useState(OPENING);
  const [typing, setTyping] = useState(true);
  const [active, setActive] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const mirror = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const stop = useCallback(() => {
    window.clearTimeout(timer.current);
    setTyping(false);
  }, []);

  const typeOut = useCallback((full: string, from: number, delay: number) => {
    window.clearTimeout(timer.current);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let at = still ? full.length : from;

    const step = () => {
      setText(full.slice(0, at));
      setTyping(at < full.length);
      if (at >= full.length) return;
      const last = full[at - 1];
      at += 1;
      timer.current = window.setTimeout(step, /[.,?]/.test(last) ? 320 : 38);
    };
    timer.current = window.setTimeout(step, delay);
  }, []);

  useEffect(() => {
    typeOut(STARTERS[0].text, OPENING.length, 700);
    return () => window.clearTimeout(timer.current);
  }, [typeOut]);

  const pieces = annotate(text);
  const found = pieces.flatMap((p) => (p.note ? [p.note] : []));

  // Put each margin note level with the line that called it up, pushing later
  // ones down by whole ruled lines so there is always a blank one between them.
  useLayoutEffect(() => {
    const place = () => {
      const page = mirror.current;
      const margin = list.current;
      if (!page || !margin) return;
      let free = 0;
      for (const item of margin.querySelectorAll<HTMLElement>("[data-note]")) {
        const word = page.querySelector<HTMLElement>(`[data-word="${item.dataset.note}"]`);
        const level = word ? Math.round(word.offsetTop / LINE) * LINE : 0;
        const top = Math.max(level, free);
        item.style.top = `${top}px`;
        free = top + (Math.round(item.offsetHeight / LINE) + 1) * LINE;
      }
      margin.style.setProperty("--needed", `${free}px`);
    };
    place();
    const observer = new ResizeObserver(place);
    if (mirror.current) observer.observe(mirror.current);
    return () => observer.disconnect();
  }, [text]);

  return (
    <section className={`${styles.row} ${styles.editor}`} aria-label="Try the notebook">
      <div className={`${styles.page} ${styles.writing}`}>
        <div className={styles.paper}>
          <div className={styles.mirror} ref={mirror} aria-hidden="true">
            {pieces.map((piece, i) =>
              piece.note ? (
                <mark
                  key={piece.note.id}
                  data-word={piece.note.id}
                  data-active={active === piece.note.id || undefined}
                >
                  {piece.text}
                </mark>
              ) : (
                <span key={`t${i}`}>{piece.text}</span>
              ),
            )}
            {typing && <i className={styles.caret} />}
            {/* Keeps the last line's height when the text ends in a newline. */}
            {"\u200b"}
          </div>
          <textarea
            className={styles.field}
            aria-label="Write a note"
            value={text}
            spellCheck={false}
            onFocus={stop}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div className={styles.starters}>
          <span>Write over it, or start from</span>
          {STARTERS.map((starter) => (
            <button
              key={starter.label}
              type="button"
              onClick={() => typeOut(starter.text, 1, 0)}
            >
              {starter.label}
            </button>
          ))}
        </div>
      </div>

      <ul className={styles.notes} ref={list} aria-label="In the margin">
        {found.map((note) => (
          <li
            key={note.id}
            data-note={note.id}
            onPointerEnter={() => setActive(note.id)}
            onPointerLeave={() => setActive(null)}
          >
            {note.text} <time>{note.date}</time>
          </li>
        ))}
        {found.length === 0 && !typing && text.trim().length > 12 && (
          <li>Nothing on this yet. It&rsquo;s kept now, though.</li>
        )}
      </ul>
    </section>
  );
}
