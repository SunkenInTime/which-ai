"use client";

import { useState } from "react";

interface SlipCard {
  id: string;
  code: string;
  title: string;
  folder: string;
  date: string;
  excerpt: string;
  marginNote: string;
  tags: string[];
  links: { targetId: string; label: string }[];
  citedBy: number;
}

const SLIP_CARDS: SlipCard[] = [
  {
    id: "slow-reading",
    code: "04.12.a",
    title: "Notes outlive the mood in which they were written",
    folder: "Reading / Memory",
    date: "14 Oct 2026",
    excerpt:
      "A highlight saved inside a PDF stays frozen inside that author's argument. The moment you rewrite it in your own hand on a separate card, it joins your own conversation — ready to collide with something you read three winters later.",
    marginNote:
      "Pair with Seneca's Epistles II on digesting one author thoroughly rather than skimming twenty.",
    tags: ["synthesis", "commonplace", "writing"],
    links: [
      { targetId: "slip-box", label: "04.12.b — Slip-box branching" },
      { targetId: "distributed-memory", label: "07.03.a — Externalized recall" },
    ],
    citedBy: 9,
  },
  {
    id: "slip-box",
    code: "04.12.b",
    title: "Numbering ideas so they grow sideways, never taller",
    folder: "Systems / Archive",
    date: "22 Oct 2026",
    excerpt:
      "Folders ask where a thought belongs before you know what it will become. Branching addresses let an unexpected counter-argument sit directly beside the claim it questions, keeping friction visible instead of burying it inside 'Misc.'",
    marginNote:
      "Luhmann kept roughly 90,000 cards without a single master table of contents.",
    tags: ["zettelkasten", "structure"],
    links: [
      { targetId: "slow-reading", label: "04.12.a — Rewriting highlights" },
      { targetId: "urban-mycelium", label: "11.08.c — Subterranean trails" },
    ],
    citedBy: 14,
  },
  {
    id: "distributed-memory",
    code: "07.03.a",
    title: "A trustworthy archive frees attention for noticing",
    folder: "Cognition / Craft",
    date: "04 Nov 2026",
    excerpt:
      "When you trust that a half-formed observation will resurface when the topic returns, the mind stops rehearsing old lists. Working memory returns to what it does best: noticing analogies, holding silence, and writing the next sentence.",
    marginNote:
      "Compare Andy Clark's extended mind thesis with physical studio sketchbooks.",
    tags: ["attention", "craft"],
    links: [
      { targetId: "slow-reading", label: "04.12.a — Rewriting highlights" },
      { targetId: "urban-mycelium", label: "11.08.c — Subterranean trails" },
    ],
    citedBy: 11,
  },
  {
    id: "urban-mycelium",
    code: "11.08.c",
    title: "Small trails between ideas become essays by accident",
    folder: "Essays / Drafts",
    date: "09 Dec 2026",
    excerpt:
      "Most long essays do not begin at a blank page. They appear the afternoon you notice five small cards quietly citing the same question from architecture, ecology, and print typography. You are merely transcribing a bridge that already formed.",
    marginNote:
      "Draft outline queued for January letter: 'Against Blank-Page Writing.'",
    tags: ["essays", "emergence"],
    links: [
      { targetId: "slip-box", label: "04.12.b — Slip-box branching" },
      { targetId: "distributed-memory", label: "07.03.a — Externalized recall" },
    ],
    citedBy: 6,
  },
];

interface ExcerptPassage {
  key: string;
  phrase: string;
  cardCode: string;
  cardTitle: string;
  noteBody: string;
  source: string;
}

