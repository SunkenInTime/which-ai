"use client";

import { useMemo, useRef, useState } from "react";

type DeskCard = {
  id: string;
  folder: string;
  title: string;
  shortLabel: string;
  updated: string;
  excerpt: string;
  highlight?: string;
  links: string[];
  tabColor: string;
  desktopPos: { x: number; y: number; r: number };
};

const DESK_CARDS: DeskCard[] = [
  {
    id: "daylighting",
    folder: "Architecture",
    title: "North-facing studio daylighting",
    shortLabel: "Daylighting",
    updated: "Oct 14",
    excerpt:
      "Consistent diffused light comes from tall vertical openings rather than wide horizontal ribbons. Pair pale lime plaster with deep matte window reveals to soften midday glare across the drafting table.",
    highlight: "tall vertical openings",
    links: ["acoustics", "library-visit"],
    tabColor: "#1B3B8C",
    desktopPos: { x: 10, y: 12, r: -1.4 },
  },
  {
    id: "sourdough",
    folder: "Kitchen",
    title: "Country loaf hydration at 74%",
    shortLabel: "Sourdough",
    updated: "Oct 18",
    excerpt:
      "When kitchen air drops below 20°C, bump bulk fermentation by 45 minutes and warm the mixing water to 27°C. Two coil folds after the first hour held the crumb open without tearing the skin.",
    highlight: "warm the mixing water to 27°C",
    links: ["leguin"],
    tabColor: "#4E7A66",
    desktopPos: { x: 312, y: 16, r: 1.5 },
  },
  {
    id: "leguin",
    folder: "Reading",
    title: "Notes from Carrier Bag Theory",
    shortLabel: "Le Guin",
    updated: "Oct 11",
    excerpt:
      "Le Guin reframes the earliest human tool not as a spear for conquest, but a vessel for gathering oats, berries, and stories. Good note systems behave like baskets where fragments sit beside each other.",
    highlight: "behave like baskets",
    links: ["daylighting", "library-visit", "sourdough"],
    tabColor: "#D19D1E",
    desktopPos: { x: 18, y: 196, r: 1.0 },
  },
  {
    id: "library-visit",
    folder: "Field notes",
    title: "Reading room tables in Helsinki",
    shortLabel: "Helsinki",
    updated: "Sep 17",
    excerpt:
      "Every long oak table holds four brass lamps and low bookshelves that frame sightlines without closing off the room. Strangers sit quietly side by side because the ceiling swallows footstep noise.",
    highlight: "frame sightlines without closing off",
    links: ["daylighting", "leguin", "acoustics"],
    tabColor: "#4E7A66",
    desktopPos: { x: 310, y: 194, r: -1.1 },
  },
  {
    id: "acoustics",
    folder: "Architecture",
    title: "Felt baffles and low echo",
    shortLabel: "Acoustics",
    updated: "Sep 29",
    excerpt:
      "Hardwood desks bounce voice frequencies back at the speaker. A wool rug underfoot plus a pinboard of cotton paper softens harsh room reflections faster than foam panels glued behind the monitor.",
    highlight: "pinboard of cotton paper",
    links: ["daylighting", "library-visit"],
    tabColor: "#1B3B8C",
    desktopPos: { x: 164, y: 102, r: 0.4 },
  },
];

const SEARCH_CORPUS = [
  {
    id: "s1",
    title: "North-facing studio daylighting",
    shelf: "Architecture",
    date: "Oct 14",
    body: "Tall vertical openings keep northern daylight even across drafting paper without harsh contrast lines.",
  },
  {
    id: "s2",
    title: "Country loaf hydration at 74%",
    shelf: "Kitchen",
    date: "Oct 18",
    body: "Sourdough responds better to water temperature than extra yeast. Hold dough around 26°C through the first fold.",
  },
  {
    id: "s3",
    title: "Notes from Carrier Bag Theory",
    shelf: "Reading",
    date: "Oct 11",
    body: "Ursula K. Le Guin argues that stories—and note archives—work best as woven vessels holding quiet details together.",
  },
  {
    id: "s4",
    title: "Weekend trip to Ghent",
    shelf: "Travel",
    date: "Aug 24",
    body: "Early espresso near the canal, paper shop off Veldstraat, and three sketches of sunlit brick gables before noon.",
  },
  {
    id: "s5",
    title: "Designing calm search latency",
    shelf: "Work",
    date: "Oct 05",
    body: "Local indexing under 12 milliseconds changes how you think. You stop filing notes because recall beats sorting.",
  },
];

