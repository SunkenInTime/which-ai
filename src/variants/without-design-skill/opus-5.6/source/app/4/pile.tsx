"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { SCRAPS, ScrapView, type ScrapId } from "./scraps";
import styles from "./page.module.css";

type Mode = "mess" | "who" | "what" | "when";

const MODES: { id: Mode; label: string }[] = [
  { id: "who", label: "who" },
  { id: "what", label: "what for" },
  { id: "when", label: "when" },
];

/** Table size in px. Positions are worked out against these, then scaled in CSS. */
const WIDE = 640;
const NARROW = 890;
const NARROW_SCALE = 0.7;

type Item = {
  id: ScrapId;
  who: string;
  what: string;
  when: string;
  /** Resting place in the pile, as % of the table: x, y, degrees. */
  mess: [number, number, number];
  narrow: [number, number];
};

const ITEMS: Item[] = [
  { id: "receipt", who: "Priya", what: "Lisbon", when: "Summer", mess: [33, 40, -5], narrow: [70, 32] },
  { id: "chair", who: "Just me", what: "The front room", when: "This week", mess: [10, 28, -8], narrow: [22, 14] },
  { id: "keeper", who: "Just me", what: "The lighthouse story", when: "November", mess: [13, 72, 5], narrow: [30, 70] },
  { id: "postcard", who: "Tom", what: "The lighthouse story", when: "Summer", mess: [74, 24, 6], narrow: [68, 9] },
  { id: "book", who: "Tom", what: "Friday’s dinner", when: "November", mess: [46, 70, 9], narrow: [20, 50] },
  { id: "email", who: "Priya", what: "Friday’s dinner", when: "This week", mess: [51, 21, -3], narrow: [64, 56] },
  { id: "paint", who: "Just me", what: "The front room", when: "This week", mess: [88, 37, 10], narrow: [82, 73] },
  { id: "recipe", who: "Grandad", what: "Friday’s dinner", when: "Spring", mess: [62, 78, -4], narrow: [35, 91] },
  { id: "priya", who: "Priya", what: "Friday’s dinner", when: "Spring", mess: [22, 22, 7], narrow: [44, 27] },
  { id: "ticket", who: "Tom", what: "Lisbon", when: "Summer", mess: [62, 47, -11], narrow: [55, 44] },
  { id: "voice", who: "Grandad", what: "The lighthouse story", when: "Spring", mess: [28, 80, -6], narrow: [62, 82] },
  { id: "gap", who: "Just me", what: "The front room", when: "November", mess: [81, 70, -7], narrow: [26, 36] },
];

const ORDER: Record<Exclude<Mode, "mess">, string[]> = {
  who: ["Priya", "Tom", "Grandad", "Just me"],
  what: ["Friday’s dinner", "Lisbon", "The front room", "The lighthouse story"],
  when: ["This week", "November", "Summer", "Spring"],
};

type Place = { x: number; y: number; r: number; nx: number; ny: number; z: number };

function arrange(mode: Mode): Record<ScrapId, Place> {
  const places = {} as Record<ScrapId, Place>;

  if (mode === "mess") {
    ITEMS.forEach(({ id, mess, narrow }, i) => {
      places[id] = { x: mess[0], y: mess[1], r: mess[2], nx: narrow[0], ny: narrow[1], z: i };
    });
    return places;
  }

  ORDER[mode].forEach((name, g) => {
    // Shortest first, so the top of every scrap stays in view under the next.
    const group = ITEMS.filter((item) => item[mode] === name).sort(
      (a, b) => SCRAPS[a.id].h - SCRAPS[b.id].h,
    );
    const step = group.length > 3 ? 116 : 142;
    group.forEach(({ id }, i) => {
      const { h } = SCRAPS[id];
      const lean = i % 2 ? 1 : -1;
      const top = 64 + i * step;
      const nTop = (g < 2 ? 44 : 500) + i * step * NARROW_SCALE;
      places[id] = {
        x: 12.5 + g * 25 + lean * 1.1,
        y: ((top + h / 2) / WIDE) * 100,
        r: lean * 1.2,
        nx: (g % 2 ? 75 : 25) + lean * 1.5,
        ny: ((nTop + (h * NARROW_SCALE) / 2) / NARROW) * 100,
        z: i,
      };
    });
  });
  return places;
}

export function Pile() {
  const [mode, setMode] = useState<Mode>("mess");
  const table = useRef<HTMLUListElement>(null);
  const top = useRef(50);
  const places = arrange(mode);

  function change(next: Mode) {
    // Anything dragged by hand goes back to where the arrangement wants it.
    const target = arrange(next);
    table.current?.querySelectorAll<HTMLElement>("[data-scrap]").forEach((el) => {
      el.style.setProperty("--dx", "0");
      el.style.setProperty("--dy", "0");
      el.style.zIndex = String(target[el.dataset.scrap as ScrapId].z);
    });
    setMode(next);
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    // Touch keeps its normal job of scrolling the page.
    if (event.pointerType === "touch" || event.button !== 0) return;
    const el = event.currentTarget;
    event.preventDefault();
    el.setPointerCapture(event.pointerId);
    el.dataset.held = "true";
    el.style.zIndex = String(++top.current);

    const startX = event.clientX - Number(el.style.getPropertyValue("--dx") || 0);
    const startY = event.clientY - Number(el.style.getPropertyValue("--dy") || 0);

    const move = (e: globalThis.PointerEvent) => {
      el.style.setProperty("--dx", String(e.clientX - startX));
      el.style.setProperty("--dy", String(e.clientY - startY));
    };
    const drop = () => {
      delete el.dataset.held;
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", drop);
      el.removeEventListener("pointercancel", drop);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", drop);
    el.addEventListener("pointercancel", drop);
  }

  return (
    <>
      <div className={styles.controls} role="group" aria-label="Tidy the table">
        <span>Tidy it by</span>
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={mode === m.id}
            onClick={() => change(mode === m.id ? "mess" : m.id)}
          >
            {m.label}
          </button>
        ))}
        <button
          type="button"
          className={styles.undo}
          disabled={mode === "mess"}
          onClick={() => change("mess")}
        >
          or mess it up again
        </button>
      </div>

      <div className={styles.table}>
        {mode !== "mess" &&
          ORDER[mode].map((name, g) => (
            <p
              key={name}
              className={styles.groupName}
              style={
                {
                  "--x": 12.5 + g * 25,
                  "--nx": g % 2 ? 75 : 25,
                  "--ny": g < 2 ? 0 : 456,
                } as CSSProperties
              }
            >
              {name}
            </p>
          ))}
        <ul ref={table} aria-label="Twelve scraps on the table">
          {ITEMS.map(({ id }, i) => {
            const p = places[id];
            return (
              <li
                key={id}
                className={styles.item}
                data-scrap={id}
                onPointerDown={onPointerDown}
                style={
                  {
                    "--x": p.x,
                    "--y": p.y.toFixed(2),
                    "--r": `${p.r}deg`,
                    "--nx": p.nx,
                    "--ny": p.ny.toFixed(2),
                    "--i": i,
                    zIndex: p.z,
                  } as CSSProperties
                }
              >
                <ScrapView id={id} />
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
