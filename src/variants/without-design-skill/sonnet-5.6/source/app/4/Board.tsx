"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import styles from "./pinboard.module.css";

const TOPICS = ["Work", "Trip", "Home", "Ideas"] as const;
type Topic = (typeof TOPICS)[number];

type Kind = "sticky" | "photo" | "list" | "link" | "voice";

type Card = {
  id: string;
  kind: Kind;
  topic: Topic;
  color: "yellow" | "pink" | "mint" | "blue" | "white";
  text: string;
  /** Loose position: a fraction of the free space, or pixels once dragged. */
  x: number;
  y: number;
  unit: "fraction" | "px";
  tilt: number;
  /** The same loose position on a narrow board. */
  narrow: { x: number; y: number };
};

/** Two staggered columns, so cards on a phone overlap without burying each other. */
const stagger = (slot: number) => ({
  x: slot % 2 ? 0.96 : 0.04,
  y: Math.min(1, Math.floor(slot / 2) / 5 + (slot % 2 ? 0.035 : 0)),
});

const card = (
  id: string,
  kind: Kind,
  topic: Topic,
  color: Card["color"],
  text: string,
  x: number,
  y: number,
  tilt: number,
): Card => ({ id, kind, topic, color, text, x, y, tilt, unit: "fraction", narrow: { x, y } });

const START: Card[] = [
  card("a", "sticky", "Work", "yellow", "ask Sam why week 3 onboarding drops off??", 0.02, 0.05, -5),
  card("b", "photo", "Work", "white", "whiteboard, tuesday", 0.27, 0.0, 3),
  card("c", "voice", "Ideas", "blue", "idea on the walk home", 0.53, 0.07, -2),
  card("d", "sticky", "Trip", "pink", "moss garden: BOOK AHEAD", 0.8, 0.02, 4),
  card("e", "list", "Home", "white", "Saturday", 0.98, 0.3, -3),
  card("f", "link", "Trip", "mint", "Night trains worth staying up for", 0.14, 0.52, 2),
  card("g", "sticky", "Ideas", "mint", "app where your notes argue with you", 0.4, 0.43, 5),
  card("h", "sticky", "Home", "blue", "oven runs hot. trust the thermometer", 0.66, 0.5, -4),
  card("i", "sticky", "Ideas", "pink", "“attention is a garden” ← use this!", 0.01, 0.96, 3),
  card("j", "sticky", "Trip", "yellow", "rail pass or single tickets?", 0.33, 0.98, -3),
  card("k", "link", "Work", "white", "How to run a decent retro", 0.61, 0.96, 2),
  card("l", "sticky", "Home", "yellow", "Mum's birthday → the blue teapot", 0.93, 0.9, -5),
].map((c, i) => ({ ...c, narrow: stagger(i) }));

type Layout = {
  spots: Record<string, { x: number; y: number }>;
  labels: { topic: Topic; x: number; y: number; width: number }[];
  height: number;
};

function arrange(board: HTMLElement, cards: Card[], nodes: Map<string, HTMLElement>): Layout {
  const width = board.clientWidth;
  const cardWidth = nodes.values().next().value?.offsetWidth ?? 176;
  const columns = width >= 4 * (cardWidth + 24) ? 4 : 2;
  const gap = (width - columns * cardWidth) / (columns + 1);
  const bottoms = Array<number>(columns).fill(20);
  const spots: Layout["spots"] = {};
  const labels: Layout["labels"] = [];

  TOPICS.forEach((topic, i) => {
    const col = i % columns;
    const x = gap + col * (cardWidth + gap);
    labels.push({ topic, x, y: bottoms[col], width: cardWidth });
    bottoms[col] += 46;
    for (const c of cards.filter((c) => c.topic === topic)) {
      spots[c.id] = { x, y: bottoms[col] };
      bottoms[col] += (nodes.get(c.id)?.offsetHeight ?? 140) + 16;
    }
    bottoms[col] += 14;
  });

  return { spots, labels, height: Math.max(...bottoms) + 10 };
}

/** A random but readable desktop scatter: one card per cell of a loose grid. */
function scatter(slot: number, count: number) {
  const columns = 4;
  const rows = Math.ceil(count / columns);
  const jitter = (spread: number) => (Math.random() - 0.5) * spread;
  const clamp = (n: number) => Math.max(0, Math.min(1, n));
  return {
    x: clamp((slot % columns) / (columns - 1) + jitter(0.12)),
    y: clamp(Math.floor(slot / columns) / Math.max(1, rows - 1) + jitter(0.16)),
  };
}