const PASSAGES: ExcerptPassage[] = [
  {
    key: "inventory",
    phrase: "an inventory of your own astonishment",
    cardCode: "02.18.d",
    cardTitle: "Keep astonishment, discard consensus",
    noteBody:
      "Never copy a sentence simply because it sounds authoritative. Save the passage that interrupted your stride, the paragraph that contradicted last year's certainty, or the small analogy you would have hated to invent twice.",
    source: "Linked from 4 reading logs · Last touched 6 days ago",
  },
  {
    key: "margin",
    phrase: "the narrow white margin is where authorship begins",
    cardCode: "05.09.a",
    cardTitle: "Marginalia turns reading into correspondence",
    noteBody:
      "Passive reading leaves no footprint. A three-word objection written beside an author's claim creates a seam — a hook future projects can pull on. Cairn promotes every margin note directly into a linkable card.",
    source: "Linked from 7 essay drafts · Cited in 'Reading Slowly'",
  },
  {
    key: "return",
    phrase: "return to a sentence years older than when you found it",
    cardCode: "09.27.b",
    cardTitle: "Compound interest requires revisiting",
    noteBody:
      "Every Friday morning, Cairn lays three forgotten cards beside today's open page. No engagement badges, no streak guilt — just quiet serendipity across the seasons of your own curiosity.",
    source: "Linked from 3 annual reviews · Resurface cadence: gentle",
  },
];

function CairnMark({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="3.5" y="16" width="17" height="4.2" rx="2.1" fill="currentColor" />
      <rect
        x="6"
        y="10.2"
        width="12"
        height="4.2"
        rx="2.1"
        fill="currentColor"
        opacity="0.82"
      />
      <rect
        x="8.7"
        y="4.6"
        width="6.6"
        height="4"
        rx="2"
        fill="#B84A32"
      />
    </svg>
  );
}

