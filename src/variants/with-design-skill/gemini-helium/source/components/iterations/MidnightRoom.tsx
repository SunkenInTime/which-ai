"use client";

import Image from "next/image";
import { useState } from "react";

type MarginNoteKey = "friction" | "glance" | "links";

const MARGIN_NOTES: Record<
  MarginNoteKey,
  { title: string; source: string; text: string; backlink: string }
> = {
  friction: {
    title: "Why gentle pacing helps memory",
    source: "Reading note, May 2026",
    text: "Copying a passage in your own words forces a pause long enough for it to lodge next to older memories. Automation skips the very step that made the thought yours.",
    backlink: "Slow annotation",
  },
  glance: {
    title: "The morning re-read",
    source: "Journal, Sep 12",
    text: "Rough sentences scribbled at 11 pm almost always sound clearer the next morning. Margin resurfaces yesterday's open lines in a single calm digest so threads never go cold.",
    backlink: "Morning review",
  },
  links: {
    title: "Two years of small connections",
    source: "Architecture notes, Aug 03",
    text: "You never have to map out a rigid hierarchy up front. Link a sentence about acoustic glass to an observation from a quiet train car, and a private pattern quietly forms.",
    backlink: "Civic quietude",
  },
};

const EVENING_SEQUENCE = [
  {
    time: "9:14 pm",
    kind: "Book highlight",
    title: "On lighting a single desk rather than the whole room",
    detail:
      "Snapped a photo of page 142 with the phone camera; Margin extracted the paragraph cleanly in dark mode without blinding brightness.",
  },
  {
    time: "10:08 pm",
    kind: "Voice memo",
    title: "Comparison with the winter library in Zurich",
    detail:
      "Recorded 38 seconds walking home. The transcript landed directly beneath the highlight with timestamps intact.",
  },
  {
    time: "11:25 pm",
    kind: "Linked thought",
    title: "Warm pools of light invite slower reading",
    detail:
      "Typed two bracketed links and joined the evening clip with notes from last February on print typography and paper glare.",
  },
  {
    time: "7:40 am",
    kind: "Morning draft",
    title: "Opening paragraph ready for the essay",
    detail:
      "Over coffee, all four fragments sat side by side in the side margin, ready to weave into a finished draft without starting from zero.",
  },
];

