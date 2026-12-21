"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { ANSWERS, sourcesOf } from "../_shared/answers";
import {
  NOTES,
  backlinksOf,
  byId,
  fileName,
  linksOf,
  plain,
  shortDate,
  toMarkdown,
  type Note,
  type Topic,
} from "../_shared/notes";
import s from "./page.module.css";

const Box = createContext<{ mine: Note[]; add: (title: string, body: string) => void }>({
  mine: [],
  add: () => {},
});

export function BoxProvider({ children }: { children: ReactNode }) {
  const [mine, setMine] = useState<Note[]>([]);
  const add = (title: string, body: string) =>
    setMine((all) => [
      ...all,
      {
        id: `mine-${all.length + 1}`,
        title,
        body,
        topic: "Writing",
        date: new Date().toISOString().slice(0, 10),
      },
    ]);
  return <Box.Provider value={{ mine, add }}>{children}</Box.Provider>;
}

/* ---------- The desk ---------- */

type Spot = { x: number; y: number; turn: number };

const DEALT: Record<string, Spot> = {
  talk: { x: 50, y: 18, turn: -2.5 },
  memex: { x: 76, y: 15, turn: 2 },
  walking: { x: 64, y: 50, turn: 1.5 },
  slipbox: { x: 90, y: 47, turn: -1.5 },
  sleep: { x: 48, y: 81, turn: -1 },
  bread: { x: 70, y: 83.5, turn: 2 },
  kitchen: { x: 91.5, y: 80, turn: -2 },
};

const TIDY: Record<string, Spot> = {
  talk: { x: 50, y: 17, turn: 0 },
  memex: { x: 70.5, y: 17, turn: 0 },
  slipbox: { x: 91, y: 17, turn: 0 },
  walking: { x: 50, y: 50, turn: 0 },
  sleep: { x: 70.5, y: 50, turn: 0 },
  bread: { x: 91, y: 50, turn: 0 },
  kitchen: { x: 91, y: 83, turn: 0 },
};

const ON_DESK = Object.keys(DEALT);
const STRINGS = ON_DESK.flatMap((id) =>
  linksOf(byId(id)!)
    .filter((to) => ON_DESK.includes(to))
    .map((to) => [id, to] as const),
);

const clamp = (n: number) => Math.min(92, Math.max(8, n));

