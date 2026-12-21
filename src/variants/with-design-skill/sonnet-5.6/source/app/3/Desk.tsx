"use client";

import { useRef, useState } from "react";
import { product } from "../_content/product";
import styles from "./page.module.css";

type Spot = [x: number, y: number];
type Scrap = {
  id: string;
  w: number;
  h: number;
  r: number; // rotation while loose
  messy: Spot;
  tidy: Spot;
  s: number; // scale once filed
  mobile: { messy: Spot; tidy: Spot; s: number };
  look: string;
  body: React.ReactNode;
};

const WAVE = [4, 9, 15, 7, 18, 24, 12, 20, 9, 16, 26, 14, 8, 19, 11, 22, 13, 6, 17, 10, 5, 12, 7, 3];

const SCRAPS: Scrap[] = [
  {
    id: "tiles", w: 14, h: 12, r: -6, look: styles.sticky,
    messy: [4, 6], tidy: [25.5, 33.5], s: 0.75,
    mobile: { messy: [4, 4], tidy: [36, 14], s: 0.86 },
    body: <p>Tiles: the green ones. NOT the sage!!</p>,
  },
  {
    id: "receipt", w: 13, h: 15, r: 5, look: styles.receipt,
    messy: [83, 28], tidy: [14, 33.5], s: 0.8,
    mobile: { messy: [60, 30], tidy: [5, 14], s: 0.92 },
    body: (
      <>
        <strong>Brady’s Hardware</strong>
        <ul>
          <li><span>Grout, grey × 2</span><span>18.40</span></li>
          <li><span>Tile spacers</span><span>3.10</span></li>
          <li><span>Masking tape</span><span>4.25</span></li>
          <li><span>Total</span><span>25.75</span></li>
        </ul>
      </>
    ),
  },
  {
    id: "swatch", w: 11, h: 12.5, r: -10, look: styles.swatch,
    messy: [25, 33], tidy: [25.5, 43.5], s: 0.8,
    mobile: { messy: [8, 74], tidy: [67, 14], s: 1 },
    body: <><span /><p>Bottle green, matte</p></>,
  },
  {
    id: "voice", w: 20, h: 8, r: 4, look: styles.voice,
    messy: [76, 8], tidy: [39, 33.5], s: 1.1,
    mobile: { messy: [49, 6], tidy: [5, 58], s: 0.6 },
    body: (
      <>
        <svg viewBox="0 0 144 28" aria-hidden="true">
          {WAVE.map((h, i) => (
            <rect key={i} x={i * 6} y={14 - h / 2} width="3.4" height={h} rx="1.7" />
          ))}
        </svg>
        <p>0:42 Mum says lemon cake, not chocolate</p>
      </>
    ),
  },
  {
    id: "napkin", w: 16, h: 13, r: 7, look: styles.napkin,
    messy: [5, 23], tidy: [39, 43.5], s: 0.75,
    mobile: { messy: [6, 38], tidy: [36, 58], s: 0.75 },
    body: (
      <>
        <svg viewBox="0 0 120 70" aria-hidden="true">
          <circle cx="25" cy="22" r="14" />
          <circle cx="68" cy="38" r="17" />
          <circle cx="103" cy="17" r="11" />
          <path d="M8 62c20-4 34 3 50 0" />
        </svg>
        <p>Aunt Jo far from Ray</p>
      </>
    ),
  },
  {
    id: "menu", w: 13, h: 12, r: -3, look: styles.link,
    messy: [38.5, 29.5], tidy: [51.8, 43.5], s: 0.75,
    mobile: { messy: [56, 96], tidy: [67, 58], s: 0.92 },
    body: <><span /><p>Harbour Room: set menu for 30</p><small>harbourroom.example</small></>,
  },
  {
    id: "page", w: 15, h: 14, r: -4, look: styles.book,
    messy: [64, 33], tidy: [63.6, 43.5], s: 0.72,
    mobile: { messy: [8, 110], tidy: [36, 102], s: 0.8 },
    body: (
      <p>
        She had kept the letter for nine years without opening it, <mark>and she was not sorry.</mark>{" "}
        Her sister, who opened everything, could never understand this.
      </p>
    ),
  },
  {
    id: "text", w: 18, h: 8, r: -3, look: styles.message,
    messy: [7, 43.5], tidy: [63.8, 33.5], s: 1.1,
    mobile: { messy: [48, 72], tidy: [5, 102], s: 0.67 },
    body: <p>you HAVE to read chapter 7 before thursday</p>,
  },
  {
    id: "card", w: 17, h: 10, r: 3, look: styles.index,
    messy: [46, 43], tidy: [75, 43.5], s: 0.63,
    mobile: { messy: [50, 130], tidy: [67, 102], s: 0.68 },
    body: <p>Thursday: does the narrator even like her sister?</p>,
  },
];

