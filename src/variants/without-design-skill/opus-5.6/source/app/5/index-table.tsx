"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ENTRIES, find, related, short, type Entry } from "./entries";
import styles from "./page.module.css";

/** Shown joined-up on arrival, before anyone has touched anything. */
const FIRST = "mull";

function matches(entry: Entry, query: string) {
  const text = [entry.head, ...entry.subs, entry.note].join(" ").toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

export function IndexTable({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState(FIRST);
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const columns = useRef<HTMLDivElement>(null);
  const lines = useRef<SVGSVGElement>(null);

  const search = query.trim();
  const shown = search ? ENTRIES.filter((entry) => matches(entry, search)) : ENTRIES;
  const wanted = hovered ?? picked;
  const active = shown.some((entry) => entry.id === wanted) ? wanted : shown[0]?.id;
  const entry = active ? find(active) : undefined;
  const joined = active ? related(active) : [];
  const joinedKey = joined.join();

  const letters = shown.reduce<Map<string, Entry[]>>((map, item) => {
    const letter = item.head[0].toUpperCase();
    map.set(letter, [...(map.get(letter) ?? []), item]);
    return map;
  }, new Map());

  // Draw a line from the active entry to everything it is joined to.
  useLayoutEffect(() => {
    const box = columns.current;
    const svg = lines.current;
    if (!box || !svg) return;

    const draw = () => {
      svg.replaceChildren();
      const from = active && box.querySelector<HTMLElement>(`[data-entry="${active}"] > button`);
      if (!from || window.matchMedia("(max-width: 60rem)").matches) return;
      const origin = box.getBoundingClientRect();
      const a = from.getBoundingClientRect();

      for (const id of joinedKey ? joinedKey.split(",") : []) {
        const to = box.querySelector<HTMLElement>(`[data-entry="${id}"] > button`);
        if (!to) continue;
        const b = to.getBoundingClientRect();
        const sameColumn = Math.abs(a.left - b.left) < 10;
        const right = b.left > a.left;
        const x1 = (right && !sameColumn ? a.right : a.left) - origin.left;
        const x2 = (right || sameColumn ? b.left : b.right) - origin.left;
        const y1 = a.top + 16 - origin.top;
        const y2 = b.top + 16 - origin.top;
        const bend = sameColumn ? -22 : (x2 - x1) / 2;
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute(
          "d",
          sameColumn
            ? `M${x1} ${y1}C${x1 + bend} ${y1} ${x2 + bend} ${y2} ${x2} ${y2}`
            : `M${x1} ${y1}C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`,
        );
        path.setAttribute("pathLength", "1");
        svg.append(path);
      }
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(box);
    return () => observer.disconnect();
  }, [active, joinedKey, search]);

  // Following a "see also" from the keyboard or on a phone may land off screen.
  const jump = useRef(false);
  useEffect(() => {
    if (!jump.current) return;
    jump.current = false;
    columns.current
      ?.querySelector(`[data-entry="${picked}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [picked]);

  function pick(id: string, follow = false) {
    jump.current = follow;
    if (follow) {
      setQuery("");
      setOpen(true);
      setHovered(null);
    }
    setPicked(id);
  }

  const card = entry && (
    <>
      <p className={styles.noteDate}>{entry.date}</p>
      <p className={styles.noteText}>{entry.note}</p>
      {joined.length > 0 && (
        <p className={styles.see}>
          <i>see also</i>{" "}
          {joined.map((id, i) => {
            const other = find(id);
            return (
              other && (
                <span key={id}>
                  <button type="button" onClick={() => pick(id, true)}>
                    {short(other)}
                  </button>
                  {i < joined.length - 1 && ", "}
                </span>
              )
            );
          })}
        </p>
      )}
    </>
  );

  return (
    <div className={styles.book}>
      <div className={styles.side}>
        {children}
        <div className={styles.desk}>
          <label className={styles.search}>
            <span>Look something up</span>
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setHovered(null);
              }}
              autoComplete="off"
              spellCheck={false}
            />
          </label>
          <div className={styles.note} aria-live="polite">
            {entry ? (
              <>
                <h2>{entry.head}</h2>
                {card}
              </>
            ) : (
              <p className={styles.noteText}>Nothing under that. Yet.</p>
            )}
          </div>
        </div>
      </div>

      <div
        className={styles.columns}
        ref={columns}
        data-pointing={hovered !== null}
        data-open={open || search !== "" || picked !== FIRST}
        onPointerLeave={() => setHovered(null)}
      >
        <svg className={styles.lines} ref={lines} aria-hidden="true" />
        {[...letters].map(([letter, items]) => (
          <section key={letter} className={styles.letter} aria-label={letter}>
            <h3 aria-hidden="true">{letter}</h3>
            <ul>
              {items.map((item) => (
                <li
                  key={item.id}
                  data-entry={item.id}
                  data-state={
                    item.id === active ? "active" : joined.includes(item.id) ? "joined" : undefined
                  }
                  data-feature={item.feature || undefined}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "mouse") return;
                    setHovered(item.id);
                  }}
                >
                  <button
                    type="button"
                    aria-pressed={item.id === active}
                    onClick={() => pick(item.id)}
                    onFocus={(event) => {
                      if (event.target.matches(":focus-visible")) pick(item.id);
                    }}
                  >
                    <b>{item.head}</b>
                    {item.subs.map((sub) => (
                      <span key={sub}>{sub}</span>
                    ))}
                  </button>
                  {item.id === active && <div className={styles.inline}>{card}</div>}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <button type="button" className={styles.more} onClick={() => setOpen(true)}>
          Show the rest, to wine
        </button>
      </div>
    </div>
  );
}
