"use client";

import { useRef, useState } from "react";

type CardCategory = "Seedlings" | "Evergreen" | "Sources" | "Drafts";

interface CanvasCard {
  id: string;
  category: CardCategory;
  title: string;
  body: string;
  meta: string;
  x: number;
  y: number;
  w: number;
  tint: string;
  rotate: number;
  accent: string;
  kind: "note" | "highlight" | "audio" | "palette";
}

const INITIAL_CARDS: CanvasCard[] = [
  {
    id: "forests",
    category: "Seedlings",
    title: "How pocket forests cool city blocks",
    body: "Even a tennis-court patch of native trees drops afternoon sidewalk temperature by 3°C and softens traffic acoustics.",
    meta: "Seedling · 2 days ago",
    x: 42,
    y: 42,
    w: 280,
    tint: "#FFFFFF",
    rotate: -1.2,
    accent: "#2E593F",
    kind: "note",
  },
  {
    id: "highlight",
    category: "Sources",
    title: "On cultivating slow attention",
    body: "“To pay attention is to make room for what arrives unannounced, not to conquer an agenda.”",
    meta: "Book clip · p. 88",
    x: 416,
    y: 28,
    w: 296,
    tint: "#F9F3DC",
    rotate: 1.0,
    accent: "#9C7A27",
    kind: "highlight",
  },
  {
    id: "voice",
    category: "Seedlings",
    title: "Morning walk memo",
    body: "00:42 · Note the rhythm of the cedar fence beside the creek — apply quieter pacing to the reading view.",
    meta: "Voice clip · 07:19 AM",
    x: 804,
    y: 46,
    w: 292,
    tint: "#FFFFFF",
    rotate: -0.8,
    accent: "#6B8E9B",
    kind: "audio",
  },
  {
    id: "essay",
    category: "Drafts",
    title: "Draft: Spaces that invite return",
    body: "Software feels alive when nothing demands immediate closure. Leave a soft bookmark and come back next week.",
    meta: "Draft · 640 words",
    x: 204,
    y: 296,
    w: 312,
    tint: "#FFFFFF",
    rotate: 0.6,
    accent: "#C47B5B",
    kind: "note",
  },
  {
    id: "palette",
    category: "Evergreen",
    title: "Autumn Moss & Clay Study",
    body: "Quiet paper temperatures calm long reading sessions better than sterile white.",
    meta: "Evergreen · Visual note",
    x: 626,
    y: 288,
    w: 292,
    tint: "#EEF3EA",
    rotate: -1.0,
    accent: "#2E593F",
    kind: "palette",
  },
];

const THREADS: Array<[string, string]> = [
  ["forests", "essay"],
  ["highlight", "essay"],
  ["essay", "palette"],
  ["voice", "palette"],
  ["highlight", "voice"],
];

const REFLECTION_DAYS = [
  {
    day: "Mon",
    prompt: "Which question stayed with you over the weekend?",
    resurfaced: "Slow architecture & sunlit rooms",
    noteAge: "Saved 11 months ago",
    excerpt:
      "Rooms designed for morning light naturally discourage hurry. Digital tools deserve the same softness.",
  },
  {
    day: "Tue",
    prompt: "Connect one reading highlight to a live project.",
    resurfaced: "The craft of generous margins",
    noteAge: "Saved 4 months ago",
    excerpt:
      "Empty space is not wasted room — it is where your eye pauses long enough to form its own opinion.",
  },
  {
    day: "Wed",
    prompt: "What half-formed note deserves two extra sentences?",
    resurfaced: "Field recordings from Kyoto",
    noteAge: "Saved 7 months ago",
    excerpt:
      "Rain on gravel paths turns silence into texture. Quiet apps shouldn't feel empty — they should feel warm.",
  },
  {
    day: "Thu",
    prompt: "Notice an idea you keep quoting from different books.",
    resurfaced: "Working in small reversible steps",
    noteAge: "Saved 1 year ago",
    excerpt:
      "Great gardens are pruned gently over seasons, never torn down and redesigned on a Monday morning.",
  },
  {
    day: "Fri",
    prompt: "Gather three seedlings ready to become an essay.",
    resurfaced: "Against infinite reading lists",
    noteAge: "Saved 9 months ago",
    excerpt:
      "Finish fewer articles. Stay with the three paragraphs that genuinely altered how you see the street.",
  },
];