export function Iteration1() {
  const [activeCardId, setActiveCardId] = useState<string>("slow-reading");
  const [showMargin, setShowMargin] = useState<boolean>(true);
  const [activePassageKey, setActivePassageKey] = useState<string>("margin");
  const [email, setEmail] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const activeCard =
    SLIP_CARDS.find((card) => card.id === activeCardId) ?? SLIP_CARDS[0];
  const activePassage =
    PASSAGES.find((passage) => passage.key === activePassageKey) ?? PASSAGES[1];

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  }

  return (
    <div className="min-h-screen bg-[#F6F2EA] text-[#1C1917] font-sans paper-grain selection:bg-[#B84A32]/20 selection:text-[#1C1917]">
      {/* Masthead */}
      <header className="sticky top-0 z-30 border-b border-[#D8CFC0] bg-[#F6F2EA]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1220px] items-center justify-between px-6 md:px-10">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#1C1917] transition-opacity hover:opacity-80"
          >
            <CairnMark className="h-5 w-5" />
            <span className="font-editorial text-[21px] font-medium tracking-[-0.02em]">
              Cairn
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-[13.5px] text-[#575046] md:flex">
            <a href="#method" className="transition-colors hover:text-[#1C1917]">
              Method
            </a>
            <a href="#connections" className="transition-colors hover:text-[#1C1917]">
              Marginalia
            </a>
            <a href="#principles" className="transition-colors hover:text-[#1C1917]">
              Stewardship
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#1C1917]">
              Pricing
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#pricing"
              className="hidden text-[13.5px] text-[#575046] transition-colors hover:text-[#1C1917] sm:inline"
            >
              Sign in
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-[13px] font-medium text-[#FCF9F4] transition-colors hover:bg-[#B84A32] hover:border-[#B84A32]"
            >
              Begin a vault
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main id="top">
        <section className="relative border-b border-[#D8CFC0] pt-12 pb-20 md:pt-16 md:pb-24">
          {/* Subtle catalog ruler ticks */}
          <div
            className="pointer-events-none absolute top-0 left-6 hidden h-full w-px border-l border-dashed border-[#D8CFC0]/70 xl:block"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-0 right-6 hidden h-full w-px border-l border-dashed border-[#D8CFC0]/70 xl:block"
            aria-hidden="true"
          />

          <div className="mx-auto max-w-[1220px] px-6 md:px-10">
            <div className="mx-auto max-w-[900px] text-center">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#B84A32] uppercase">
                Catalogue № 01 · Local-first commonplace book
              </p>
              <h1 className="mt-5 font-editorial text-[44px] leading-[1.06] font-normal tracking-[-0.025em] text-[#1C1917] text-balance sm:text-[60px] md:text-[70px]">
                A quiet place for everything you{" "}
                <em className="italic text-[#B84A32]">refuse</em> to forget.
              </h1>
              <p className="mx-auto mt-7 max-w-[540px] text-[17px] leading-[1.68] text-[#575046] md:text-[18px]">
                Cairn gathers your reading notes, passing thoughts, and unfinished
                essays into linked index cards stored forever as plain Markdown
                on your own disk.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href="#pricing"
                  className="inline-flex items-center gap-2 border border-[#1C1917] bg-[#1C1917] px-6 py-3 text-[14.5px] font-medium text-[#FCF9F4] transition-colors hover:bg-[#B84A32] hover:border-[#B84A32]"
                >
                  Download for macOS &amp; Linux
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#connections"
                  className="inline-flex items-center gap-2 border border-[#C9BFAF] bg-[#FCF9F4] px-6 py-3 text-[14.5px] font-medium text-[#1C1917] transition-colors hover:border-[#1C1917]"
                >
                  Read a sample desk
                </a>
              </div>
              <p className="mt-4 font-mono text-[11px] text-[#7A7165]">
                No account required · Plain UTF-8 files · Works offline from day one
              </p>
            </div>

            {/* Interactive Slip-Box Desk */}
            <div className="mx-auto mt-16 max-w-[1040px]">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#655D53]">
                <span className="font-mono tracking-[0.06em] uppercase">
                  Drawer IV — Select a card to trace its links
                </span>
                <button
                  type="button"
                  onClick={() => setShowMargin((prev) => !prev)}
                  className="inline-flex items-center gap-2 border border-[#D8CFC0] bg-[#FCF9F4] px-3 py-1 font-mono text-[11px] text-[#4C453D] transition-colors hover:border-[#1C1917]"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      showMargin ? "bg-[#B84A32]" : "bg-[#B8AFA0]"
                    }`}
                  />
                  Marginalia: {showMargin ? "Shown" : "Hidden"}
                </button>
              </div>

              <div className="grid border border-[#CFC5B4] bg-[#EDE6D8] shadow-[0_24px_60px_-28px_rgba(28,25,23,0.18)] lg:grid-cols-12">
                {/* Left Index Drawer */}
                <aside className="border-b border-[#CFC5B4] bg-[#EAE2D3] lg:col-span-4 lg:border-r lg:border-b-0">
                  <div className="border-b border-[#CFC5B4] px-5 py-3 font-mono text-[10.5px] tracking-[0.14em] text-[#655D53] uppercase">
                    Index cards ({SLIP_CARDS.length})
                  </div>
                  <div className="divide-y divide-[#D8CFC0]">
                    {SLIP_CARDS.map((card) => {
                      const active = card.id === activeCard.id;
                      return (
                        <button
                          key={card.id}
                          type="button"
                          onClick={() => setActiveCardId(card.id)}
                          className={`block w-full px-5 py-4 text-left transition-colors ${
                            active
                              ? "bg-[#FCF9F4] shadow-[inset_3px_0_0_#B84A32]"
                              : "hover:bg-[#F3EDE2]"
                          }`}
                        >
                          <div className="flex items-center justify-between font-mono text-[10.5px]">
                            <span
                              className={
                                active ? "text-[#B84A32]" : "text-[#786F63]"
                              }
                            >
                              {card.code}
                            </span>
                            <span className="text-[#8A8072]">
                              {card.citedBy} refs
                            </span>
                          </div>
                          <p className="mt-1.5 font-editorial text-[16px] leading-[1.3] text-[#1C1917]">
                            {card.title}
                          </p>
                          <p className="mt-1 font-mono text-[10px] text-[#786F63]">
                            {card.folder}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </aside>

                {/* Active Slip Card */}
                <article className="relative bg-[#FCF9F4] p-7 sm:p-10 lg:col-span-8">
                  {/* Ruled subtle card header line */}
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5DDD0] pb-4">
                    <div className="flex items-center gap-3">
                      <span className="border border-[#B84A32]/40 bg-[#B84A32]/8 px-2 py-0.5 font-mono text-[11px] font-medium text-[#B84A32]">
                        {activeCard.code}
                      </span>
                      <span className="font-mono text-[11px] text-[#786F63]">
                        {activeCard.folder}
                      </span>
                    </div>
                    <time className="font-mono text-[11px] text-[#786F63]">
                      Filed {activeCard.date}
                    </time>
                  </div>

                  <div
                    className={`mt-7 grid gap-7 ${
                      showMargin ? "md:grid-cols-12" : ""
                    }`}
                  >
                    <div className={showMargin ? "md:col-span-8" : ""}>
                      <h2 className="font-editorial text-[29px] leading-[1.18] tracking-[-0.015em] text-[#1C1917] sm:text-[34px]">
                        {activeCard.title}
                      </h2>
                      <p className="mt-5 font-editorial text-[18.5px] leading-[1.72] text-[#35302B]">
                        {activeCard.excerpt}
                      </p>

                      <div className="mt-7 flex flex-wrap gap-2">
                        {activeCard.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-[#DDD4C5] bg-[#F6F2EA] px-2.5 py-0.5 font-mono text-[11px] text-[#5D554B]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {showMargin && (
                      <div className="border-t border-dashed border-[#D8CFC0] pt-5 md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                        <p className="font-mono text-[10px] tracking-[0.14em] text-[#B84A32] uppercase">
                          Margin Note
                        </p>
                        <p className="mt-2.5 font-editorial text-[15px] leading-[1.6] italic text-[#5A5248]">
                          “{activeCard.marginNote}”
                        </p>
                        <div className="mt-5 h-px w-10 bg-[#D8CFC0]" />
                        <p className="mt-3 font-mono text-[10px] text-[#857C6F]">
                          hand-inked · ~/vault/{activeCard.code}.md
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Bidirectional Links */}
                  <div className="mt-10 border-t border-[#E5DDD0] pt-5">
                    <p className="font-mono text-[10.5px] tracking-[0.12em] text-[#786F63] uppercase">
                      Cross-references · Follow a thread
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {activeCard.links.map((link) => (
                        <button
                          key={link.targetId}
                          type="button"
                          onClick={() => setActiveCardId(link.targetId)}
                          className="group inline-flex items-center gap-2 border border-[#D8CFC0] bg-[#F6F2EA] px-3 py-1.5 font-mono text-[11.5px] text-[#1C1917] transition-colors hover:border-[#B84A32] hover:bg-[#FCF9F4] hover:text-[#B84A32]"
                        >
                          <span className="text-[#B84A32]">↗</span>
                          <span>[[{link.label}]]</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Three-Column Method */}
        <section id="method" className="border-b border-[#D8CFC0] bg-[#FCF9F4]">
          <div className="mx-auto max-w-[1220px] px-6 py-20 md:px-10 md:py-24">
            <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#E5DDD0] pb-8 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#B84A32] uppercase">
                  The Practice
                </p>
                <h2 className="mt-3 font-editorial text-[36px] leading-[1.12] tracking-[-0.02em] text-[#1C1917] md:text-[44px]">
                  Three quiet habits, compound over decades.
                </h2>
              </div>
              <p className="max-w-[360px] text-[15px] leading-[1.6] text-[#655D53]">
                No workspaces to configure, no dashboards demanding daily upkeep.
                Open a card, write a sentence, link it to what you already know.
              </p>
            </div>

            <div className="grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#DFD6C7]">
              {[
                {
                  num: "I.",
                  title: "Capture without ceremony",
                  body: "Drop a book passage, lecture line, or voice memo in under a second with a global quick-slip shortcut. Unsorted notes stay calm in your Daily Folio until evening.",
                  foot: "Avg. capture time · 0.6s",
                },
                {
                  num: "II.",
                  title: "Weave sideways links",
                  body: "Type [[ to connect any idea to a neighboring thought. Cairn quietly tracks backlinks, unlinked mentions, and shared passages without cluttering your prose.",
                  foot: "Automatic bidirectional index",
                },
                {
                  num: "III.",
                  title: "Resurface at the right hour",
                  body: "Instead of an endless unread pile, Cairn sets three older cards beside your morning page each week — letting forgotten observations spark new chapters.",
                  foot: "Gentle weekly desk review",
                },
              ].map((col, idx) => (
                <div
                  key={col.num}
                  className={`flex flex-col justify-between ${
                    idx === 0
                      ? "md:pr-10"
                      : idx === 1
                        ? "md:px-10"
                        : "md:pl-10"
                  }`}
                >
                  <div>
                    <span className="font-editorial text-[26px] italic text-[#B84A32]">
                      {col.num}
                    </span>
                    <h3 className="mt-4 font-editorial text-[25px] leading-[1.2] text-[#1C1917]">
                      {col.title}
                    </h3>
                    <p className="mt-4 text-[15.5px] leading-[1.7] text-[#575046]">
                      {col.body}
                    </p>
                  </div>
                  <p className="mt-8 border-t border-dashed border-[#DFD6C7] pt-4 font-mono text-[11px] text-[#7A7165]">
                    {col.foot}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Highlight -> Zettel Section */}
        <section
          id="connections"
          className="border-b border-[#D8CFC0] bg-[#F6F2EA] py-20 md:py-28"
        >
          <div className="mx-auto max-w-[1220px] px-6 md:px-10">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#B84A32] uppercase">
                  Interactive Marginalia
                </p>
                <h2 className="mt-3 font-editorial text-[34px] leading-[1.15] tracking-[-0.02em] text-[#1C1917] sm:text-[42px]">
                  Click any underlined phrase to lift its note.
                </h2>

                <blockquote className="mt-8 border-l-2 border-[#B84A32] bg-[#FCF9F4] p-7 shadow-[0_14px_40px_-24px_rgba(28,25,23,0.16)] sm:p-9">
                  <p className="font-editorial text-[21px] leading-[1.68] text-[#2A2521] sm:text-[23px]">
                    “A personal library is never a trophy shelf of titles you have
                    finished. It is{" "}
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={() => setActivePassageKey("inventory")}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActivePassageKey("inventory");
                        }
                      }}
                      className={`cursor-pointer border-b-2 transition-colors ${
                        activePassageKey === "inventory"
                          ? "border-[#B84A32] bg-[#B84A32]/12 text-[#1C1917]"
                          : "border-[#C9BFAF] hover:border-[#B84A32] hover:bg-[#B84A32]/8"
                      }`}
                    >
                      an inventory of your own astonishment
                    </span>
                    . Read with a pencil, because{" "}
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={() => setActivePassageKey("margin")}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActivePassageKey("margin");
                        }
                      }}
                      className={`cursor-pointer border-b-2 transition-colors ${
                        activePassageKey === "margin"
                          ? "border-[#B84A32] bg-[#B84A32]/12 text-[#1C1917]"
                          : "border-[#C9BFAF] hover:border-[#B84A32] hover:bg-[#B84A32]/8"
                      }`}
                    >
                      the narrow white margin is where authorship begins
                    </span>
                    . Only then can you{" "}
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={() => setActivePassageKey("return")}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActivePassageKey("return");
                        }
                      }}
                      className={`cursor-pointer border-b-2 transition-colors ${
                        activePassageKey === "return"
                          ? "border-[#B84A32] bg-[#B84A32]/12 text-[#1C1917]"
                          : "border-[#C9BFAF] hover:border-[#B84A32] hover:bg-[#B84A32]/8"
                      }`}
                    >
                      return to a sentence years older than when you found it
                    </span>{" "}
                    and discover you have become its co-author.”
                  </p>
                  <footer className="mt-6 flex items-center justify-between font-mono text-[11px] text-[#7A7165]">
                    <span>From Reading Notebooks, Vol. III</span>
                    <span>pp. 114–115</span>
                  </footer>
                </blockquote>
              </div>

              <div className="lg:col-span-5">
                <div className="border border-[#CFC5B4] bg-[#FCF9F4] p-7 shadow-[0_18px_50px_-28px_rgba(28,25,23,0.2)] sm:p-8">
                  <div className="flex items-center justify-between border-b border-dashed border-[#D8CFC0] pb-3.5 font-mono text-[11px]">
                    <span className="text-[#B84A32]">
                      CARD {activePassage.cardCode}
                    </span>
                    <span className="text-[#857C6F]">EXCERPT → ZETTEL</span>
                  </div>
                  <h3 className="mt-5 font-editorial text-[26px] leading-[1.2] text-[#1C1917]">
                    {activePassage.cardTitle}
                  </h3>
                  <p className="mt-4 text-[15.5px] leading-[1.7] text-[#575046]">
                    {activePassage.noteBody}
                  </p>
                  <div className="mt-7 border-t border-[#E5DDD0] pt-4 font-mono text-[11px] text-[#7A7165]">
                    {activePassage.source}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stewardship & Principles */}
        <section
          id="principles"
          className="border-b border-[#D8CFC0] bg-[#EDE6D8] py-20 md:py-24"
        >
          <div className="mx-auto max-w-[1220px] px-6 md:px-10">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#B84A32] uppercase">
                  Stewardship
                </p>
                <h2 className="mt-3 font-editorial text-[36px] leading-[1.12] tracking-[-0.02em] text-[#1C1917]">
                  Built to remain legible in the year 2076.
                </h2>
                <p className="mt-5 text-[15.5px] leading-[1.7] text-[#575046]">
                  Software companies come and go. A life&apos;s reading notes should
                  never vanish behind a sunset notice or an export wizard.
                </p>

                {/* Minimal archival folder -> graph -> book SVG */}
                <svg
                  viewBox="0 0 360 110"
                  className="mt-8 w-full max-w-[340px]"
                  fill="none"
                  aria-label="Plain files become linked cards and finished essays"
                >
                  <rect
                    x="2"
                    y="24"
                    width="82"
                    height="62"
                    fill="#FCF9F4"
                    stroke="#1C1917"
                    strokeWidth="1.2"
                  />
                  <line x1="16" y1="42" x2="68" y2="42" stroke="#B8AFA0" strokeWidth="1.2" />
                  <line x1="16" y1="54" x2="60" y2="54" stroke="#B8AFA0" strokeWidth="1.2" />
                  <line x1="16" y1="66" x2="50" y2="66" stroke="#B84A32" strokeWidth="1.4" />
                  <text x="43" y="102" textAnchor="middle" fill="#655D53" fontSize="10" fontFamily="monospace">
                    .md files
                  </text>

                  <path d="M92 55 H130" stroke="#1C1917" strokeWidth="1.2" strokeDasharray="3 3" />
                  <polygon points="130,51 138,55 130,59" fill="#1C1917" />

                  <circle cx="166" cy="36" r="10" fill="#FCF9F4" stroke="#1C1917" strokeWidth="1.2" />
                  <circle cx="204" cy="54" r="10" fill="#B84A32" />
                  <circle cx="168" cy="76" r="10" fill="#FCF9F4" stroke="#1C1917" strokeWidth="1.2" />
                  <line x1="175" y1="41" x2="195" y2="50" stroke="#1C1917" strokeWidth="1.1" />
                  <line x1="176" y1="71" x2="196" y2="59" stroke="#1C1917" strokeWidth="1.1" />
                  <line x1="166" y1="46" x2="167" y2="66" stroke="#B8AFA0" strokeWidth="1.1" />
                  <text x="184" y="102" textAnchor="middle" fill="#655D53" fontSize="10" fontFamily="monospace">
                    link index
                  </text>

                  <path d="M222 55 H260" stroke="#1C1917" strokeWidth="1.2" strokeDasharray="3 3" />
                  <polygon points="260,51 268,55 260,59" fill="#1C1917" />

                  <rect
                    x="276"
                    y="20"
                    width="78"
                    height="70"
                    fill="#FCF9F4"
                    stroke="#1C1917"
                    strokeWidth="1.2"
                  />
                  <line x1="315" y1="20" x2="315" y2="90" stroke="#D8CFC0" strokeWidth="1" />
                  <line x1="286" y1="36" x2="306" y2="36" stroke="#1C1917" strokeWidth="1.2" />
                  <line x1="286" y1="46" x2="304" y2="46" stroke="#B8AFA0" strokeWidth="1" />
                  <line x1="324" y1="36" x2="344" y2="36" stroke="#B84A32" strokeWidth="1.2" />
                  <line x1="324" y1="46" x2="342" y2="46" stroke="#B8AFA0" strokeWidth="1" />
                  <text x="315" y="102" textAnchor="middle" fill="#655D53" fontSize="10" fontFamily="monospace">
                    lasting work
                  </text>
                </svg>
              </div>

              <div className="grid gap-px bg-[#CFC5B4] sm:grid-cols-2 lg:col-span-7">
                {[
                  {
                    label: "01 · Format",
                    title: "Plain Markdown & YAML",
                    desc: "Open your vault in any text editor made in the last forty years, or the next forty.",
                  },
                  {
                    label: "02 · Speed",
                    title: "Local SQLite index",
                    desc: "Search fifty thousand notes in under five milliseconds on a flight with zero Wi-Fi.",
                  },
                  {
                    label: "03 · Privacy",
                    title: "Zero-knowledge sync",
                    desc: "Optional end-to-end encrypted sync across desktop and phone. We never train on your words.",
                  },
                  {
                    label: "04 · Calm",
                    title: "No social feed or streaks",
                    desc: "Nothing flashes, gamifies, or begs for engagement. Just clean paper and dependable ink.",
                  },
                ].map((item) => (
                  <div key={item.label} className="bg-[#FCF9F4] p-7">
                    <span className="font-mono text-[10.5px] tracking-[0.12em] text-[#B84A32] uppercase">
                      {item.label}
                    </span>
                    <h3 className="mt-3 font-editorial text-[22px] text-[#1C1917]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#575046]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          className="border-b border-[#D8CFC0] bg-[#FCF9F4] py-20 md:py-28"
        >
          <div className="mx-auto max-w-[1000px] px-6 md:px-10">
            <div className="text-center">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#B84A32] uppercase">
                Membership
              </p>
              <h2 className="mt-3 font-editorial text-[38px] leading-[1.12] tracking-[-0.02em] text-[#1C1917]">
                Honest pricing, like buying a good notebook.
              </h2>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {/* Free Card */}
              <div className="flex flex-col justify-between border border-[#CFC5B4] bg-[#F6F2EA] p-8 sm:p-10">
                <div>
                  <div className="flex items-baseline justify-between border-b border-dashed border-[#C9BFAF] pb-4">
                    <h3 className="font-editorial text-[28px] text-[#1C1917]">
                      Notebook
                    </h3>
                    <span className="font-mono text-[11px] text-[#786F63] uppercase">
                      Local Edition
                    </span>
                  </div>
                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-editorial text-[50px] leading-none text-[#1C1917]">
                      $0
                    </span>
                    <span className="font-mono text-[12px] text-[#786F63]">
                      forever
                    </span>
                  </div>
                  <p className="mt-4 text-[15px] leading-[1.6] text-[#575046]">
                    Everything required to keep a lifelong local vault on your
                    primary computer.
                  </p>
                  <ul className="mt-7 space-y-3 border-t border-[#DFD6C7] pt-6 text-[14.5px] text-[#3E3933]">
                    <li>— Unlimited Markdown cards &amp; backlinks</li>
                    <li>— Instant full-text search &amp; PDF highlights</li>
                    <li>— Weekly forgotten-note resurfacing</li>
                    <li>— Bring your own iCloud, Git, or Syncthing</li>
                  </ul>
                </div>
                <button
                  type="button"
                  className="mt-9 w-full border border-[#1C1917] bg-transparent py-3 text-[14px] font-medium text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-[#FCF9F4]"
                >
                  Download free
                </button>
              </div>

              {/* Paid Card */}
              <div className="flex flex-col justify-between border border-[#1C1917] bg-[#FCF9F4] p-8 shadow-[0_22px_50px_-28px_rgba(28,25,23,0.22)] sm:p-10">
                <div>
                  <div className="flex items-baseline justify-between border-b border-dashed border-[#D8CFC0] pb-4">
                    <h3 className="font-editorial text-[28px] text-[#1C1917]">
                      Library
                    </h3>
                    <span className="font-mono text-[11px] text-[#B84A32] uppercase">
                      Recommended
                    </span>
                  </div>
                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-editorial text-[50px] leading-none text-[#1C1917]">
                      $9
                    </span>
                    <span className="font-mono text-[12px] text-[#786F63]">
                      / month, billed yearly
                    </span>
                  </div>
                  <p className="mt-4 text-[15px] leading-[1.6] text-[#575046]">
                    Seamless encrypted sync across every device plus published
                    commonplace essays.
                  </p>
                  <ul className="mt-7 space-y-3 border-t border-[#E5DDD0] pt-6 text-[14.5px] text-[#3E3933]">
                    <li>— Everything in Notebook</li>
                    <li>— End-to-end encrypted desktop &amp; mobile sync</li>
                    <li>— Version history snapshot vault (10 years)</li>
                    <li>— One-click static essay publishing</li>
                  </ul>
                </div>
                <button
                  type="button"
                  className="mt-9 w-full border border-[#B84A32] bg-[#B84A32] py-3 text-[14px] font-medium text-[#FCF9F4] transition-colors hover:bg-[#8C3220] hover:border-[#8C3220]"
                >
                  Start 30-day trial
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Colophon Footer */}
      <footer className="bg-[#F6F2EA] pt-16 pb-24">
        <div className="mx-auto max-w-[1220px] px-6 md:px-10">
          <div className="grid gap-10 border-b border-[#D8CFC0] pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <CairnMark className="h-5 w-5" />
                <span className="font-editorial text-[22px] text-[#1C1917]">
                  Cairn
                </span>
              </div>
              <p className="mt-4 max-w-[340px] text-[14px] leading-[1.65] text-[#655D53]">
                An independent workshop building quiet software for readers,
                researchers, and writers.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="font-mono text-[10.5px] tracking-[0.14em] text-[#786F63] uppercase">
                Seasonal Dispatch
              </p>
              <p className="mt-2.5 text-[14px] text-[#575046]">
                Four letters a year on reading, archives, and software craft.
              </p>
              {submitted ? (
                <p className="mt-4 font-editorial text-[15px] italic text-[#B84A32]">
                  Thank you — your slip has been filed.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-label="Email address for seasonal dispatch"
                    className="min-w-0 flex-1 border border-[#C9BFAF] bg-[#FCF9F4] px-3 py-2 text-[13.5px] text-[#1C1917] placeholder:text-[#968D80] focus:border-[#B84A32] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-[13px] font-medium text-[#FCF9F4] transition-colors hover:bg-[#B84A32] hover:border-[#B84A32]"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>

            <div className="grid grid-cols-2 gap-6 text-[13.5px] text-[#575046] md:col-span-3 md:justify-self-end">
              <div className="space-y-2.5">
                <a href="#method" className="block hover:text-[#1C1917]">
                  Method
                </a>
                <a href="#connections" className="block hover:text-[#1C1917]">
                  Marginalia
                </a>
                <a href="#principles" className="block hover:text-[#1C1917]">
                  Stewardship
                </a>
              </div>
              <div className="space-y-2.5">
                <a href="#pricing" className="block hover:text-[#1C1917]">
                  Pricing
                </a>
                <a href="#top" className="block hover:text-[#1C1917]">
                  Changelog
                </a>
                <a href="#top" className="block hover:text-[#1C1917]">
                  Manifesto
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[#7A7165]">
            <span>© 2026 Cairn Workshop · Edition 01 — Archival Paper</span>
            <span>Typeset in Newsreader, Inter &amp; JetBrains Mono</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