export function Desk({ children }: { children: ReactNode }) {
  const [spots, setSpots] = useState(DEALT);
  const [turned, setTurned] = useState<string[]>([]);
  const [top, setTop] = useState<string>("walking");
  const desk = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: string; px: number; py: number; x: number; y: number } | null>(null);

  const place = (id: string, x: number, y: number) =>
    setSpots((all) => ({ ...all, [id]: { ...all[id], x: clamp(x), y: clamp(y) } }));

  const down = (id: string) => (e: PointerEvent<HTMLElement>) => {
    // Buttons on a card are pressed, not dragged; phones swipe the row instead.
    if ((e.target as HTMLElement).closest("button")) return;
    if (!matchMedia("(min-width: 981px)").matches) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.focus({ preventScroll: true });
    drag.current = { id, px: e.clientX, py: e.clientY, x: spots[id].x, y: spots[id].y };
    setTop(id);
  };

  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const box = desk.current!.getBoundingClientRect();
    place(
      d.id,
      d.x + ((e.clientX - d.px) / box.width) * 100,
      d.y + ((e.clientY - d.py) / box.height) * 100,
    );
  };

  const keys = (id: string) => (e: KeyboardEvent) => {
    const step: Record<string, [number, number]> = {
      ArrowLeft: [-3, 0],
      ArrowRight: [3, 0],
      ArrowUp: [0, -3],
      ArrowDown: [0, 3],
    };
    const by = step[e.key];
    if (!by || e.target !== e.currentTarget) return;
    if (!matchMedia("(min-width: 981px)").matches) return;
    e.preventDefault();
    setTop(id);
    place(id, spots[id].x + by[0], spots[id].y + by[1]);
  };

  return (
    <div className={s.desk} ref={desk}>
      <svg className={s.strings} aria-hidden="true">
        {STRINGS.map(([a, b]) => (
          <line
            key={a + b}
            x1={`${spots[a].x}%`}
            y1={`${spots[a].y}%`}
            x2={`${spots[b].x}%`}
            y2={`${spots[b].y}%`}
          />
        ))}
      </svg>

      <div className={s.titleCard}>
        {children}
        <div className={s.deskButtons}>
          <button type="button" onClick={() => setSpots(TIDY)}>
            Tidy the cards
          </button>
          <button type="button" onClick={() => setSpots(DEALT)}>
            Scatter them
          </button>
        </div>
      </div>

      <ul className={s.pile} aria-label="Sample cards. Drag them, or focus one and use the arrow keys.">
        {ON_DESK.map((id) => {
          const note = byId(id)!;
          const spot = spots[id];
          const flipped = turned.includes(id);
          const back = backlinksOf(id);
          return (
            <li
              key={id}
              tabIndex={0}
              className={s.loose}
              data-flipped={flipped}
              data-top={top === id}
              style={
                {
                  "--x": `${spot.x}%`,
                  "--y": `${spot.y}%`,
                  "--turn": `${spot.turn}deg`,
                } as CSSProperties
              }
              aria-label={note.title}
              onPointerDown={down(id)}
              onPointerMove={move}
              onPointerUp={() => (drag.current = null)}
              onPointerCancel={() => (drag.current = null)}
              onKeyDown={keys(id)}
            >
              <div className={s.flip}>
                <div className={`${s.card} ${s.face} ${s.front}`} inert={flipped}>
                  <h3>{note.title}</h3>
                  <p>{plain(note.body)}</p>
                </div>
                <div className={`${s.card} ${s.face} ${s.reverse}`} inert={!flipped}>
                  <h3>Cards pointing here</h3>
                  <p>
                    {back.length
                      ? back.map((n) => <span key={n.id}>{n.title}</span>)
                      : "None yet."}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className={s.turnOver}
                aria-pressed={flipped}
                onClick={() => {
                  setTop(id);
                  setTurned((all) =>
                    flipped ? all.filter((x) => x !== id) : [...all, id],
                  );
                }}
              >
                {flipped ? "Turn back" : "Turn over"}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------- Write a card ---------- */

export function WriteCard() {
  const { mine, add } = useContext(Box);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const last = mine.at(-1);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    add(title.trim(), body.trim());
    setTitle("");
    setBody("");
  };

  return (
    <div className={s.write}>
      <form className={`${s.card} ${s.blank}`} onSubmit={submit}>
        <input
          id="card-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="One thought"
          aria-label="Card title"
          maxLength={60}
          required
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Say it in a few lines."
          aria-label="Card text"
          maxLength={220}
        />
        <button type="submit" className={s.button}>
          Put it in the box
        </button>
      </form>
      <div className={s.boxed} aria-live="polite">
        <div className={s.crate}>
          {[...mine].slice(-4).map((n, i) => (
            <span key={n.id} style={{ "--i": i } as CSSProperties} />
          ))}
          <strong>{NOTES.length + mine.length}</strong>
          cards in the box
        </div>
        <p>
          {last
            ? `“${last.title}” is in. Find it in the drawer under Writing.`
            : "Sample cards plus yours. Yours last until you reload."}
        </p>
      </div>
    </div>
  );
}

/* ---------- The drawer ---------- */

const TOPICS: Topic[] = ["Writing", "Memory", "Work", "Home"];

export function Drawer() {
  const { mine } = useContext(Box);
  const [topic, setTopic] = useState<Topic>("Writing");
  const [open, setOpen] = useState("talk");
  const cards = [...NOTES, ...mine].filter((n) => n.topic === topic);
  const shown = cards.some((c) => c.id === open) ? open : cards.at(-1)?.id;

  return (
    <div className={s.drawer}>
      <div className={s.dividers} role="group" aria-label="Drawer dividers">
        {TOPICS.map((t) => (
          <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)}>
            {t}
          </button>
        ))}
      </div>
      <ul className={s.stack}>
        {cards.map((n) => (
          <li key={n.id} data-open={n.id === shown}>
            <button type="button" aria-expanded={n.id === shown} onClick={() => setOpen(n.id)}>
              <span>{n.title}</span>
              <time dateTime={n.date}>{shortDate(n.date)}</time>
            </button>
            {n.id === shown && <p>{plain(n.body) || "No text on this card yet."}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Ask the box ---------- */

export function AskBox() {
  const [at, setAt] = useState(0);
  const answer = ANSWERS[at];
  return (
    <div className={s.askBox}>
      <div className={s.slips} role="group" aria-label="Sample questions">
        {ANSWERS.map((a, i) => (
          <button key={a.question} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
            {a.question}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p className={s.spoken}>{answer.parts.map((p) => p.text).join(" ")}</p>
        <ul className={s.dealt} key={at}>
          {sourcesOf(answer).map((id) => {
            const n = byId(id)!;
            return (
              <li key={id} className={s.card}>
                <h3>{n.title}</h3>
                <p>{plain(n.body)}</p>
              </li>
            );
          })}
        </ul>
        <small>Scripted demo with sample answers.</small>
      </div>
    </div>
  );
}

/* ---------- Card to file ---------- */

export function CardOrFile() {
  const [file, setFile] = useState(false);
  const note = byId("slipbox")!;
  return (
    <div className={s.both}>
      <div className={s.switch} role="group" aria-label="View">
        <button type="button" aria-pressed={!file} onClick={() => setFile(false)}>
          As a card
        </button>
        <button type="button" aria-pressed={file} onClick={() => setFile(true)}>
          As a file
        </button>
      </div>
      {file ? (
        <figure className={s.sheet}>
          <figcaption>{fileName(note.title)}</figcaption>
          <pre>{toMarkdown(note)}</pre>
        </figure>
      ) : (
        <div className={`${s.card} ${s.large}`}>
          <h3>{note.title}</h3>
          <p>{plain(note.body)}</p>
        </div>
      )}
    </div>
  );
}

/* ---------- Draw an old card ---------- */

const OLD = ["lisbon", "commonplace", "garden", "calm", "pricing", "ask", "memex"];

export function DrawOld() {
  const [drawn, setDrawn] = useState(0);
  const note = byId(OLD[drawn % OLD.length])!;
  return (
    <div className={s.draw}>
      <div className={s.deck}>
        <div className={`${s.card} ${s.large}`} key={note.id} aria-live="polite">
          <h3>{note.title}</h3>
          <p>{plain(note.body)}</p>
          <small>Written {shortDate(note.date)}</small>
        </div>
      </div>
      <button type="button" className={s.button} onClick={() => setDrawn((n) => n + 1)}>
        Draw another card
      </button>
    </div>
  );
}

export function StartButton() {
  return (
    <button
      type="button"
      className={`${s.button} ${s.big}`}
      onClick={() => {
        document.getElementById("write")?.scrollIntoView();
        document.getElementById("card-title")?.focus({ preventScroll: true });
      }}
    >
      Write your first card
    </button>
  );
}