function renderHighlighted(text: string, query: string) {
  if (!query.trim()) return text;
  const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return parts.map((part, idx) =>
    part.toLowerCase() === query.trim().toLowerCase() ? (
      <mark
        key={idx}
        className="rounded-[2px] bg-[#F4D35E] px-0.5 text-[#16202E]"
      >
        {part}
      </mark>
    ) : (
      part
    )
  );
}

function renderCardExcerpt(excerpt: string, highlight?: string) {
  if (!highlight) return excerpt;
  const idx = excerpt.indexOf(highlight);
  if (idx === -1) return excerpt;
  return (
    <>
      {excerpt.slice(0, idx)}
      <mark className="rounded-[2px] bg-[#F4D35E]/90 px-1 py-0.5 text-[#16202E]">
        {highlight}
      </mark>
      {excerpt.slice(idx + highlight.length)}
    </>
  );
}

export function DraftingDesk() {
  const [activeId, setActiveId] = useState<string>("library-visit");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [scratchTitle, setScratchTitle] = useState<string>(
    "Notes on morning walks"
  );
  const [scratchBody, setScratchBody] = useState<string>(
    "Leaves damp along the brick wall by the park gate. Remind myself to sketch the corner window once the ivy clears. Links well with [[daylighting]] and [[library-visit]]."
  );
  const [savedNotice, setSavedNotice] = useState(false);
  const scratchRef = useRef<HTMLTextAreaElement>(null);

  const activeCard =
    DESK_CARDS.find((card) => card.id === activeId) ?? DESK_CARDS[0];

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SEARCH_CORPUS;
    return SEARCH_CORPUS.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q) ||
        n.shelf.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  function focusScratchpad() {
    scratchRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => scratchRef.current?.focus(), 350);
  }

  function handleSaveScratch() {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  }

  return (
    <div className="min-h-screen bg-[#F3F5F2] text-[#16202E]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#D2DBD3] bg-[#F3F5F2]/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#1B3B8C]"
            aria-label="Margin home"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="2.5"
                stroke="#1B3B8C"
                strokeWidth="2"
              />
              <line
                x1="9"
                y1="3"
                x2="9"
                y2="21"
                stroke="#1B3B8C"
                strokeWidth="2"
              />
              <line
                x1="12.5"
                y1="9"
                x2="17.5"
                y2="9"
                stroke="#1B3B8C"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <line
                x1="12.5"
                y1="13"
                x2="16.5"
                y2="13"
                stroke="#1B3B8C"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-[19px] font-bold tracking-[-0.02em] text-[#16202E]">
              Margin
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 text-[14.5px] font-medium text-[#364454] md:flex"
          >
            <a href="#workflow" className="transition-colors hover:text-[#1B3B8C]">
              How it works
            </a>
            <a href="#search" className="transition-colors hover:text-[#1B3B8C]">
              Search
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#1B3B8C]">
              Pricing
            </a>
          </nav>

          <button
            type="button"
            onClick={focusScratchpad}
            className="rounded-md bg-[#1B3B8C] px-4 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[#142D6B]"
          >
            Open a blank note
          </button>
        </div>
      </header>

      {/* Hero: Asymmetric Drafting Desk */}
      <main id="top">
        <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pt-12 pb-16 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pt-16 lg:pb-24">
          <div className="lg:col-span-5">
            <h1 className="text-[clamp(2.5rem,5vw,3.95rem)] font-bold leading-[1.03] tracking-[-0.032em] text-[#1B3B8C]">
              Keep every stray thought within reach.
            </h1>
            <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.58] text-[#2F3E4F]">
              Margin is a plain-text second brain built like a crisp index-card
              desk. Capture fragments quickly, connect related notes by typing,
              and pull any idea forward months later without digging through
              nested folders.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={focusScratchpad}
                className="rounded-md bg-[#1B3B8C] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#142D6B]"
              >
                Open a blank note
              </button>
              <a
                href="#search"
                className="rounded-md border border-[#A6B5A8] bg-white px-5 py-3 text-[15px] font-medium text-[#16202E] transition-colors hover:border-[#1B3B8C] hover:text-[#1B3B8C]"
              >
                Try instant search
              </a>
            </div>
            <p className="mt-6 text-[13.5px] text-[#516070]">
              Runs offline on macOS, Windows, Linux, and the web. Your files
              stay readable Markdown on your own drive.
            </p>
          </div>

          {/* Interactive Index-Card Desk */}
          <div className="lg:col-span-7">
            <div
              className="relative overflow-hidden rounded-xl border border-[#CBD5CC] bg-[#E8EDE8] p-4 sm:p-6"
              style={{
                backgroundImage:
                  "radial-gradient(#B5C2B7 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#415160]">
                <span className="font-medium text-[#16202E]">
                  Interactive desk: select a card to inspect links
                </span>
                <span className="rounded-sm bg-[#F4D35E]/80 px-2 py-0.5 font-medium text-[#16202E]">
                  {(() => {
                    const count = activeCard.links.filter((targetId) =>
                      DESK_CARDS.slice(0, 4).some((c) => c.id === targetId)
                    ).length;
                    return `${count} ${count === 1 ? "linked card" : "linked cards"}`;
                  })()}
                </span>
              </div>

              {/* Desktop spatial layout: spacious 2x2 constellation + crisp threads */}
              <div className="relative hidden h-[286px] w-full sm:block">
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 560 286"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {DESK_CARDS.slice(0, 4).map((card, i) =>
                    card.links.map((targetId) => {
                      const targetIndex = DESK_CARDS.slice(0, 4).findIndex(
                        (c) => c.id === targetId
                      );
                      if (targetIndex === -1 || i > targetIndex) return null;
                      const target = DESK_CARDS[targetIndex];
                      const coords = [
                        { x: 122, y: 60 },
                        { x: 438, y: 62 },
                        { x: 122, y: 214 },
                        { x: 438, y: 212 },
                      ];
                      const p1 = coords[i];
                      const p2 = coords[targetIndex];
                      const isConnected =
                        card.id === activeId || target.id === activeId;
                      const mx = (p1.x + p2.x) / 2;
                      const my = (p1.y + p2.y) / 2 - 14;
                      return (
                        <path
                          key={`${card.id}-${target.id}`}
                          d={`M ${p1.x} ${p1.y} Q ${mx} ${my} ${p2.x} ${p2.y}`}
                          fill="none"
                          stroke={isConnected ? "#1B3B8C" : "#97A89A"}
                          strokeWidth={isConnected ? 2.5 : 1.4}
                          strokeDasharray={isConnected ? undefined : "4 4"}
                          opacity={isConnected ? 0.95 : 0.65}
                        />
                      );
                    })
                  )}
                </svg>

                {DESK_CARDS.slice(0, 4).map((card, i) => {
                  const isActive = card.id === activeId;
                  const isLinked = activeCard.links.includes(card.id);
                  const pos = [
                    "left-2 top-3",
                    "right-2 top-3",
                    "left-2 bottom-3",
                    "right-2 bottom-3",
                  ][i];
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setActiveId(card.id)}
                      className={`absolute ${pos} w-[42%] rounded-[4px] border bg-white text-left transition-all duration-200 ${
                        isActive
                          ? "z-30 border-[#1B3B8C] shadow-[0_12px_24px_rgba(22,32,46,0.16)]"
                          : isLinked
                            ? "z-20 border-[#6F84B5] shadow-[0_6px_14px_rgba(22,32,46,0.09)]"
                            : "z-10 border-[#C6D0C7] opacity-90 shadow-[0_3px_8px_rgba(22,32,46,0.05)] hover:opacity-100"
                      }`}
                      style={{
                        transform: isActive
                          ? "rotate(0deg)"
                          : `rotate(${card.desktopPos.r}deg)`,
                      }}
                    >
                      <span
                        className="block h-1.5 w-full rounded-t-[3px]"
                        style={{ backgroundColor: card.tabColor }}
                        aria-hidden="true"
                      />
                      <span className="block px-3.5 py-2.5">
                        <span className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#546372]">
                          <span>{card.folder}</span>
                          <span className="tabular-nums">{card.updated}</span>
                        </span>
                        <span className="mt-1 block text-[14.5px] font-semibold leading-snug text-[#16202E]">
                          {card.title}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Card Full Preview Sheet */}
              <div className="mt-2 hidden rounded-[4px] border border-[#1B3B8C] bg-white shadow-[0_10px_24px_rgba(22,32,46,0.1)] sm:block">
                <span
                  className="block h-1.5 w-full rounded-t-[3px]"
                  style={{ backgroundColor: activeCard.tabColor }}
                  aria-hidden="true"
                />
                <div className="px-5 py-4">
                  <div className="flex items-center justify-between gap-2 text-[12px] font-medium text-[#546372]">
                    <span>{activeCard.folder}</span>
                    <span className="tabular-nums">{activeCard.updated}</span>
                  </div>
                  <h2 className="mt-1 text-[17.5px] font-semibold text-[#16202E]">
                    {activeCard.title}
                  </h2>
                  <p
                    className="mt-2 text-[14.5px] leading-[1.6] text-[#2F3F50]"
                    style={{
                      fontFamily: "var(--font-plex-serif), Georgia, serif",
                    }}
                  >
                    {renderCardExcerpt(activeCard.excerpt, activeCard.highlight)}
                  </p>
                </div>
              </div>

              {/* Mobile card picker */}
              <div className="flex flex-col gap-3 sm:hidden">
                <div className="flex flex-wrap gap-1.5">
                  {DESK_CARDS.slice(0, 4).map((card) => (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setActiveId(card.id)}
                      className={`rounded-sm border px-2.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                        card.id === activeId
                          ? "border-[#1B3B8C] bg-[#1B3B8C] text-white"
                          : "border-[#C2CCC3] bg-white text-[#223040]"
                      }`}
                    >
                      {card.shortLabel}
                    </button>
                  ))}
                </div>
                <div className="rounded-[4px] border border-[#1B3B8C] bg-white shadow-[0_8px_18px_rgba(22,32,46,0.1)]">
                  <span
                    className="block h-1.5 w-full rounded-t-[3px]"
                    style={{ backgroundColor: activeCard.tabColor }}
                  />
                  <div className="p-4">
                    <div className="flex items-center justify-between text-[12px] text-[#546372]">
                      <span>{activeCard.folder}</span>
                      <span>{activeCard.updated}</span>
                    </div>
                    <h2 className="mt-1 text-[16px] font-semibold text-[#16202E]">
                      {activeCard.title}
                    </h2>
                    <p
                      className="mt-2 text-[14px] leading-[1.6] text-[#334353]"
                      style={{ fontFamily: "var(--font-plex-serif), Georgia, serif" }}
                    >
                      {renderCardExcerpt(activeCard.excerpt, activeCard.highlight)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom active card detail strip */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#C4CFC5] pt-3 text-[13px] text-[#2F3E4F]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[#16202E]">
                    Connected to:
                  </span>
                  {activeCard.links
                    .filter((targetId) =>
                      DESK_CARDS.slice(0, 4).some((c) => c.id === targetId)
                    )
                    .map((targetId) => {
                      const target = DESK_CARDS.find((c) => c.id === targetId);
                      if (!target) return null;
                      return (
                        <button
                          key={target.id}
                          type="button"
                          onClick={() => setActiveId(target.id)}
                          className="rounded-sm bg-white px-2 py-0.5 text-[12.5px] font-medium text-[#1B3B8C] underline decoration-[#1B3B8C]/40 underline-offset-2 hover:bg-[#F4D35E]/50 hover:text-[#16202E]"
                        >
                          {target.title}
                        </button>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Horizontal workflow band */}
        <section
          id="workflow"
          className="border-y border-[#CBD5CC] bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <h2 className="max-w-[20ch] text-[clamp(1.85rem,3.4vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#16202E]">
              Built for people who keep years of notes, not just this week.
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[#D6DFD7] pt-10 md:grid-cols-3 md:gap-8">
              <div className="md:border-r md:border-[#D6DFD7] md:pr-8">
                <h3 className="text-[19px] font-semibold text-[#1B3B8C]">
                  Drop anything on a blank card
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.62] text-[#334353]">
                  Start typing before you decide where it belongs. Save PDF
                  highlights, voice transcripts, screenshots, or half-formed
                  drafts in one daily stream.
                </p>
              </div>
              <div className="md:border-r md:border-[#D6DFD7] md:pr-8">
                <h3 className="text-[19px] font-semibold text-[#1B3B8C]">
                  Tie ideas together as you write
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.62] text-[#334353]">
                  Mention another note inside brackets and Margin draws the
                  backlink automatically. When you revisit a book quote in six
                  months, every draft that cited it waits underneath.
                </p>
              </div>
              <div>
                <h3 className="text-[19px] font-semibold text-[#1B3B8C]">
                  Keep plain files you actually own
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.62] text-[#334353]">
                  Every card is stored as a normal Markdown file on disk. Read
                  your archive with any editor, check it into Git, or keep it
                  working completely offline.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Live Scratch Card + Instant Search Split */}
        <section id="search" className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Live editable scratch note */}
            <div className="lg:col-span-5">
              <h2 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#16202E]">
                Try writing a card right here
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#3F4F60]">
                Nothing leaves your browser. Test how plain text and inline
                links feel on uncoated card stock.
              </p>

              <div className="mt-6 rounded-[6px] border border-[#1B3B8C]/40 bg-white shadow-[0_12px_28px_rgba(22,32,46,0.08)]">
                <div className="flex items-center justify-between border-b border-[#DFE6E0] px-4 py-2.5 text-[12.5px] text-[#516170]">
                  <span>Draft card</span>
                  <span className="font-mono text-[11.5px] text-[#1B3B8C]">
                    morning-walks.md
                  </span>
                </div>
                <div className="p-4">
                  <input
                    type="text"
                    value={scratchTitle}
                    onChange={(e) => setScratchTitle(e.target.value)}
                    aria-label="Note title"
                    className="w-full border-0 bg-transparent text-[19px] font-semibold text-[#16202E] outline-none placeholder:text-[#8694A2]"
                    placeholder="Untitled note"
                  />
                  <textarea
                    ref={scratchRef}
                    rows={5}
                    value={scratchBody}
                    onChange={(e) => setScratchBody(e.target.value)}
                    aria-label="Note body"
                    className="mt-3 w-full resize-none border-0 bg-transparent text-[15.5px] leading-[1.68] text-[#283747] outline-none"
                    style={{ fontFamily: "var(--font-plex-serif), Georgia, serif" }}
                  />
                  <div className="mt-4 flex items-center justify-between border-t border-[#E4EBE5] pt-3">
                    <span className="text-[12.5px] text-[#596877] tabular-nums">
                      {scratchBody.trim().split(/\s+/).filter(Boolean).length}{" "}
                      words
                    </span>
                    <button
                      type="button"
                      onClick={handleSaveScratch}
                      className="rounded-md bg-[#1B3B8C] px-3.5 py-1.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#142D6B]"
                    >
                      {savedNotice ? "Saved to desk" : "Save card"}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Instant Search */}
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#16202E]">
                Recall beats filing
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#3F4F60]">
                Search across titles, shelves, and note paragraphs as fast as
                you type. Try clicking a prompt below.
              </p>

              <div className="mt-6 rounded-[6px] border border-[#BAC6BB] bg-white p-4">
                <div className="flex items-center gap-3 border-b border-[#D9E2DA] pb-3">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 text-[#1B3B8C]"
                  >
                    <circle
                      cx="11"
                      cy="11"
                      r="7"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M16.5 16.5L21 21"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search notes, books, or dates..."
                    aria-label="Search sample notes"
                    className="w-full bg-transparent text-[15.5px] text-[#16202E] outline-none placeholder:text-[#788796]"
                  />
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {["daylight", "sourdough", "Le Guin", "Ghent"].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setSearchQuery(term)}
                      className={`rounded-sm px-2.5 py-1 text-[12.5px] font-medium transition-colors ${
                        searchQuery.toLowerCase() === term.toLowerCase()
                          ? "bg-[#F4D35E] text-[#16202E]"
                          : "bg-[#EFF3EF] text-[#334353] hover:bg-[#E1E8E2]"
                      }`}
                    >
                      {term}
                    </button>
                  ))}
                </div>

                <div className="mt-4 divide-y divide-[#E4EBE5]">
                  {filteredNotes.length === 0 ? (
                    <p className="py-6 text-[14.5px] text-[#516070]">
                      No sample cards match &ldquo;{searchQuery}&rdquo;. Try
                      searching for daylight, sourdough, or Ghent.
                    </p>
                  ) : (
                    filteredNotes.map((note) => (
                      <article key={note.id} className="py-3.5">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="text-[15.5px] font-semibold text-[#1B3B8C]">
                            {renderHighlighted(note.title, searchQuery)}
                          </h3>
                          <span className="shrink-0 text-[12.5px] text-[#5C6B79]">
                            {note.shelf} {note.date}
                          </span>
                        </div>
                        <p
                          className="mt-1 text-[14px] leading-[1.58] text-[#304050]"
                          style={{
                            fontFamily: "var(--font-plex-serif), Georgia, serif",
                          }}
                        >
                          {renderHighlighted(note.body, searchQuery)}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          className="border-t border-[#CBD5CC] bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="text-[clamp(1.8rem,3vw,2.4rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#16202E]">
                  Honest pricing for a long-term archive
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.6] text-[#3D4C5C]">
                  Use the local desktop app free forever. Pay only if you want
                  end-to-end encrypted sync between your phone and computer.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
                <div className="border-t-2 border-[#16202E] pt-6">
                  <h3 className="text-[20px] font-semibold text-[#16202E]">
                    Personal desk
                  </h3>
                  <p className="mt-2 text-[32px] font-bold tracking-[-0.02em] text-[#16202E]">
                    Free
                  </p>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#435262]">
                    Unlimited local Markdown notes, instant offline search,
                    backlinks, and PDF highlights on desktop.
                  </p>
                  <button
                    type="button"
                    className="mt-6 rounded-md border border-[#16202E] px-4 py-2.5 text-[14.5px] font-semibold text-[#16202E] transition-colors hover:bg-[#16202E] hover:text-white"
                  >
                    Download for macOS
                  </button>
                </div>

                <div className="border-t-2 border-[#1B3B8C] pt-6">
                  <h3 className="text-[20px] font-semibold text-[#1B3B8C]">
                    Desk plus Sync
                  </h3>
                  <p className="mt-2 text-[32px] font-bold tracking-[-0.02em] text-[#1B3B8C] tabular-nums">
                    $6{" "}
                    <span className="text-[15px] font-medium text-[#4D5D6E]">
                      per month
                    </span>
                  </p>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#435262]">
                    Encrypted sync across iOS, Android, web, and desktop, plus
                    version history and email-to-note capture.
                  </p>
                  <button
                    type="button"
                    className="mt-6 rounded-md bg-[#1B3B8C] px-4 py-2.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#142D6B]"
                  >
                    Start syncing
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#CBD5CC] bg-[#F3F5F2] py-12 pb-24">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 text-[14px] text-[#4A5968] sm:flex-row sm:items-center lg:px-10">
          <div>
            <span className="font-bold text-[#16202E]">Margin</span>
            <span className="ml-3">Notes that wait quietly until you need them.</span>
          </div>
          <div className="flex flex-wrap gap-6">
            <a href="#workflow" className="hover:text-[#1B3B8C]">
              How it works
            </a>
            <a href="#search" className="hover:text-[#1B3B8C]">
              Search
            </a>
            <a href="#pricing" className="hover:text-[#1B3B8C]">
              Pricing
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
