"use client";

import Image from "next/image";
import { useState } from "react";

type StageId = "seedling" | "sprout" | "evergreen";

const STAGES: Record<
  StageId,
  {
    label: string;
    date: string;
    title: string;
    paragraphs: string[];
    references: string[];
    wordCount: string;
    noteStatus: string;
  }
> = {
  seedling: {
    label: "Seedling",
    date: "March 14",
    title: "Wet stone holds warmth longer",
    paragraphs: [
      "Noticed after the rain stopped along the orchard path: the dry slate wall stayed cold to the touch, while the lichen-covered side smelled faint and earthy and felt slightly softer.",
    ],
    references: ["Walk by Mill Creek"],
    wordCount: "34 words",
    noteStatus: "First capture, unlinked",
  },
  sprout: {
    label: "Sprout",
    date: "May 02",
    title: "On patina, patience, and materials that age well",
    paragraphs: [
      "Dry slate sheds water quickly and looks unchanged for decades, while mossy limestone records every winter in subtle greens and greys. Returning to my March note reminded me of a passage in Tanizaki on why unfinished cedar grows calmer under everyday hands.",
      "Software rarely behaves like limestone. Most note tools scrub away the history of how an idea gradually changed shape.",
    ],
    references: [
      "Walk by Mill Creek",
      "Tanizaki reading highlights",
      "Material aging notes",
    ],
    wordCount: "76 words",
    noteStatus: "Developing draft, 3 links",
  },
  evergreen: {
    label: "Evergreen",
    date: "September 28",
    title: "Keeping notes like a garden, not an inbox",
    paragraphs: [
      "Dry slate sheds water quickly and looks unchanged for decades, while mossy limestone records every season. An inbox demands that you empty it every Friday; a field journal assumes good observations take months to settle next to one another.",
      "When Margin pulls forward a two-line walk note beside a book highlight from spring and a design critique from autumn, revision stops feeling like rewriting from scratch. You are simply pruning and tending a bed that has been growing all year.",
      "The aim is never a perfectly tidy archive. It is a living record whose creases and backlinks tell you how your attention slowly deepened.",
    ],
    references: [
      "Walk by Mill Creek",
      "Tanizaki reading highlights",
      "Material aging notes",
      "Autumn essay outline",
    ],
    wordCount: "118 words",
    noteStatus: "Evergreen note, 4 linked seasons",
  },
};

const LEDGER_ITEMS = [
  {
    name: "Gentle daily pages",
    detail:
      "Every morning opens a fresh, blank sheet without guilt or overdue checklists carried over from last Tuesday.",
  },
  {
    name: "Seasonal resurfacing",
    detail:
      "Once a week, Margin sets three older notes along the side rail—just enough to notice forgotten threads while keeping your desk quiet.",
  },
  {
    name: "Natural plain text",
    detail:
      "Stitched cleanly as ordinary Markdown files inside a folder you pick. Open your journal in any editor ten years from now.",
  },
  {
    name: "Private by default",
    detail:
      "Everything stays on your machine until you choose to enable encrypted sync for reading and jotting on walks.",
  },
];

