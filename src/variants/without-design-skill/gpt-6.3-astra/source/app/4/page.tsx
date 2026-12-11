"use client";

import Image from "next/image";
import { useState, useRef, type PointerEvent, type ReactNode } from "react";
import { ArrowUpRight, Asterisk, RotateCcw } from "../lucide-icons";
import { Header, Site, EndPage, ToolRow } from "../components/site";
import { useBook } from "../components/notebook";
import "@/generated/scoped-variant-css/without-design-skill/gpt-6.3-astra/source/app/4/scrapbook.css";

type Position = { x: number; y: number };
function Scrap({
  name,
  label,
  children,
  raise,
}: {
  name: string;
  label: string;
  children: ReactNode;
  raise: () => number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const offset = useRef<Position | null>(null);
  const [point, move] = useState({ x: 0, y: 0, z: 0 });
  function position(x: number, y: number) {
    const item = ref.current!;
    const area = item.parentElement!.getBoundingClientRect();
    const maxX = area.width - item.offsetLeft - item.offsetWidth * 0.58;
    const maxY = area.height - item.offsetTop - item.offsetHeight * 0.58;
    move({
      x: Math.max(-item.offsetLeft - item.offsetWidth * 0.42, Math.min(maxX, x)),
      y: Math.max(-item.offsetTop - item.offsetHeight * 0.42, Math.min(maxY, y)),
      z: raise(),
    });
  }
  function start(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    ref.current?.setPointerCapture(e.pointerId);
    offset.current = { x: e.clientX - point.x, y: e.clientY - point.y };
    position(point.x, point.y);
  }
  return (
    <div
      ref={ref}
      className={`scrap ${name}`}
      tabIndex={0}
      role="group"
      aria-label={label + ". Drag or use arrow keys to move."}
      style={{ translate: `${point.x}px ${point.y}px`, zIndex: point.z || undefined }}
      onPointerDown={start}
      onPointerMove={(e) => {
        if (e.isPrimary && offset.current)
          position(e.clientX - offset.current.x, e.clientY - offset.current.y);
      }}
      onLostPointerCapture={() => (offset.current = null)}
      onKeyDown={(e) => {
        const direction: Record<string, [number, number]> = {
          ArrowLeft: [-12, 0],
          ArrowUp: [0, -12],
          ArrowDown: [0, 12],
          ArrowRight: [12, 0],
        };
        const delta = direction[e.key];
        if (delta) {
          e.preventDefault();
          position(point.x + delta[0], point.y + delta[1]);
        }
      }}
    >
      {children}
    </div>
  );
}

function Scrapbook() {
  const [reset, clear] = useState(0);
  const top = useRef(1);
  const [changed, change] = useState(false);
  function raise() {
    change(true);
    return ++top.current;
  }
  return (
    <div className="collage" key={reset}>
      <Scrap name="lined" label="Ideas list" raise={raise}>
        <div className="paper-holes" />
        <strong>Ideas for later</strong>
        <span>Make a travel zine</span>
        <span>Learn Italian</span>
        <span>Start a photo diary</span>
        <svg
          viewBox="0 0 150 100"
          fill="none"
          stroke="#163fbd"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M6 77Q52 41 86 81M60 65Q93 37 142 74M18 66l-2-33 44-12 22 36M16 34 48 6 81 11 60 21 58 63M48 7l12 15M32 59l-2-14 11-3 1 17M65 32l7 4M6 21l13-4M108 12q5 6 6 10 4-8 16-8M111 58q-14-50-11-5M114 59q9-43 13-21t-10 15M104 63l-1 11M121 65l-1 8M2 89q56-10 107-1M52 94l21 1" />
        </svg>
      </Scrap>
      <Scrap name="postcard" label="Italian Riviera photo" raise={raise}>
        <Image
          src="/variants/without-design-skill/gpt-6.3-astra/art/riviera.webp"
          alt=""
          width={886}
          height={887}
          draggable={false}
          unoptimized
          loading="eager"
        />
        <span>Liguria, Italy ♡</span>
      </Scrap>
      <Scrap name="postit" label="Sticky note" raise={raise}>
        <span>
          Write it down.
          <br />
          Figure it out
          <br />
          later!
        </span>
        <svg
          viewBox="0 0 76 30"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="3"
          aria-hidden
        >
          <path d="M5 9q35-8 61 0-35 0-66 12Q39 11 73 20" />
        </svg>
      </Scrap>
      <Scrap name="butterfly" label="Blue butterfly" raise={raise}>
        <Image
          src="/variants/without-design-skill/gpt-6.3-astra/art/morpho.webp"
          alt=""
          width={885}
          height={887}
          draggable={false}
          unoptimized
          loading="eager"
        />
      </Scrap>
      <div className="drag-hint">
        {changed ? (
          <button
            onClick={() => {
              clear(reset + 1);
              change(false);
            }}
          >
            <RotateCcw size={18} />
            Reset
          </button>
        ) : (
          <>
            <svg
              viewBox="0 0 80 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinejoin="round"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M4 7C15 30 47 44 75 16M51 18l25-4-7 20" />
            </svg>
            Drag me!
          </>
        )}
      </div>
    </div>
  );
}

function Studio() {
  const { edit } = useBook();
  return (
    <>
      <div className="pinboard">
        <Header theme="scrapbook" />
        <div className="scrap-stage">
          <section className="scrap-copy">
            <h1>
              Hold that
              <br />
              <span>thought.</span>
            </h1>
            <p>
              Part notebook, part second brain. Mimo keeps your ideas, lists, and little discoveries in
              one place.
            </p>
            <button className="primary" onClick={() => edit()}>
              Try Mimo for free <ArrowUpRight size={23} />
            </button>
          </section>
          <Scrapbook />
        </div>
      </div>
      <div className="paper-strip" aria-hidden>
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i}>
            {[
              "Quick notes",
              "Brain dumps",
              "Reading lists",
              "Big ideas",
              "Daily journals",
              "Project plans",
            ].map((x) => (
              <span key={x}>
                {x}
                <Asterisk />
              </span>
            ))}
          </div>
        ))}
      </div>
      <section id="features">
        <h2>How it works</h2>
        <ToolRow />
      </section>
      <EndPage theme="scrapbook" title="Run with that idea." />
    </>
  );
}

export default function Page() {
  return (
    <Site theme="scrapbook">
      <Studio />
    </Site>
  );
}
