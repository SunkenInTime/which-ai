"use client";

import Image from "next/image";
import { useState } from "react";

type PinKind = "Idea" | "Reading" | "Voice" | "Recipe";

type PinnedNote = {
  id: string;
  kind: PinKind;
  text: string;
  meta: string;
  tilt: number;
};

const KIND_STYLE: Record<
  PinKind,
  { bg: string; badge: string; badgeText: string }
> = {
  Idea: { bg: "#FFF6CC", badge: "#F9C80E", badgeText: "#17151C" },
  Reading: { bg: "#E7F4EC", badge: "#118A56", badgeText: "#FFFFFF" },
  Voice: { bg: "#FCE8F1", badge: "#D92B7A", badgeText: "#FFFFFF" },
  Recipe: { bg: "#EAEFFD", badge: "#2347E8", badgeText: "#FFFFFF" },
};

const INITIAL_PINS: PinnedNote[] = [
  {
    id: "p1",
    kind: "Voice",
    text: "0:42 voice clip from the train: start the portfolio rewrite with one weird failed prototype instead of polished mockups.",
    meta: "Today, 8:20 am",
    tilt: -1.8,
  },
  {
    id: "p2",
    kind: "Reading",
    text: "Jane Jacobs: cities need old cheap buildings to incubate new ideas that cannot afford shiny glass rent yet.",
    meta: "Book highlight",
    tilt: 1.4,
  },
  {
    id: "p3",
    kind: "Recipe",
    text: "Crisp scallion oil noodles: simmer whites slowly until pale gold, splash dark soy right as the heat clicks off.",
    meta: "Kitchen note",
    tilt: -1.1,
  },
  {
    id: "p4",
    kind: "Idea",
    text: "Host a tiny Sunday show-and-tell where everyone brings one half-finished notebook page and asks for zero advice.",
    meta: "Weekend spark",
    tilt: 1.6,
  },
];

type SortGroup = "Cooking" | "Making" | "Reading";

const SORT_NOTES: {
  id: string;
  group: SortGroup;
  title: string;
  snippet: string;
  tilt: number;
  tagColor: string;
}[] = [
  {
    id: "s1",
    group: "Reading",
    title: "Chapter 4 margin quote",
    snippet: "Good tools stay quiet until you actually reach for them.",
    tilt: -3.2,
    tagColor: "#118A56",
  },
  {
    id: "s2",
    group: "Cooking",
    title: "Tahini lemon ratio",
    snippet: "Ice water whisked in slow turns dark paste cloud-light.",
    tilt: 2.6,
    tagColor: "#2347E8",
  },
  {
    id: "s3",
    group: "Making",
    title: "Zine paper weight test",
    snippet: "120gsm uncoated cream took green ink with crisp edges.",
    tilt: -1.9,
    tagColor: "#D92B7A",
  },
  {
    id: "s4",
    group: "Cooking",
    title: "Pickled fennel jars",
    snippet: "Add toasted coriander seeds and orange peel before cooling.",
    tilt: 3.1,
    tagColor: "#2347E8",
  },
  {
    id: "s5",
    group: "Making",
    title: "Shelf lamp sketch",
    snippet: "Clip frosted acrylic lip two inches ahead of the LED strip.",
    tilt: -2.4,
    tagColor: "#D92B7A",
  },
  {
    id: "s6",
    group: "Reading",
    title: "Podcast stamp 18:14",
    snippet: "Why small local clubs outlast huge online forums.",
    tilt: 2.1,
    tagColor: "#118A56",
  },
];

const FAQS = [
  {
    q: "Do I have to set up folders or tags before starting?",
    a: "Not at all. Drop everything onto today's board first. Margin quietly suggests links when two notes mention the same topic, book, or person.",
  },
  {
    q: "Can I capture voice notes and photos on my phone?",
    a: "Yes. Record a quick ramble on a walk or snap a cookbook page; both land inside your desktop pinboard with searchable text automatically.",
  },
  {
    q: "What happens if I stop paying for sync?",
    a: "Every single note, voice clip, and link stays safely on your computer as plain Markdown and standard audio files. Nothing gets locked away.",
  },
];