export function FieldJournal() {
  const [stage, setStage] = useState<StageId>("sprout");
  const current = STAGES[stage];

  return (
    <div className="min-h-screen bg-[#EBF0E8] text-[#163024] selection:bg-[#3B5373]/20">
      {/* Header */}
      <header className="border-b border-[#CAD5C7] bg-[#EBF0E8]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#163024]"
            aria-label="Margin home"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 20V5"
                stroke="#163024"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path
                d="M12 13C8.5 13 6 10.5 6 7C9.5 7 12 9.5 12 13Z"
                stroke="#163024"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M12 10C15.5 10 18 7.5 18 4C14.5 4 12 6.5 12 10Z"
                stroke="#3B5373"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <span
              className="text-[23px] leading-none tracking-[-0.01em] text-[#163024]"
              style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif" }}
            >
              Margin
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 text-[14.5px] font-medium text-[#355243] md:flex"
          >
            <a href="#growth" className="transition-colors hover:text-[#163024]">
              Growth
            </a>
            <a href="#ledger" className="transition-colors hover:text-[#163024]">
              Principles
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#163024]">
              Pricing
            </a>
          </nav>

          <a
            href="#pricing"
            className="rounded-sm bg-[#163024] px-4 py-2 text-[14px] font-medium text-[#F7F9F5] transition-colors hover:bg-[#3B5373]"
          >
            Begin a journal
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero: Asymmetric serene split */}
        <section className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-6 py-12 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-16">
          <div className="flex flex-col justify-center lg:col-span-6 lg:pr-4">
            <h1
              className="text-[clamp(3.2rem,6vw,5.15rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#163024]"
              style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif" }}
            >
              A quiet garden for thoughts that take their time.
            </h1>
            <p className="mt-7 max-w-[44ch] text-[17.5px] leading-[1.64] text-[#2F4B3D]">
              Margin treats your second brain like a stitched field notebook.
              Jot short observations when they arrive, let connections root
              naturally over seasons, and return to calmer writing whenever you
              open a page.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#growth"
                className="rounded-sm bg-[#163024] px-6 py-3 text-[15px] font-medium text-[#F7F9F5] transition-colors hover:bg-[#3B5373]"
              >
                Start your journal
              </a>
              <a
                href="#ledger"
                className="border-b border-[#3B5373] pb-0.5 text-[15px] font-medium text-[#3B5373] transition-colors hover:border-[#163024] hover:text-[#163024]"
              >
                Read how it works
              </a>
            </div>
            <p className="mt-8 text-[13.5px] text-[#4E695B]">
              Plain local Markdown files for macOS, Windows, Linux, and mobile.
            </p>
          </div>

          <div className="relative min-h-[380px] overflow-hidden rounded-[2px] border border-[#C6D1C3] bg-[#DFE6DC] lg:col-span-6 lg:min-h-[540px]">
            <Image
              src="/variants/with-design-skill/gemini-helium/images/field-journal.jpg"
              alt="Open sage-linen field journal with a pressed eucalyptus sprig, glass bottle of indigo ink, and brass nib pen on a sunlit limestone table"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover object-center"
            />
          </div>
        </section>

        {/* Interactive Growth Sequence: Seedling -> Sprout -> Evergreen */}
        <section
          id="growth"
          className="border-y border-[#CAD5C7] bg-[#F7F9F5] py-24 lg:py-28"
        >
          <div className="mx-auto max-w-5xl px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <h2
                  className="text-[clamp(2.3rem,4.2vw,3.4rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#163024]"
                  style={{
                    fontFamily: "var(--font-instrument-serif), Georgia, serif",
                  }}
                >
                  Watch one note mature across seasons
                </h2>
                <p className="mt-3 max-w-[50ch] text-[16px] leading-[1.6] text-[#355243]">
                  Select each stage to follow a single walk observation from a
                  hurried line in March to a linked evergreen essay in autumn.
                </p>
              </div>
            </div>

            {/* Real sequential stage switcher */}
            <div
              role="tablist"
              aria-label="Note growth stages"
              className="mt-10 grid grid-cols-3 border-b border-[#C5D1C2]"
            >
              {(["seedling", "sprout", "evergreen"] as StageId[]).map(
                (id, index) => {
                  const active = stage === id;
                  const meta = STAGES[id];
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setStage(id)}
                      className={`group flex flex-col items-start gap-1 border-b-2 px-3 py-4 text-left transition-colors sm:px-5 ${
                        active
                          ? "border-[#163024] text-[#163024]"
                          : "border-transparent text-[#557061] hover:text-[#163024]"
                      }`}
                    >
                      <span className="flex items-center gap-2 text-[12.5px] font-medium tabular-nums">
                        <span
                          className={`inline-block h-2 w-2 rounded-full ${
                            active ? "bg-[#3B5373]" : "bg-[#B6C5B8]"
                          }`}
                          aria-hidden="true"
                        />
                        {index + 1}. {meta.date}
                      </span>
                      <span
                        className="text-[22px] leading-none sm:text-[26px]"
                        style={{
                          fontFamily:
                            "var(--font-instrument-serif), Georgia, serif",
                        }}
                      >
                        {meta.label}
                      </span>
                    </button>
                  );
                }
              )}
            </div>

            {/* Uncoated Stationery Note Sheet */}
            <article
              aria-live="polite"
              className="mt-8 border border-[#D2DDD0] bg-white p-7 sm:p-10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E3EAE1] pb-4 text-[13px] text-[#556E60]">
                <span>{current.noteStatus}</span>
                <span className="tabular-nums">{current.wordCount}</span>
              </div>

              <h3
                className="mt-6 text-[clamp(1.85rem,3vw,2.5rem)] font-normal leading-[1.12] tracking-[-0.015em] text-[#163024]"
                style={{
                  fontFamily: "var(--font-instrument-serif), Georgia, serif",
                }}
              >
                {current.title}
              </h3>

              <div className="mt-5 max-w-[62ch] space-y-4 text-[16.5px] leading-[1.72] text-[#284235]">
                {current.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-[#E3EAE1] pt-5">
                <span className="mr-1 text-[13px] font-medium text-[#4D685A]">
                  Linked notes:
                </span>
                {current.references.map((ref) => (
                  <span
                    key={ref}
                    className="rounded-sm bg-[#EBF0E8] px-2.5 py-1 text-[13px] font-medium text-[#3B5373]"
                  >
                    {ref}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* Open-ledger capabilities (zero boxed cards) */}
        <section id="ledger" className="bg-[#EBF0E8] py-24 lg:py-28">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-10">
            <div className="lg:col-span-4">
              <h2
                className="text-[clamp(2.2rem,3.6vw,3.1rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#163024]"
                style={{
                  fontFamily: "var(--font-instrument-serif), Georgia, serif",
                }}
              >
                Designed to stay calm after ten thousand notes
              </h2>
            </div>

            <div className="divide-y divide-[#BDCAC0] border-y border-[#BDCAC0] lg:col-span-8">
              {LEDGER_ITEMS.map((item) => (
                <div
                  key={item.name}
                  className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <h3
                    className="text-[24px] leading-snug text-[#163024] sm:col-span-5"
                    style={{
                      fontFamily:
                        "var(--font-instrument-serif), Georgia, serif",
                    }}
                  >
                    {item.name}
                  </h3>
                  <p className="text-[15.5px] leading-[1.64] text-[#2F4B3D] sm:col-span-7">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pressed Indigo Pledge Band */}
        <section className="bg-[#23374F] py-20 text-[#EEF2EB] lg:py-24">
          <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
            <blockquote
              className="text-[clamp(1.9rem,3.6vw,2.9rem)] font-normal italic leading-[1.22] tracking-[-0.015em] text-[#F7F9F5]"
              style={{
                fontFamily: "var(--font-instrument-serif), Georgia, serif",
              }}
            >
              &ldquo;For the first time in years, I look back at old reading
              notes instead of starting a brand new notebook every January.&rdquo;
            </blockquote>
            <p className="mt-6 text-[14.5px] text-[#B9CBE0]">
              Hannah Lindholm, botanical illustrator and architectural researcher
            </p>
          </div>
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          className="border-t border-[#CAD5C7] bg-[#F7F9F5] py-24 lg:py-28"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-10">
            <div className="lg:col-span-4">
              <h2
                className="text-[clamp(2.2rem,3.6vw,3.1rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#163024]"
                style={{
                  fontFamily: "var(--font-instrument-serif), Georgia, serif",
                }}
              >
                Tend your notes at your own pace
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.62] text-[#355243]">
                The local desktop notebook is free forever. Add encrypted sync
                only if you want Margin in your pocket too.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-8">
              <div className="border-t-2 border-[#163024] pt-7">
                <h3
                  className="text-[28px] leading-none text-[#163024]"
                  style={{
                    fontFamily: "var(--font-instrument-serif), Georgia, serif",
                  }}
                >
                  Personal garden
                </h3>
                <p className="mt-3 text-[28px] font-medium text-[#163024]">
                  Free
                </p>
                <p className="mt-3 text-[15.5px] leading-[1.62] text-[#334E40]">
                  Desktop editor, daily sheets, seasonal resurfacing, backlinks,
                  and full offline search in plain Markdown.
                </p>
                <button
                  type="button"
                  className="mt-7 rounded-sm border border-[#163024] px-5 py-2.5 text-[14.5px] font-medium text-[#163024] transition-colors hover:bg-[#163024] hover:text-[#F7F9F5]"
                >
                  Download for macOS
                </button>
              </div>

              <div className="border-t-2 border-[#3B5373] pt-7">
                <h3
                  className="text-[28px] leading-none text-[#3B5373]"
                  style={{
                    fontFamily: "var(--font-instrument-serif), Georgia, serif",
                  }}
                >
                  Synced journal
                </h3>
                <p className="mt-3 text-[28px] font-medium text-[#163024] tabular-nums">
                  $6{" "}
                  <span className="text-[15px] font-normal text-[#4B6657]">
                    per month
                  </span>
                </p>
                <p className="mt-3 text-[15.5px] leading-[1.62] text-[#334E40]">
                  End-to-end encrypted sync to phone and tablet, voice note
                  transcripts, and gentle weekly review digests.
                </p>
                <button
                  type="button"
                  className="mt-7 rounded-sm bg-[#163024] px-5 py-2.5 text-[14.5px] font-medium text-[#F7F9F5] transition-colors hover:bg-[#3B5373]"
                >
                  Start syncing
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#CAD5C7] bg-[#EBF0E8] py-10 pb-24">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 text-[14px] text-[#3B5749] sm:flex-row sm:items-center lg:px-10">
          <span
            className="text-[20px] text-[#163024]"
            style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif" }}
          >
            Margin
          </span>
          <span>Quiet software for slow thinking and lasting notes.</span>
        </div>
      </footer>
    </div>
  );
}