function Face({ card }: { card: Card }) {
  switch (card.kind) {
    case "photo":
      return (
        <>
          <span className={styles.photo} aria-hidden="true">
            <i /><i /><i />
          </span>
          <span className={styles.hand}>{card.text}</span>
        </>
      );
    case "list":
      return (
        <>
          <b>{card.text}</b>
          <span className={styles.done}>☑ flour (strong white)</span>
          <span>☐ fix the gate latch</span>
          <span>☐ call the bike shop</span>
        </>
      );
    case "link":
      return (
        <>
          <small>saved link</small>
          <b>{card.text}</b>
          <span className={styles.url}>example.com/read-later</span>
        </>
      );
    case "voice":
      return (
        <>
          <small>voice memo · 0:42</small>
          <span className={styles.wave} aria-hidden="true">
            {[30, 60, 90, 45, 75, 100, 55, 35, 80, 65, 40, 70, 25].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </span>
          <b>{card.text}</b>
        </>
      );
    default:
      return <span className={styles.hand}>{card.text}</span>;
  }
}

export default function Board() {
  const [cards, setCards] = useState(START);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [draft, setDraft] = useState("");
  const [dragging, setDragging] = useState<string | null>(null);
  const [order, setOrder] = useState<string[]>([]);
  const boardRef = useRef<HTMLDivElement>(null);
  const nodes = useRef(new Map<string, HTMLElement>());
  const grip = useRef({ dx: 0, dy: 0 });
  const tidy = layout !== null;

  // Columns depend on the board width, so re-tidy when it changes.
  useEffect(() => {
    const board = boardRef.current;
    if (!board || !tidy) return;
    let width = board.clientWidth;
    const observer = new ResizeObserver(() => {
      if (board.clientWidth === width) return;
      width = board.clientWidth;
      setLayout(arrange(board, cards, nodes.current));
    });
    observer.observe(board);
    return () => observer.disconnect();
  }, [tidy, cards]);

  function tidyUp() {
    setLayout(arrange(boardRef.current!, cards, nodes.current));
  }

  function mess() {
    setLayout(null);
    const slots = cards.map((_, i) => i).sort(() => Math.random() - 0.5);
    setCards((list) =>
      list.map((c, i) => ({
        ...c,
        unit: "fraction",
        ...scatter(slots[i], list.length),
        tilt: Math.round(Math.random() * 14 - 7),
        narrow: stagger(slots[i]),
      })),
    );
  }

  function jot(event: React.FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const next = card(`n${cards.length}`, "sticky", "Ideas", "yellow", text, 0.46, 0.4, -2);
    const list = [...cards, next];
    // Render first so the new card can be measured.
    flushSync(() => {
      setCards(list);
      setOrder((o) => [...o, next.id]);
      setDraft("");
    });
    if (tidy) setLayout(arrange(boardRef.current!, list, nodes.current));
  }

  function grab(event: React.PointerEvent<HTMLDivElement>, id: string) {
    const node = event.currentTarget;
    node.setPointerCapture(event.pointerId);
    grip.current = { dx: event.clientX - node.offsetLeft, dy: event.clientY - node.offsetTop };
    setDragging(id);
    setOrder((o) => [...o.filter((x) => x !== id), id]);
  }

  function drag(event: React.PointerEvent<HTMLDivElement>, id: string) {
    if (dragging !== id) return;
    const node = event.currentTarget;
    const board = boardRef.current!;
    const x = Math.max(0, Math.min(event.clientX - grip.current.dx, board.clientWidth - node.offsetWidth));
    const y = Math.max(0, Math.min(event.clientY - grip.current.dy, board.clientHeight - node.offsetHeight));
    if (layout) {
      setLayout({ ...layout, spots: { ...layout.spots, [id]: { x, y } } });
    } else {
      setCards((list) => list.map((c) => (c.id === id ? { ...c, x, y, unit: "px" } : c)));
    }
  }

  function position(c: Card): React.CSSProperties {
    const spot = layout?.spots[c.id];
    if (spot) return { left: spot.x, top: spot.y };
    if (c.unit === "px") return { left: `min(${c.x}px, 100% - var(--cw))`, top: c.y };
    // Loose cards are placed by the stylesheet, which picks a scatter to suit the width.
    return { "--x": c.x, "--y": c.y, "--nx": c.narrow.x, "--ny": c.narrow.y } as React.CSSProperties;
  }

  return (
    <div className={styles.boardShell}>
      <div className={styles.toolbar}>
        <form onSubmit={jot}>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Jot something and press enter…"
            aria-label="New note"
            maxLength={80}
          />
          <button type="submit">Pin it</button>
        </form>
        <div>
          <button type="button" className={styles.tidy} onClick={tidyUp} aria-pressed={tidy}>
            ✦ Tidy up
          </button>
          <button type="button" onClick={mess}>Make a mess</button>
        </div>
      </div>

      <div
        ref={boardRef}
        className={styles.board}
        style={layout ? { height: layout.height } : undefined}
      >
        {layout?.labels.map((l) => (
          <span key={l.topic} className={styles.topic} style={{ left: l.x, top: l.y, width: l.width }}>
            {l.topic}
          </span>
        ))}
        {cards.map((c) => (
          <div
            key={c.id}
            ref={(node) => {
              if (node) nodes.current.set(c.id, node);
              else nodes.current.delete(c.id);
            }}
            className={`${styles.item} ${styles[c.color]} ${dragging === c.id ? styles.lifted : ""}`}
            style={{
              ...position(c),
              rotate: tidy ? "0deg" : `${c.tilt}deg`,
              zIndex: order.indexOf(c.id) + 2,
            }}
            onPointerDown={(e) => grab(e, c.id)}
            onPointerMove={(e) => drag(e, c.id)}
            onPointerUp={() => setDragging(null)}
            onPointerCancel={() => setDragging(null)}
          >
            <Face card={c} />
          </div>
        ))}
      </div>
    </div>
  );
}