const GROUPS = ["Kitchen remodel", "Dad’s 70th", "Book club"];

export function Desk() {
  const [tidy, setTidy] = useState(false);
  const [offsets, setOffsets] = useState<Record<string, Spot>>({});
  const [stack, setStack] = useState<string[]>([]);
  const [dragging, setDragging] = useState<string | null>(null);
  const grab = useRef({ x: 0, y: 0 });

  function onPointerDown(event: React.PointerEvent, id: string) {
    if (tidy || event.button !== 0) return;
    const [dx, dy] = offsets[id] ?? [0, 0];
    grab.current = { x: event.clientX - dx, y: event.clientY - dy };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(id);
    setStack((s) => [...s.filter((x) => x !== id), id]);
  }

  function onPointerMove(event: React.PointerEvent, id: string) {
    if (dragging !== id) return;
    const next: Spot = [event.clientX - grab.current.x, event.clientY - grab.current.y];
    setOffsets((o) => ({ ...o, [id]: next }));
  }

  return (
    <div className={styles.desk}>
      <div className={styles.mat} data-tidy={tidy}>
        <div className={styles.intro}>
          <h1>Get it out of your head and off your desk.</h1>
          <p>
            Throw voice notes, receipts, screenshots and scribbles at {product.name}. It reads them
            and files each one with whatever it’s about.
          </p>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.primary}
              onClick={() => {
                setTidy(!tidy);
                setOffsets({});
              }}
            >
              {tidy ? "Mess it up again" : "Tidy my desk"}
            </button>
            <a href="#get" className={styles.secondary}>Get {product.name} free</a>
          </div>
        </div>

        <div className={styles.board}>
          <div className={styles.window} aria-hidden={!tidy}>
            {GROUPS.map((group) => (
              <h2 key={group}>{group}</h2>
            ))}
          </div>

          {SCRAPS.map((scrap, i) => {
            const [dx, dy] = offsets[scrap.id] ?? [0, 0];
            return (
              <div
                key={scrap.id}
                className={`${styles.scrap} ${scrap.look}`}
                data-dragging={dragging === scrap.id}
                onPointerDown={(e) => onPointerDown(e, scrap.id)}
                onPointerMove={(e) => onPointerMove(e, scrap.id)}
                onPointerUp={() => setDragging(null)}
                onPointerCancel={() => setDragging(null)}
                style={{
                  "--w": scrap.w,
                  "--h": scrap.h,
                  "--r": `${scrap.r}deg`,
                  "--x": scrap.messy[0],
                  "--y": scrap.messy[1],
                  "--tx": scrap.tidy[0],
                  "--ty": scrap.tidy[1],
                  "--s": scrap.s,
                  "--mx": scrap.mobile.messy[0],
                  "--my": scrap.mobile.messy[1],
                  "--mtx": scrap.mobile.tidy[0],
                  "--mty": scrap.mobile.tidy[1],
                  "--ms": scrap.mobile.s,
                  "--dx": `${dx}px`,
                  "--dy": `${dy}px`,
                  "--delay": `${i * 45}ms`,
                  zIndex: 2 + stack.indexOf(scrap.id) + 1,
                } as React.CSSProperties}
              >
                {scrap.body}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