function LeafMark({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="12" fill="#EBF0E7" />
      <path
        d="M8.5 18.5C9.5 12.2 13.8 8.4 19.8 8.2C19.6 14.3 15.8 18.4 9.5 19.4"
        fill="#2E593F"
      />
      <path
        d="M8.5 19.5C11.4 16.5 14.6 13.4 18.6 9.5"
        stroke="#F7F9F5"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Iteration4() {
  const [cards, setCards] = useState<CanvasCard[]>(INITIAL_CARDS);
  const [filter, setFilter] = useState<"All" | CardCategory>("All");
  const [frontId, setFrontId] = useState<string>("essay");
  const [activeDayIdx, setActiveDayIdx] = useState<number>(2);
  const [yearly, setYearly] = useState<boolean>(true);
  const boardRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  function handlePointerDown(
    event: React.PointerEvent<HTMLDivElement>,
    card: CanvasCard
  ) {
    setFrontId(card.id);
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      id: card.id,
      startX: event.clientX,
      startY: event.clientY,
      origX: card.x,
      origY: card.y,
    };
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    setCards((prev) =>
      prev.map((c) => {
        if (c.id !== drag.id) return c;
        const maxX = Math.max(20, rect.width - c.w - 16);
        const maxY = Math.max(20, rect.height - 210);
        return {
          ...c,
          x: Math.min(Math.max(12, drag.origX + dx), maxX),
          y: Math.min(Math.max(12, drag.origY + dy), maxY),
        };
      })
    );
  }

  function handlePointerUp() {
    dragRef.current = null;
  }

  const activeDay = REFLECTION_DAYS[activeDayIdx];

  return (
    <div className="min-h-screen bg-[#F7F9F5] text-[#1C2A21] font-garden-sans selection:bg-[#2E593F]/18 selection:text-[#1C2A21]">
      {/* Airy Header */}
      <header className="sticky top-0 z-30 border-b border-[#DCE3D6]/80 bg-[#F7F9F5]/88 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between px-6 md:px-10">
          <a href="#top" className="flex items-center gap-2.5">
            <LeafMark className="h-7 w-7" />
            <span className="font-garden-serif text-[22px] font-medium tracking-[-0.02em] text-[#1C2A21]">
              Cairn
            </span>
          </a>

          <nav className="hidden items-center gap-1 rounded-full border border-[#DCE3D6] bg-white/80 p-1 text-[13.5px] text-[#4E5F52] md:flex">
            {[
              { label: "Garden", href: "#garden" },
              { label: "Growth", href: "#growth" },
              { label: "Rituals", href: "#rituals" },
              { label: "Pricing", href: "#pricing" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full px-4 py-1.5 transition-colors hover:bg-[#EBF0E7] hover:text-[#1C2A21]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#pricing"
              className="hidden text-[13.5px] font-medium text-[#4E5F52] transition-colors hover:text-[#1C2A21] sm:inline"
            >
              Sign in
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center rounded-full bg-[#2E593F] px-5 py-2 text-[13.5px] font-medium text-[#F7F9F5] shadow-[0_8px_20px_-8px_rgba(46,89,63,0.45)] transition-colors hover:bg-[#234530]"
            >
              Plant a vault
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="pt-14 pb-16 md:pt-20 md:pb-24">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="mx-auto max-w-[820px] text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4DEC9] bg-[#EBF0E7] px-3.5 py-1 text-[12.5px] font-medium text-[#2E593F]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2E593F]" />
                A calmer second brain
              </span>

              <h1 className="mt-6 font-garden-serif text-[44px] leading-[1.08] font-normal tracking-[-0.025em] text-[#1C2A21] text-balance sm:text-[58px] md:text-[66px]">
                Let your half-formed thoughts{" "}
                <em className="italic text-[#2E593F]">take root</em> at their own
                pace.
              </h1>
              <p className="mx-auto mt-6 max-w-[540px] text-[17px] leading-[1.68] text-[#546458]">
                Not a rigid database. Not an overflowing inbox. Cairn is a sunlit
                spatial garden where reading clips, memos, and essays gently grow
                connections over time.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#pricing"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2E593F] px-6 py-3 text-[14.5px] font-medium text-white shadow-[0_12px_28px_-10px_rgba(46,89,63,0.42)] transition-all hover:bg-[#234530]"
                >
                  Start your garden free
                </a>
                <a
                  href="#rituals"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4DEC9] bg-white px-6 py-3 text-[14.5px] font-medium text-[#1C2A21] transition-colors hover:border-[#2E593F]/40 hover:bg-[#EBF0E7]/50"
                >
                  Explore weekly rituals
                </a>
              </div>
            </div>

            {/* Spatial Draggable Mind-Garden */}
            <div id="garden" className="mt-14">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(["All", "Seedlings", "Evergreen", "Sources", "Drafts"] as const).map(
                    (cat) => {
                      const active = filter === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setFilter(cat)}
                          className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                            active
                              ? "bg-[#2E593F] text-white"
                              : "border border-[#DCE3D6] bg-white text-[#546458] hover:border-[#2E593F]/40 hover:text-[#1C2A21]"
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    }
                  )}
                </div>
                <div className="flex items-center gap-3 text-[12px] text-[#617265]">
                  <span className="hidden sm:inline">Drag any card to rearrange threads</span>
                  <button
                    type="button"
                    onClick={() => setCards(INITIAL_CARDS)}
                    className="rounded-full border border-[#DCE3D6] bg-white px-3 py-1 font-mono text-[11px] text-[#4E5F52] transition-colors hover:border-[#2E593F]/40 hover:text-[#1C2A21]"
                  >
                    Reset canvas
                  </button>
                </div>
              </div>

              {/* Desktop Draggable Spatial Canvas */}
              <div
                ref={boardRef}
                className="garden-dots relative hidden h-[548px] w-full overflow-hidden rounded-[28px] border border-[#D8E0D1] bg-[#F2F5EE] shadow-[0_24px_60px_-32px_rgba(28,42,33,0.16)] xl:block"
              >
                {/* Live Curved SVG Connector Threads */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  {THREADS.map(([fromId, toId]) => {
                    const a = cards.find((c) => c.id === fromId);
                    const b = cards.find((c) => c.id === toId);
                    if (!a || !b) return null;
                    const ax = a.x + a.w / 2;
                    const ay = a.y + 72;
                    const bx = b.x + b.w / 2;
                    const by = b.y + 72;
                    const mx = (ax + bx) / 2;
                    const my = (ay + by) / 2 - 22;
                    const highlighted =
                      filter === "All" ||
                      filter === a.category ||
                      filter === b.category;
                    return (
                      <path
                        key={`${fromId}-${toId}`}
                        d={`M ${ax} ${ay} Q ${mx} ${my} ${bx} ${by}`}
                        fill="none"
                        stroke={highlighted ? "#2E593F" : "#A9B5A3"}
                        strokeWidth={highlighted ? 1.5 : 1}
                        strokeDasharray="4 5"
                        strokeOpacity={highlighted ? 0.36 : 0.16}
                      />
                    );
                  })}
                </svg>

                {cards.map((card) => {
                  const dimmed = filter !== "All" && filter !== card.category;
                  const isFront = frontId === card.id;
                  return (
                    <div
                      key={card.id}
                      onPointerDown={(e) => handlePointerDown(e, card)}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerCancel={handlePointerUp}
                      style={{
                        transform: `translate(${card.x}px, ${card.y}px) rotate(${card.rotate}deg)`,
                        width: card.w,
                        backgroundColor: card.tint,
                        zIndex: isFront ? 20 : 10,
                      }}
                      className={`absolute top-0 left-0 cursor-grab rounded-[20px] border p-5 select-none touch-none transition-shadow duration-150 active:cursor-grabbing ${
                        isFront
                          ? "border-[#2E593F]/30 shadow-[0_22px_45px_-20px_rgba(28,42,33,0.22)]"
                          : "border-[#DCE3D6] shadow-[0_12px_28px_-18px_rgba(28,42,33,0.16)]"
                      } ${dimmed ? "opacity-30" : "opacity-100"}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium"
                          style={{
                            color: card.accent,
                            backgroundColor: `${card.accent}14`,
                          }}
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: card.accent }}
                          />
                          {card.category}
                        </span>
                      </div>

                      <h3 className="mt-3 font-garden-serif text-[18px] leading-[1.25] font-medium text-[#1C2A21]">
                        {card.title}
                      </h3>

                      {card.kind === "audio" && (
                        <div className="mt-3 flex items-center gap-1" aria-hidden="true">
                          {[8, 16, 12, 22, 14, 24, 18, 10, 20, 15, 11, 17, 9, 14, 7].map(
                            (h, idx) => (
                              <span
                                key={idx}
                                className="w-1 rounded-full bg-[#6B8E9B]/65"
                                style={{ height: `${h}px` }}
                              />
                            )
                          )}
                        </div>
                      )}

                      {card.kind === "palette" && (
                        <div className="mt-3 flex gap-1.5" aria-hidden="true">
                          <span className="h-6 flex-1 rounded-md bg-[#2E593F]" />
                          <span className="h-6 flex-1 rounded-md bg-[#7D9B76]" />
                          <span className="h-6 flex-1 rounded-md bg-[#C47B5B]" />
                          <span className="h-6 flex-1 rounded-md bg-[#F4E8C1]" />
                        </div>
                      )}

                      <p className="mt-2.5 text-[13px] leading-[1.58] text-[#4E5F52]">
                        {card.body}
                      </p>
                      <p className="mt-3.5 font-mono text-[10px] text-[#78887B]">
                        {card.meta}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Mobile / Tablet Responsive Grid Fallback */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:hidden">
                {cards
                  .filter((c) => filter === "All" || c.category === filter)
                  .map((card) => (
                    <div
                      key={card.id}
                      style={{ backgroundColor: card.tint }}
                      className="rounded-[20px] border border-[#DCE3D6] p-5 shadow-[0_10px_24px_-16px_rgba(28,42,33,0.14)]"
                    >
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium"
                        style={{
                          color: card.accent,
                          backgroundColor: `${card.accent}14`,
                        }}
                      >
                        {card.category}
                      </span>
                      <h3 className="mt-3 font-garden-serif text-[19px] text-[#1C2A21]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4E5F52]">
                        {card.body}
                      </p>
                      <p className="mt-3 font-mono text-[10px] text-[#78887B]">
                        {card.meta}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </section>

        {/* Three-Stage Growth Metaphor */}
        <section
          id="growth"
          className="border-y border-[#DCE3D6] bg-white py-20 md:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="mx-auto max-w-[620px] text-center">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#2E593F] uppercase">
                How ideas mature
              </p>
              <h2 className="mt-3 font-garden-serif text-[36px] leading-[1.14] font-normal tracking-[-0.02em] text-[#1C2A21] sm:text-[44px]">
                Good thinking needs room to compost quietly.
              </h2>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {[
                {
                  stage: "01 · Seedling",
                  title: "Catch the passing spark",
                  body: "Voice snippets, screenshots, and unedited margin notes land gently with zero pressure to categorize right away.",
                  accent: "#C47B5B",
                  svg: (
                    <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
                      <circle cx="32" cy="32" r="28" fill="#FAF0EA" />
                      <path d="M32 46V31" stroke="#2E593F" strokeWidth="2.2" strokeLinecap="round" />
                      <path d="M32 33C26 33 22 28 22 22C28 22 32 27 32 33Z" fill="#C47B5B" />
                      <path d="M32 36C37 36 41 32 41 27C36 27 32 31 32 36Z" fill="#2E593F" />
                    </svg>
                  ),
                },
                {
                  stage: "02 · Budding",
                  title: "Arrange beside neighbors",
                  body: "Pull related fragments onto a shared canvas. Soft thread lines reveal unexpected bridges across months of reading.",
                  accent: "#6B8E9B",
                  svg: (
                    <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
                      <circle cx="32" cy="32" r="28" fill="#EDF3F5" />
                      <path d="M32 48V24" stroke="#2E593F" strokeWidth="2.2" strokeLinecap="round" />
                      <circle cx="32" cy="21" r="6" fill="#6B8E9B" />
                      <path d="M32 38C25 38 20 33 20 27C27 27 32 32 32 38Z" fill="#7D9B76" />
                      <path d="M32 34C39 34 44 29 44 23C37 23 32 28 32 34Z" fill="#2E593F" />
                    </svg>
                  ),
                },
                {
                  stage: "03 · Evergreen",
                  title: "Return & harvest essays",
                  body: "Mature thoughts become clear, cited building blocks ready to share as talks, books, or thoughtful letters.",
                  accent: "#2E593F",
                  svg: (
                    <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
                      <circle cx="32" cy="32" r="28" fill="#EBF0E7" />
                      <path d="M32 48V26" stroke="#2E593F" strokeWidth="2.4" strokeLinecap="round" />
                      <circle cx="32" cy="22" r="9" fill="#2E593F" />
                      <circle cx="22" cy="31" r="6" fill="#5D8268" />
                      <circle cx="42" cy="31" r="6" fill="#5D8268" />
                    </svg>
                  ),
                },
              ].map((step) => (
                <div
                  key={step.stage}
                  className="rounded-[26px] border border-[#DCE3D6] bg-[#F7F9F5] p-8"
                >
                  {step.svg}
                  <p
                    className="mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.12em]"
                    style={{ color: step.accent }}
                  >
                    {step.stage}
                  </p>
                  <h3 className="mt-2.5 font-garden-serif text-[25px] leading-[1.2] text-[#1C2A21]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.68] text-[#546458]">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Weekly Reflection Ritual Band */}
        <section
          id="rituals"
          className="border-b border-[#DCE3D6] bg-[#EBF0E7] py-20 md:py-24"
        >
          <div className="mx-auto max-w-[1160px] px-6 md:px-10">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#2E593F] uppercase">
                  Weekly rhythm
                </p>
                <h2 className="mt-3 font-garden-serif text-[36px] leading-[1.12] font-normal text-[#1C2A21]">
                  A gentle five-minute walk through your own past.
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.7] text-[#4E5F52]">
                  Every morning Cairn quietly sets one prompt and one forgotten
                  note beside a blank page. Step through the week to feel the pace.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {REFLECTION_DAYS.map((d, idx) => (
                    <button
                      key={d.day}
                      type="button"
                      onClick={() => setActiveDayIdx(idx)}
                      className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                        activeDayIdx === idx
                          ? "bg-[#2E593F] text-white shadow-[0_8px_18px_-8px_rgba(46,89,63,0.4)]"
                          : "border border-[#CED8C7] bg-white/80 text-[#4E5F52] hover:bg-white"
                      }`}
                    >
                      {d.day}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-[28px] border border-[#D4DEC9] bg-white p-8 shadow-[0_24px_60px_-30px_rgba(28,42,33,0.16)] sm:p-10">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7ECE2] pb-4">
                    <span className="font-mono text-[11px] text-[#2E593F] uppercase">
                      {activeDay.day} · Morning Prompt
                    </span>
                    <span className="rounded-full bg-[#F4E8C1] px-3 py-0.5 font-mono text-[10.5px] text-[#7D6220]">
                      {activeDay.noteAge}
                    </span>
                  </div>

                  <p className="mt-6 font-garden-serif text-[26px] leading-[1.28] italic text-[#1C2A21] sm:text-[30px]">
                    “{activeDay.prompt}”
                  </p>

                  <div className="mt-7 rounded-[20px] border border-[#E2E8DC] bg-[#F7F9F5] p-6">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#6B8E9B] uppercase">
                      Resurfaced from your garden
                    </p>
                    <h3 className="mt-2 font-garden-serif text-[20px] text-[#1C2A21]">
                      {activeDay.resurfaced}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.65] text-[#546458]">
                      {activeDay.excerpt}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Friendly Comparison */}
        <section className="bg-[#F7F9F5] py-20">
          <div className="mx-auto max-w-[1040px] px-6 md:px-10">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[26px] border border-[#E4E0D8] bg-[#FAF8F4] p-8">
                <p className="font-mono text-[11px] tracking-[0.12em] text-[#9C7A68] uppercase">
                  What we left behind
                </p>
                <ul className="mt-5 space-y-3.5 text-[15px] text-[#6A625B]">
                  <li>· Red badge counters and unread anxiety</li>
                  <li>· Nested folders pretending life is neat</li>
                  <li>· AI summaries replacing your own voice</li>
                  <li>· Proprietary databases locked in the cloud</li>
                </ul>
              </div>
              <div className="rounded-[26px] border border-[#C9D8C3] bg-[#FFFFFF] p-8 shadow-[0_18px_40px_-28px_rgba(46,89,63,0.18)]">
                <p className="font-mono text-[11px] tracking-[0.12em] text-[#2E593F] uppercase">
                  What grows in Cairn
                </p>
                <ul className="mt-5 space-y-3.5 text-[15px] text-[#2A3C30]">
                  <li>· Soft dot-grid spaces for side-by-side thought</li>
                  <li>· Gentle threads connecting ideas across years</li>
                  <li>· Plain local Markdown you keep forever</li>
                  <li>· Peaceful morning resurfacing with zero streaks</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Warm Pricing */}
        <section
          id="pricing"
          className="border-t border-[#DCE3D6] bg-white py-20 md:py-28"
        >
          <div className="mx-auto max-w-[960px] px-6 md:px-10">
            <div className="text-center">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#2E593F] uppercase">
                Pricing
              </p>
              <h2 className="mt-3 font-garden-serif text-[38px] leading-[1.12] font-normal text-[#1C2A21]">
                Grow slowly, pay simply.
              </h2>

              <div className="mt-6 inline-flex items-center gap-1 rounded-full border border-[#DCE3D6] bg-[#F7F9F5] p-1">
                <button
                  type="button"
                  onClick={() => setYearly(false)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                    !yearly ? "bg-white text-[#1C2A21] shadow-sm" : "text-[#5C6E60]"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setYearly(true)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                    yearly ? "bg-[#2E593F] text-white" : "text-[#5C6E60]"
                  }`}
                >
                  Yearly · Save 20%
                </button>
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="flex flex-col justify-between rounded-[28px] border border-[#DCE3D6] bg-[#F7F9F5] p-8 sm:p-10">
                <div>
                  <h3 className="font-garden-serif text-[28px] text-[#1C2A21]">
                    Wanderer
                  </h3>
                  <p className="mt-1 text-[14px] text-[#546458]">
                    For a quiet local garden on one desk.
                  </p>
                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-garden-serif text-[52px] leading-none text-[#1C2A21]">
                      $0
                    </span>
                    <span className="text-[14px] text-[#68796B]">always free</span>
                  </div>
                  <ul className="mt-7 space-y-3 border-t border-[#DCE3D6] pt-6 text-[14.5px] text-[#3B4E40]">
                    <li>Unlimited spatial canvases &amp; notes</li>
                    <li>Local plain-Markdown storage</li>
                    <li>Weekly morning reflection prompts</li>
                  </ul>
                </div>
                <button
                  type="button"
                  className="mt-9 w-full rounded-full border border-[#2E593F]/30 bg-white py-3 text-[14px] font-medium text-[#2E593F] transition-colors hover:bg-[#EBF0E7]"
                >
                  Download free
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-[28px] border border-[#2E593F]/30 bg-[#EBF0E7] p-8 shadow-[0_22px_50px_-28px_rgba(46,89,63,0.22)] sm:p-10">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-garden-serif text-[28px] text-[#1C2A21]">
                      Gardener
                    </h3>
                    <span className="rounded-full bg-[#2E593F] px-3 py-0.5 font-mono text-[10px] text-white uppercase">
                      Most loved
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-[#4E5F52]">
                    Sync your garden everywhere with encrypted calm.
                  </p>
                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-garden-serif text-[52px] leading-none text-[#1C2A21]">
                      ${yearly ? "8" : "10"}
                    </span>
                    <span className="text-[14px] text-[#5C6E60]">
                      / month {yearly ? "(billed yearly)" : ""}
                    </span>
                  </div>
                  <ul className="mt-7 space-y-3 border-t border-[#CED8C7] pt-6 text-[14.5px] text-[#2A3C30]">
                    <li>Everything in Wanderer</li>
                    <li>End-to-end encrypted mobile &amp; desktop sync</li>
                    <li>Audio memo transcription &amp; photo clips</li>
                    <li>Shareable digital garden pages</li>
                  </ul>
                </div>
                <button
                  type="button"
                  className="mt-9 w-full rounded-full bg-[#2E593F] py-3 text-[14px] font-medium text-white shadow-[0_12px_24px_-10px_rgba(46,89,63,0.45)] transition-colors hover:bg-[#234530]"
                >
                  Begin 30-day free trial
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Peaceful Footer */}
      <footer className="border-t border-[#DCE3D6] bg-[#F7F9F5] pt-14 pb-24">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-6 md:px-10">
          <div className="flex items-center gap-2.5">
            <LeafMark className="h-6 w-6" />
            <span className="font-garden-serif text-[19px] text-[#1C2A21]">
              Cairn
            </span>
            <span className="text-[13px] text-[#68796B]">
              · Edition 04 — Botanical Studio
            </span>
          </div>
          <div className="flex items-center gap-6 text-[13px] text-[#5C6E60]">
            <a href="#garden" className="hover:text-[#1C2A21]">
              Garden
            </a>
            <a href="#rituals" className="hover:text-[#1C2A21]">
              Rituals
            </a>
            <span>© 2026 Cairn</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