export function PinboardStudio() {
  const [pins, setPins] = useState<PinnedNote[]>(INITIAL_PINS);
  const [draft, setDraft] = useState("");
  const [selectedKind, setSelectedKind] = useState<PinKind>("Idea");
  const [sorted, setSorted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  function handlePin(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    const tilt = ((pins.length % 2 === 0 ? -1 : 1) * (0.9 + (pins.length % 3) * 0.45));
    setPins((prev) => [
      {
        id: `user-${Date.now()}`,
        kind: selectedKind,
        text: cleaned,
        meta: "Just pinned",
        tilt,
      },
      ...prev,
    ]);
    setDraft("");
  }

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#17151C]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b-2 border-[#17151C] bg-[#FFFDF7]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 lg:px-10">
          <a
            href="#top"
            className="flex items-center gap-2.5"
            aria-label="Margin home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#17151C] bg-[#F9C80E] text-[15px] font-black text-[#17151C] shadow-[2px_2px_0_#17151C]">
              M
            </span>
            <span
              className="text-[22px] font-extrabold tracking-[-0.03em]"
              style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
            >
              Margin
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-[14.5px] font-bold md:flex"
          >
            <a href="#sorter" className="hover:text-[#2347E8]">
              How it sorts
            </a>
            <a href="#faq" className="hover:text-[#D92B7A]">
              Questions
            </a>
            <a href="#pricing" className="hover:text-[#118A56]">
              Pricing
            </a>
          </nav>

          <a
            href="#pricing"
            className="rounded-full border-2 border-[#17151C] bg-[#2347E8] px-4 py-2 text-[14px] font-bold text-white shadow-[3px_3px_0_#17151C] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            Get Margin free
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero: Collage + Live Quick-Capture Sandbox */}
        <section className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:px-10 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1
                className="text-[clamp(2.85rem,6vw,4.9rem)] font-black leading-[0.98] tracking-[-0.035em] text-[#17151C]"
                style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
              >
                Throw it in messy. Find it when it clicks.
              </h1>
              <p className="mt-5 max-w-[46ch] text-[18px] leading-[1.58] text-[#35303F]">
                A playful second brain for voice rambles, book quotes, recipes,
                and half-baked ideas—no strict folder rules required.
              </p>

              {/* Interactive Quick-Capture Composer */}
              <form
                onSubmit={handlePin}
                className="mt-8 rounded-2xl border-2 border-[#17151C] bg-white p-3.5 shadow-[5px_5px_0_#17151C]"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Jot a quick thought and pin it below..."
                    aria-label="Quick note text"
                    className="min-w-0 flex-1 bg-transparent px-2 py-2 text-[15.5px] font-medium text-[#17151C] outline-none placeholder:text-[#746D80]"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full border-2 border-[#17151C] bg-[#118A56] px-5 py-2 text-[14.5px] font-bold text-white shadow-[2px_2px_0_#17151C] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                  >
                    Pin note
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#E6E0D6] pt-3">
                  <span className="mr-1 text-[12.5px] font-bold text-[#5C5568]">
                    Tag:
                  </span>
                  {(["Idea", "Reading", "Voice", "Recipe"] as PinKind[]).map(
                    (kind) => {
                      const active = selectedKind === kind;
                      return (
                        <button
                          key={kind}
                          type="button"
                          onClick={() => setSelectedKind(kind)}
                          className={`rounded-full border-2 px-3 py-1 text-[12.5px] font-bold transition-colors ${
                            active
                              ? "border-[#17151C] shadow-[2px_2px_0_#17151C]"
                              : "border-transparent bg-[#F4F0E8] text-[#35303F] hover:border-[#17151C]/40"
                          }`}
                          style={
                            active
                              ? {
                                  backgroundColor: KIND_STYLE[kind].badge,
                                  color: KIND_STYLE[kind].badgeText,
                                }
                              : undefined
                          }
                        >
                          {kind}
                        </button>
                      );
                    }
                  )}
                </div>
              </form>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[4/3] w-full max-w-[460px]">
                <Image
                  src="/variants/with-design-skill/gemini-helium/images/riso-collage.jpg"
                  alt="Risograph collage illustration showing an open spiral notebook, linked index cards, a pencil, a cassette tape, a leafy sprig, and a cup of coffee"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 460px"
                  className="scale-[1.12] object-contain brightness-[1.04] contrast-[1.06] mix-blend-multiply"
                />
              </div>
            </div>
          </div>

          {/* Live Pinned Notes Scatter */}
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pins.slice(0, 8).map((pin) => {
              const style = KIND_STYLE[pin.kind];
              return (
                <article
                  key={pin.id}
                  className="rounded-[6px] border-2 border-[#17151C] p-5 shadow-[4px_4px_0_#17151C] transition-transform duration-200 hover:rotate-0"
                  style={{
                    backgroundColor: style.bg,
                    transform: `rotate(${pin.tilt}deg)`,
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full border border-[#17151C] px-2.5 py-0.5 text-[11.5px] font-bold"
                      style={{
                        backgroundColor: style.badge,
                        color: style.badgeText,
                      }}
                    >
                      {pin.kind}
                    </span>
                    <span className="text-[11.5px] font-semibold text-[#474052]">
                      {pin.meta}
                    </span>
                  </div>
                  <p className="mt-3.5 text-[15px] font-medium leading-[1.52] text-[#17151C]">
                    {pin.text}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Interactive Sorter Band */}
        <section
          id="sorter"
          className="border-y-2 border-[#17151C] bg-[#F9C80E] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div>
                <h2
                  className="max-w-[18ch] text-[clamp(2rem,3.8vw,3.1rem)] font-black leading-[1.03] tracking-[-0.03em] text-[#17151C]"
                  style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
                >
                  Dump first. Tidy up with one click.
                </h2>
                <p className="mt-3 max-w-[48ch] text-[16.5px] font-medium leading-[1.55] text-[#282430]">
                  Six loose notes from a noisy week. Press the button to group
                  them by context without dragging anything by hand.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSorted((prev) => !prev)}
                className="shrink-0 rounded-full border-2 border-[#17151C] bg-[#17151C] px-6 py-3 text-[15px] font-bold text-[#FFFDF7] transition-colors hover:bg-[#2347E8]"
              >
                {sorted ? "Scatter again" : "Sort my pile"}
              </button>
            </div>

            {!sorted ? (
              <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {SORT_NOTES.map((note) => (
                  <div
                    key={note.id}
                    className="rounded-[6px] border-2 border-[#17151C] bg-[#FFFDF7] p-5 shadow-[4px_4px_0_#17151C] transition-all duration-300"
                    style={{ transform: `rotate(${note.tilt}deg)` }}
                  >
                    <div className="flex items-center gap-2 text-[12px] font-bold text-[#4A4356]">
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-full border border-[#17151C]"
                        style={{ backgroundColor: note.tagColor }}
                        aria-hidden="true"
                      />
                      Unsorted note
                    </div>
                    <h3 className="mt-2 text-[17px] font-extrabold text-[#17151C]">
                      {note.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.52] text-[#373242]">
                      {note.snippet}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {(["Cooking", "Making", "Reading"] as SortGroup[]).map(
                  (group) => {
                    const items = SORT_NOTES.filter((n) => n.group === group);
                    const accent =
                      group === "Cooking"
                        ? "#2347E8"
                        : group === "Making"
                          ? "#D92B7A"
                          : "#118A56";
                    return (
                      <div
                        key={group}
                        className="rounded-xl border-2 border-[#17151C] bg-[#FFFDF7] p-5 shadow-[5px_5px_0_#17151C]"
                      >
                        <div className="flex items-center justify-between border-b-2 border-[#17151C] pb-3">
                          <h3
                            className="text-[22px] font-black"
                            style={{
                              fontFamily:
                                "var(--font-fraunces), Georgia, serif",
                            }}
                          >
                            {group}
                          </h3>
                          <span
                            className="rounded-full border border-[#17151C] px-2.5 py-0.5 text-[12px] font-bold text-white"
                            style={{ backgroundColor: accent }}
                          >
                            {items.length} notes
                          </span>
                        </div>
                        <div className="mt-4 space-y-3">
                          {items.map((note) => (
                            <div
                              key={note.id}
                              className="rounded-[6px] border border-[#17151C]/35 bg-[#FAF7EF] p-3.5"
                            >
                              <div className="text-[15px] font-extrabold text-[#17151C]">
                                {note.title}
                              </div>
                              <p className="mt-1 text-[13.5px] leading-[1.48] text-[#3B3646]">
                                {note.snippet}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            )}
          </div>
        </section>

        {/* Horizontal color-coded audience strips */}
        <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-24">
          <h2
            className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-black leading-[1.06] tracking-[-0.03em]"
            style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
          >
            Made for bouncy brains with too many tabs open
          </h2>

          <div className="mt-10 divide-y-2 divide-[#17151C] border-y-2 border-[#17151C]">
            <div className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-center">
              <span className="inline-flex w-fit rounded-full border-2 border-[#17151C] bg-[#118A56] px-3 py-1 text-[13px] font-bold text-white md:col-span-3">
                Students &amp; readers
              </span>
              <p className="text-[16.5px] font-medium leading-[1.55] text-[#282430] md:col-span-9">
                Keep lecture notes, textbook photos, and essay outlines next to
                each other so finals week never starts from a blank folder.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-center">
              <span className="inline-flex w-fit rounded-full border-2 border-[#17151C] bg-[#D92B7A] px-3 py-1 text-[13px] font-bold text-white md:col-span-3">
                Makers &amp; designers
              </span>
              <p className="text-[16.5px] font-medium leading-[1.55] text-[#282430] md:col-span-9">
                Toss in weird screenshots, voice rambles from walks, color notes,
                and measurements from the hardware store in one searchable spot.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-center">
              <span className="inline-flex w-fit rounded-full border-2 border-[#17151C] bg-[#2347E8] px-3 py-1 text-[13px] font-bold text-white md:col-span-3">
                Cooks &amp; tinkerers
              </span>
              <p className="text-[16.5px] font-medium leading-[1.55] text-[#282430] md:col-span-9">
                Track what worked on batch three of your tomato sauce, save
                half-remembered book titles, and stop texting notes to yourself.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section
          id="faq"
          className="border-t-2 border-[#17151C] bg-[#EBF5EF] py-20 lg:py-24"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:px-10">
            <div className="lg:col-span-4">
              <h2
                className="text-[clamp(1.9rem,3vw,2.5rem)] font-black leading-[1.06] tracking-[-0.03em]"
                style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
              >
                Quick answers
              </h2>
              <p className="mt-3 text-[15.5px] font-medium text-[#2E3A33]">
                No tricks, no lock-in, no confusing workspace tiers.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-xl border-2 border-[#17151C] bg-white shadow-[3px_3px_0_#17151C]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[16.5px] font-bold text-[#17151C]"
                    >
                      <span>{item.q}</span>
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#17151C] bg-[#F9C80E] text-[16px] font-black leading-none"
                        aria-hidden="true"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t-2 border-[#17151C]/15 px-5 pt-3 pb-4 text-[15.5px] leading-[1.6] text-[#323A36]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          className="border-t-2 border-[#17151C] bg-[#FFFDF7] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="rounded-2xl border-2 border-[#17151C] bg-white p-8 shadow-[6px_6px_0_#17151C]">
                <span className="inline-block rounded-full border border-[#17151C] bg-[#E7F4EC] px-3 py-1 text-[12.5px] font-bold text-[#118A56]">
                  Local computer
                </span>
                <h3
                  className="mt-4 text-[30px] font-black leading-tight"
                  style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
                >
                  Free forever
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.6] text-[#342F3E]">
                  Grab the Mac, Windows, or Linux app with unlimited notes,
                  instant search, local pinboards, and plain Markdown files.
                </p>
                <button
                  type="button"
                  className="mt-7 rounded-full border-2 border-[#17151C] bg-white px-5 py-2.5 text-[15px] font-bold text-[#17151C] shadow-[3px_3px_0_#17151C] transition-transform hover:-translate-y-0.5 hover:bg-[#F9C80E]"
                >
                  Download desktop app
                </button>
              </div>

              <div className="rounded-2xl border-2 border-[#17151C] bg-[#2347E8] p-8 text-white shadow-[6px_6px_0_#17151C]">
                <span className="inline-block rounded-full border border-[#17151C] bg-[#F9C80E] px-3 py-1 text-[12.5px] font-bold text-[#17151C]">
                  Everywhere sync
                </span>
                <h3
                  className="mt-4 text-[30px] font-black leading-tight tabular-nums"
                  style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
                >
                  $6 a month
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.6] text-white/92">
                  Add encrypted phone sync, quick voice capture on the go, photo
                  text extraction, and easy link sharing with friends.
                </p>
                <button
                  type="button"
                  className="mt-7 rounded-full border-2 border-[#17151C] bg-[#F9C80E] px-5 py-2.5 text-[15px] font-bold text-[#17151C] shadow-[3px_3px_0_#17151C] transition-transform hover:-translate-y-0.5"
                >
                  Start syncing
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-[#17151C] bg-[#FFFDF7] py-10 pb-24">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 text-[14px] font-semibold sm:flex-row sm:items-center lg:px-10">
          <span
            className="text-[19px] font-black"
            style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
          >
            Margin
          </span>
          <span className="text-[#4B4557]">
            Built for joyful curiosity and messy first drafts.
          </span>
        </div>
      </footer>
    </div>
  );
}