export function MidnightRoom() {
  const [openNote, setOpenNote] = useState<MarginNoteKey>("friction");
  const activeMargin = MARGIN_NOTES[openNote];

  return (
    <div className="min-h-screen bg-[#0D1C2B] text-[#EDE7D9] selection:bg-[#D8A85C]/35 selection:text-[#EDE7D9]">
      {/* Hero: Full-bleed asymmetric 55/45 split */}
      <section className="relative grid min-h-screen grid-cols-1 lg:grid-cols-12">
        <div className="flex flex-col justify-between px-6 py-7 sm:px-12 lg:col-span-7 lg:px-16 lg:py-10">
          <header className="flex items-center justify-between gap-6">
            <a
              href="#top"
              className="flex items-center gap-2.5 text-[#EDE7D9]"
              aria-label="Margin home"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="3.5"
                  y="3.5"
                  width="17"
                  height="17"
                  rx="2"
                  stroke="#D8A85C"
                  strokeWidth="1.6"
                />
                <line
                  x1="15.5"
                  y1="3.5"
                  x2="15.5"
                  y2="20.5"
                  stroke="#D8A85C"
                  strokeWidth="1.6"
                />
              </svg>
              <span
                className="text-[20px] font-medium tracking-[-0.01em]"
                style={{ fontFamily: "var(--font-literata), Georgia, serif" }}
              >
                Margin
              </span>
            </a>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-7 text-[14px] text-[#9FB2C5] sm:flex"
            >
              <a
                href="#marginalia"
                className="transition-colors hover:text-[#EDE7D9]"
              >
                Read
              </a>
              <a
                href="#evening"
                className="transition-colors hover:text-[#EDE7D9]"
              >
                Evening flow
              </a>
              <a
                href="#pricing"
                className="transition-colors hover:text-[#EDE7D9]"
              >
                Pricing
              </a>
            </nav>
          </header>

          <div className="my-16 max-w-[34rem] lg:my-0">
            <h1
              className="text-[clamp(2.8rem,5.4vw,4.5rem)] font-light leading-[1.06] tracking-[-0.025em] text-[#EDE7D9]"
              style={{ fontFamily: "var(--font-literata), Georgia, serif" }}
            >
              Think at the pace of a quiet room.
            </h1>
            <p className="mt-7 max-w-[44ch] text-[17.5px] leading-[1.68] text-[#B6C5D5]">
              Margin is a second brain designed for late-night reading and deep
              notes. No flashing badges, no clutter, just clear pages where
              older thoughts quietly return beside the sentence you are writing.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#marginalia"
                className="rounded-sm bg-[#EDE7D9] px-6 py-3 text-[15px] font-medium text-[#0D1C2B] transition-colors hover:bg-[#D8A85C]"
              >
                Start writing
              </a>
              <a
                href="#pricing"
                className="border-b border-[#D8A85C]/70 pb-0.5 text-[15px] text-[#EDE7D9] transition-colors hover:border-[#D8A85C] hover:text-[#D8A85C]"
              >
                Download for macOS
              </a>
            </div>
          </div>

          <p className="text-[13.5px] text-[#8FA4B8]">
            Stored locally in plain Markdown. Synced with end-to-end encryption
            only when you turn it on.
          </p>
        </div>

        <div className="relative min-h-[380px] overflow-hidden lg:col-span-5 lg:min-h-full">
          <Image
            src="/variants/with-design-skill/gemini-helium/images/midnight-desk.jpg"
            alt="An open linen notebook under a warm brass desk lamp beside a ceramic mug of tea at night"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-[#0D1C2B] to-transparent lg:block"
          />
        </div>
      </section>

      {/* Interactive Marginalia Reading Sheet */}
      <section
        id="marginalia"
        className="border-t border-[#22364A] bg-[#102233] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-16">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                className="text-[clamp(1.75rem,3vw,2.35rem)] font-light tracking-[-0.02em] text-[#EDE7D9]"
                style={{ fontFamily: "var(--font-literata), Georgia, serif" }}
              >
                Notes that live beside the page
              </h2>
              <p className="mt-2 max-w-[52ch] text-[15.5px] text-[#9FB2C5]">
                Select any underlined phrase in the passage below to open its
                connected note in the margin.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["friction", "Quiet friction"],
                  ["glance", "Second glance"],
                  ["links", "Unhurried links"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setOpenNote(key)}
                  className={`rounded-sm border px-3 py-1.5 text-[13px] transition-colors ${
                    openNote === key
                      ? "border-[#D8A85C] bg-[#D8A85C]/15 text-[#EDE7D9]"
                      : "border-[#2D455E] text-[#9FB2C5] hover:border-[#6A839E] hover:text-[#EDE7D9]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Essay column */}
            <article
              className="max-w-[60ch] space-y-6 text-[clamp(1.12rem,1.8vw,1.34rem)] leading-[1.78] text-[#E4DEC9] lg:col-span-7"
              style={{ fontFamily: "var(--font-literata), Georgia, serif" }}
            >
              <p>
                Most modern note apps optimize for how quickly you can dump
                thirty links into a folder you will never reopen. A genuine
                second brain asks for a little{" "}
                <button
                  type="button"
                  onClick={() => setOpenNote("friction")}
                  className={`inline border-b-2 text-left transition-colors ${
                    openNote === "friction"
                      ? "border-[#D8A85C] bg-[#D8A85C]/15 text-[#F6F1E5]"
                      : "border-[#D8A85C]/50 text-[#EDE7D9] hover:border-[#D8A85C]"
                  }`}
                >
                  quiet friction
                </button>
                : room to pause, rephrase an author in your own sentence, and
                notice why a line struck a nerve.
              </p>
              <p>
                At night, speed rarely produces clarity. What helps is a calm
                page built around a{" "}
                <button
                  type="button"
                  onClick={() => setOpenNote("glance")}
                  className={`inline border-b-2 text-left transition-colors ${
                    openNote === "glance"
                      ? "border-[#D8A85C] bg-[#D8A85C]/15 text-[#F6F1E5]"
                      : "border-[#D8A85C]/50 text-[#EDE7D9] hover:border-[#D8A85C]"
                  }`}
                >
                  second glance
                </button>
                . Yesterday&rsquo;s unfinished thoughts wait softly along the
                edge instead of vanishing beneath a pile of notifications.
              </p>
              <p>
                Over months, those small returns become{" "}
                <button
                  type="button"
                  onClick={() => setOpenNote("links")}
                  className={`inline border-b-2 text-left transition-colors ${
                    openNote === "links"
                      ? "border-[#D8A85C] bg-[#D8A85C]/15 text-[#F6F1E5]"
                      : "border-[#D8A85C]/50 text-[#EDE7D9] hover:border-[#D8A85C]"
                  }`}
                >
                  unhurried links
                </button>
                —connecting a passing remark from spring with the essay you are
                finally ready to write in autumn.
              </p>
            </article>

            {/* Gutter Margin Note */}
            <aside
              aria-live="polite"
              className="border-l-2 border-[#D8A85C] bg-[#14273A] p-6 lg:col-span-5 lg:mt-2"
            >
              <div className="text-[12.5px] text-[#D8A85C]">
                {activeMargin.source}
              </div>
              <h3
                className="mt-2 text-[22px] font-normal leading-snug text-[#EDE7D9]"
                style={{ fontFamily: "var(--font-literata), Georgia, serif" }}
              >
                {activeMargin.title}
              </h3>
              <p
                className="mt-4 text-[16px] leading-[1.7] text-[#C8D4E0]"
                style={{ fontFamily: "var(--font-literata), Georgia, serif" }}
              >
                {activeMargin.text}
              </p>
              <div className="mt-6 border-t border-[#253B52] pt-3.5 text-[13px] text-[#9FB2C5]">
                Also referenced in{" "}
                <span className="text-[#EDE7D9] underline decoration-[#D8A85C]/50 underline-offset-4">
                  {activeMargin.backlink}
                </span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Evening-to-Morning Sequence (real chronological progression) */}
      <section
        id="evening"
        className="border-t border-[#22364A] bg-[#0D1C2B] py-24 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-16">
          <h2
            className="max-w-[22ch] text-[clamp(1.85rem,3.3vw,2.6rem)] font-light leading-[1.15] tracking-[-0.02em] text-[#EDE7D9]"
            style={{ fontFamily: "var(--font-literata), Georgia, serif" }}
          >
            From one evening&rsquo;s reading to a morning draft
          </h2>

          <ol className="mt-14 divide-y divide-[#22364A] border-y border-[#22364A]">
            {EVENING_SEQUENCE.map((step) => (
              <li
                key={step.time}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="text-[15px] font-medium text-[#D8A85C] tabular-nums md:col-span-2">
                  {step.time}
                </div>
                <div className="text-[13.5px] text-[#9FB2C5] md:col-span-2">
                  {step.kind}
                </div>
                <div className="md:col-span-8">
                  <h3
                    className="text-[21px] font-normal text-[#EDE7D9]"
                    style={{
                      fontFamily: "var(--font-literata), Georgia, serif",
                    }}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[58ch] text-[15.5px] leading-[1.65] text-[#AEBFD1]">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Local ownership & Pricing */}
      <section
        id="pricing"
        className="border-t border-[#22364A] bg-[#14273A] py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-5">
            <h2
              className="text-[clamp(1.85rem,3.2vw,2.5rem)] font-light leading-[1.15] tracking-[-0.02em] text-[#EDE7D9]"
              style={{ fontFamily: "var(--font-literata), Georgia, serif" }}
            >
              Built to outlast any app company
            </h2>
            <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.68] text-[#B0C1D2]">
              Every notebook lives as ordinary text on your device. If we ever
              disappear, your decades of highlights, diaries, and essays open
              immediately in any text editor.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-7">
            <div className="border-t border-[#3E5872] pt-6">
              <h3
                className="text-[22px] font-normal text-[#EDE7D9]"
                style={{ fontFamily: "var(--font-literata), Georgia, serif" }}
              >
                Local library
              </h3>
              <p className="mt-3 text-[28px] font-light text-[#EDE7D9]">Free</p>
              <p className="mt-3 text-[15px] leading-[1.62] text-[#A8B9CB]">
                Desktop reader and editor, margin notes, full-text offline
                search, and clean Markdown export.
              </p>
              <button
                type="button"
                className="mt-7 rounded-sm border border-[#EDE7D9]/55 px-5 py-2.5 text-[14.5px] text-[#EDE7D9] transition-colors hover:border-[#EDE7D9] hover:bg-[#EDE7D9] hover:text-[#0D1C2B]"
              >
                Download for macOS
              </button>
            </div>

            <div className="border-t border-[#D8A85C] pt-6">
              <h3
                className="text-[22px] font-normal text-[#D8A85C]"
                style={{ fontFamily: "var(--font-literata), Georgia, serif" }}
              >
                Nightly Sync
              </h3>
              <p className="mt-3 text-[28px] font-light text-[#EDE7D9] tabular-nums">
                $6{" "}
                <span className="text-[15px] text-[#A8B9CB]">each month</span>
              </p>
              <p className="mt-3 text-[15px] leading-[1.62] text-[#A8B9CB]">
                Zero-knowledge sync to phone and tablet, morning digest emails,
                and private publish links for essays.
              </p>
              <button
                type="button"
                className="mt-7 rounded-sm bg-[#D8A85C] px-5 py-2.5 text-[14.5px] font-medium text-[#0D1C2B] transition-colors hover:bg-[#E7BD77]"
              >
                Start syncing
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#22364A] bg-[#0D1C2B] py-12 pb-24">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 text-[14px] text-[#8FA4B8] sm:flex-row sm:items-center lg:px-16">
          <span style={{ fontFamily: "var(--font-literata), Georgia, serif" }} className="text-[16px] text-[#EDE7D9]">
            Margin
          </span>
          <span>Quiet software for reading, keeping, and remembering.</span>
        </div>
      </footer>
    </div>
  );
}
