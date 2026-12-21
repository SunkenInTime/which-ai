"use client";

import {
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  BookPage,
  BusinessCard,
  Clipping,
  Envelope,
  IndexCard,
  Napkin,
  NotebookPage,
  PaintChip,
  Photo,
  PlantTag,
  Receipt,
  Sticky,
  Tape,
  Ticket,
} from "./scraps";
import styles from "./pile.module.css";

/** Resting places, in percent of the stage, plus a tilt in degrees. */
type Place = { x: number; y: number; r: number };

const scraps: (Place & { id: string; node: ReactNode })[] = [
  { id: "clipping", node: <Clipping />, x: 89, y: 29, r: 9 },
  { id: "notebook", node: <NotebookPage />, x: 34, y: 38, r: -7 },
  { id: "book", node: <BookPage />, x: 66, y: 24, r: -4 },
  { id: "envelope", node: <Envelope />, x: 82, y: 82, r: -8 },
  { id: "ticket", node: <Ticket />, x: 26, y: 83, r: 6 },
  { id: "plant", node: <PlantTag />, x: 95, y: 56, r: 16 },
  { id: "receipt", node: <Receipt />, x: 70, y: 51, r: 5 },
  { id: "card", node: <IndexCard />, x: 46, y: 70, r: -11 },
  { id: "photo", node: <Photo />, x: 49, y: 36, r: 8 },
  { id: "tape", node: <Tape />, x: 63, y: 87, r: 4 },
  { id: "business", node: <BusinessCard />, x: 18, y: 60, r: -14 },
  { id: "chip", node: <PaintChip />, x: 85, y: 55, r: -9 },
  { id: "napkin", node: <Napkin />, x: 58, y: 62, r: -5 },
  {
    id: "boiler",
    node: (
      <Sticky>
        boiler man
        <br />
        TUES 8 to 10
        <br />
        (he lies)
      </Sticky>
    ),
    x: 36,
    y: 60,
    r: 7,
  },
  {
    id: "party",
    node: (
      <Sticky color="#f59ab0">
        Theo’s party Sat 2pm. new shoes!
      </Sticky>
    ),
    x: 74,
    y: 68,
    r: 12,
  },
];

const questions = [
  {
    ask: "What was that wine at Ana’s?",
    answer:
      "A 2021 Frappato. You ordered it again at Bar Lupo on 14 June, so you must have meant it.",
    from: ["photo", "napkin", "receipt"],
  },
  {
    ask: "What size shoes does Theo take?",
    answer:
      "Size 28, as of September. The party’s on Saturday, so measure again first.",
    from: ["envelope", "party"],
  },
  {
    ask: "Which blue did we pick for the door?",
    answer:
      "Quiet Harbour, four litres. You ruled out the green on Tuesday’s walk home.",
    from: ["chip", "tape"],
  },
  {
    ask: "What did Jo say about pricing?",
    answer:
      "Three tiers is one too many. You later got it down to two on an index card.",
    from: ["notebook", "card"],
  },
];

export function Pile() {
  const stage = useRef<HTMLUListElement>(null);
  const [asked, setAsked] = useState<number | null>(null);
  const [places, setPlaces] = useState<Record<string, Place>>(() =>
    Object.fromEntries(scraps.map(({ id, x, y, r }) => [id, { x, y, r }])),
  );
  const [order, setOrder] = useState(() => scraps.map((scrap) => scrap.id));
  const [held, setHeld] = useState<string | null>(null);
  const grip = useRef({ x: 0, y: 0 });

  const found = asked === null ? [] : questions[asked].from;

  function pickUp(event: PointerEvent<HTMLLIElement>, id: string) {
    if (asked !== null || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    grip.current = { x: event.clientX, y: event.clientY };
    setHeld(id);
    setOrder((ids) => [...ids.filter((other) => other !== id), id]);
  }

  function move(event: PointerEvent<HTMLLIElement>, id: string) {
    if (held !== id || !stage.current) return;
    const { width, height } = stage.current.getBoundingClientRect();
    const dx = ((event.clientX - grip.current.x) / width) * 100;
    const dy = ((event.clientY - grip.current.y) / height) * 100;
    grip.current = { x: event.clientX, y: event.clientY };
    setPlaces((all) => ({
      ...all,
      [id]: { ...all[id], x: all[id].x + dx, y: all[id].y + dy },
    }));
  }

  function placeFor(id: string): Place {
    const rest = places[id];
    if (asked === null) return rest;
    const slot = found.indexOf(id);
    if (slot === -1) {
      // Swept to the far edge of the table, as if by a forearm.
      return { x: rest.x, y: 98 + rest.y * 0.07, r: rest.r * 1.6 };
    }
    const step = found.length === 3 ? 33 : 40;
    return {
      x: 51 + (slot - (found.length - 1) / 2) * step,
      y: 33,
      r: [-1.5, 1, -0.5][slot],
    };
  }

  return (
    <section className={styles.hero}>
      <div className={styles.heroText}>
        <h1 className={styles.h1}>You wrote it down somewhere.</h1>
        <p className={styles.lede}>
          Mull is a second brain for everything you’ve scribbled, snapped and
          saved. Ask it a question and it finds the right scraps.
        </p>
        <ul className={styles.questions}>
          {questions.map((question, i) => (
            <li key={question.ask}>
              <button
                type="button"
                aria-pressed={asked === i}
                onClick={() => setAsked(asked === i ? null : i)}
              >
                {question.ask}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.stageWrap}>
        <ul
          ref={stage}
          className={styles.stage}
          aria-label="A pile of notes, receipts and photos"
        >
          {scraps.map(({ id, node }) => {
            const place = placeFor(id);
            const isFound = found.includes(id);
            return (
              <li
                key={id}
                className={styles.scrap}
                data-held={held === id || undefined}
                data-found={isFound || undefined}
                data-swept={(asked !== null && !isFound) || undefined}
                style={
                  {
                    "--x": place.x,
                    "--y": place.y,
                    "--r": `${place.r}deg`,
                    zIndex: order.indexOf(id) + (isFound ? 50 : 1),
                  } as CSSProperties
                }
                onPointerDown={(event) => pickUp(event, id)}
                onPointerMove={(event) => move(event, id)}
                onPointerUp={() => setHeld(null)}
                onPointerCancel={() => setHeld(null)}
              >
                {node}
              </li>
            );
          })}
        </ul>
        <div className={styles.answer} aria-live="polite">
          {asked !== null && (
            <div key={asked} className={styles.answerSlip}>
              <p>{questions[asked].answer}</p>
              <button type="button" onClick={() => setAsked(null)}>
                Mess it up again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
