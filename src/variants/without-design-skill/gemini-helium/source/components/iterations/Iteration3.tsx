"use client";

import { useState } from "react";

type StageKey = "CAPTURE" | "LINK" | "RETRIEVE" | "PUBLISH";

const STAGES: Record<
  StageKey,
  { num: string; title: string; line: string; code: string; metric: string }
> = {
  CAPTURE: {
    num: "01",
    title: "Zero-friction intake",
    line: "One global shortcut appends a timestamped thought, URL, or voice transcript straight into today's index card.",
    code: "INBOX → /daily/2026-12-19.md",
    metric: "0.4s launch",
  },
  LINK: {
    num: "02",
    title: "Structural cross-indexing",
    line: "Every [[reference]] builds a live two-way ledger. Ideas cluster into subjects without forcing nested folders.",
    code: "LINKS → 14 backlinks resolved",
    metric: "2-way graph",
  },
  RETRIEVE: {
    num: "03",
    title: "Deterministic lookup",
    line: "Exact phrase, tag, and date queries resolve against your local vault in single-digit milliseconds, offline.",
    code: "QUERY → tag:design status:evergreen",
    metric: "3.8ms search",
  },
  PUBLISH: {
    num: "04",
    title: "Clean archival output",
    line: "Export any connected thread as a typeset HTML essay, plain PDF dossier, or portable Markdown archive.",
    code: "EXPORT → essay-bundle.zip",
    metric: "100% open",
  },
};

const RAW_ENTRIES = [
  {
    stamp: "08:14",
    src: "VOICE MEMO",
    text: "re-read Rams ten principles before the nav redesign — cut anything that just announces itself.",
  },
  {
    stamp: "11:42",
    src: "BOOK CLIP",
    text: "Müller-Brockmann p.64: 'The grid system is an aid, not a guarantee. It permits a number of possible uses.'",
  },
  {
    stamp: "15:09",
    src: "URL SNIPPET",
    text: "notes-on-constraint.org — small permanent boundaries reduce decision fatigue across multi-year projects.",
  },
  {
    stamp: "21:30",
    src: "DESK LOG",
    text: "link this to the quiet-tools essay and compare against cluttered workspace apps.",
  },
];

const SPECS = [
  { label: "STORAGE FORMAT", value: "Plain UTF-8 Markdown + YAML frontmatter" },
  { label: "SEARCH ENGINE", value: "Embedded local SQLite FTS5 index" },
  { label: "MAX VAULT SIZE", value: "250,000+ notes tested on laptop hardware" },
  { label: "ENCRYPTION", value: "Optional zero-knowledge XChaCha20-Poly1305" },
  { label: "EXPORT OPTIONS", value: "Original folder, static HTML, JSON graph, PDF" },
  { label: "PLATFORMS", value: "macOS (Universal), Linux, Windows, iOS" },
];

export function Iteration3() {
  const [activeStage, setActiveStage] = useState<StageKey>("CAPTURE");
  const [mode, setMode] = useState<"raw" | "synthesized">("synthesized");

  const stage = STAGES[activeStage];

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111111] font-sans selection:bg-[#E8431A] selection:text-white">
      {/* Rigid Swiss Top Bar */}
      <header className="sticky top-0 z-30 border-b-[1.5px] border-[#111111] bg-[#FAFAF8]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-stretch md:grid-cols-12">
          <a
            href="#top"
            className="flex h-14 items-center gap-2.5 border-r-[1.5px] border-[#111111] px-5 md:col-span-3"
          >
            <span className="h-3.5 w-3.5 bg-[#E8431A]" aria-hidden="true" />
            <span className="font-sans text-[15px] font-bold tracking-[0.14em] uppercase">
              Cairn
            </span>
            <span className="ml-auto hidden font-mono text-[10px] text-[#666662] lg:inline">
              SYS.03
            </span>
          </a>

          <nav className="hidden items-stretch md:col-span-7 md:grid md:grid-cols-4">
            {[
              { label: "SYSTEM", href: "#system" },
              { label: "TRANSFORM", href: "#transform" },
              { label: "SPECS", href: "#specs" },
              { label: "PRICING", href: "#pricing" },
            ].map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                className={`flex h-14 items-center justify-center font-mono text-[11px] font-medium tracking-[0.12em] transition-colors hover:bg-[#111111] hover:text-white ${
                  i < 3 ? "border-r-[1.5px] border-[#111111]" : "border-r-[1.5px] border-[#111111]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#pricing"
            className="flex h-14 items-center justify-center gap-2 bg-[#E8431A] px-5 font-mono text-[11.5px] font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#111111] md:col-span-2"
          >
            <span>Start</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* Exposed 12-Col Swiss Hero */}
        <section className="border-b-[1.5px] border-[#111111]">
          <div className="mx-auto grid max-w-[1440px] lg:grid-cols-12">
            {/* Left Monumental Headline */}
            <div className="flex flex-col justify-between border-b-[1.5px] border-[#111111] px-6 py-12 sm:px-10 md:py-16 lg:col-span-8 lg:border-r-[1.5px] lg:border-b-0 lg:px-12 lg:py-20">
              <div>
                <div className="mb-6 flex items-center gap-4 font-mono text-[11px] tracking-[0.14em] uppercase">
                  <span className="bg-[#111111] px-2.5 py-1 text-white">
                    INDEX 2026
                  </span>
                  <span className="text-[#52524E]">
                    SECOND-BRAIN ARCHITECTURE / PLAIN TEXT
                  </span>
                </div>

                <h1 className="font-sans text-[52px] leading-[0.94] font-black tracking-[-0.045em] text-[#111111] uppercase sm:text-[74px] xl:text-[96px]">
                  Order for
                  <br />
                  restless
                  <br />
                  minds<span className="text-[#E8431A]">.</span>
                </h1>
              </div>

              <div className="mt-10 grid items-end gap-8 border-t-[1.5px] border-[#111111] pt-8 sm:grid-cols-12">
                <p className="text-[16px] leading-[1.55] font-medium text-[#3A3A37] sm:col-span-7">
                  A disciplined note-taking system for researchers, designers, and
                  writers. Capture fragments, enforce clear links, retrieve any
                  thought in under four milliseconds.
                </p>
                <div className="flex flex-wrap gap-3 sm:col-span-5 sm:justify-end">
                  <a
                    href="#pricing"
                    className="inline-flex items-center border-[1.5px] border-[#111111] bg-[#111111] px-5 py-3 font-mono text-[11.5px] font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#E8431A] hover:border-[#E8431A]"
                  >
                    Download v2.4
                  </a>
                  <a
                    href="#transform"
                    className="inline-flex items-center border-[1.5px] border-[#111111] bg-white px-5 py-3 font-mono text-[11.5px] font-semibold tracking-[0.08em] text-[#111111] uppercase transition-colors hover:bg-[#EAEAE4]"
                  >
                    Inspect flow
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive Daily Index Stack */}
            <aside className="flex flex-col bg-[#F1F1EC] lg:col-span-4">
              <div className="flex items-end justify-between border-b-[1.5px] border-[#111111] px-6 py-5">
                <div>
                  <p className="font-mono text-[10.5px] tracking-[0.14em] text-[#5C5C58] uppercase">
                    Daily Index Card
                  </p>
                  <p className="mt-1 font-mono text-[11.5px] font-medium text-[#E8431A]">
                    SATURDAY · DEC 2026
                  </p>
                </div>
                <span className="font-poster text-[74px] leading-[0.82] tracking-[0.01em] text-[#111111]">
                  19.12
                </span>
              </div>

              {/* 4 Stage Buttons */}
              <div className="grid grid-cols-2 border-b-[1.5px] border-[#111111]">
                {(["CAPTURE", "LINK", "RETRIEVE", "PUBLISH"] as StageKey[]).map(
                  (key, idx) => {
                    const active = activeStage === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveStage(key)}
                        className={`flex items-center justify-between px-4 py-3.5 text-left font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                          idx % 2 === 0 ? "border-r-[1.5px] border-[#111111]" : ""
                        } ${idx < 2 ? "border-b-[1.5px] border-[#111111]" : ""} ${
                          active
                            ? "bg-[#E8431A] text-white"
                            : "bg-[#FAFAF8] text-[#111111] hover:bg-[#111111] hover:text-white"
                        }`}
                      >
                        <span>{key}</span>
                        <span className="opacity-70">{STAGES[key].num}</span>
                      </button>
                    );
                  }
                )}
              </div>

              {/* Active Stage Detail */}
              <div className="flex flex-1 flex-col justify-between bg-[#FAFAF8] p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-poster text-[64px] leading-none text-[#E8431A]">
                      {stage.num}
                    </span>
                    <span className="border-[1.5px] border-[#111111] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase">
                      {stage.metric}
                    </span>
                  </div>
                  <h2 className="mt-4 text-[24px] font-extrabold tracking-[-0.025em] text-[#111111] uppercase">
                    {stage.title}
                  </h2>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-[#454542]">
                    {stage.line}
                  </p>
                </div>

                <div className="mt-8 border-t-[1.5px] border-[#111111] pt-3.5 font-mono text-[11.5px] text-[#111111]">
                  {stage.code}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Orange Signal Strip */}
        <div
          className="overflow-hidden border-b-[1.5px] border-[#111111] bg-[#E8431A] py-3 text-white"
          aria-hidden="true"
        >
          <div className="animate-swiss-marquee font-mono text-[11.5px] font-semibold tracking-[0.16em] uppercase">
            {Array.from({ length: 2 }).map((_, loopIdx) => (
              <div key={loopIdx} className="flex items-center gap-10 pr-10">
                <span>Plain Markdown</span>
                <span>■</span>
                <span>100% Offline Engine</span>
                <span>■</span>
                <span>Zero Vendor Lock-In</span>
                <span>■</span>
                <span>Bidirectional Links</span>
                <span>■</span>
                <span>Sub-4ms Recall</span>
                <span>■</span>
                <span>End-to-End Encrypted Sync</span>
                <span>■</span>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Column Numbered Capabilities */}
        <section id="system" className="border-b-[1.5px] border-[#111111]">
          <div className="mx-auto grid max-w-[1440px] sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                title: "Atomic Cards",
                body: "One idea per file. Clean YAML headers and crisp Markdown keep long archives readable decades later.",
                glyph: (
                  <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" aria-hidden="true">
                    <rect x="4" y="4" width="22" height="22" stroke="#111111" strokeWidth="2.5" />
                    <rect x="14" y="14" width="22" height="22" fill="#E8431A" />
                  </svg>
                ),
              },
              {
                num: "02",
                title: "Explicit Graph",
                body: "See exactly which premises feed which conclusions. Zero black-box recommendation feeds.",
                glyph: (
                  <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" aria-hidden="true">
                    <circle cx="9" cy="10" r="5" fill="#111111" />
                    <circle cx="31" cy="10" r="5" stroke="#111111" strokeWidth="2.5" />
                    <circle cx="20" cy="31" r="6" fill="#E8431A" />
                    <line x1="13" y1="13" x2="17" y2="26" stroke="#111111" strokeWidth="2" />
                    <line x1="27" y1="13" x2="23" y2="26" stroke="#111111" strokeWidth="2" />
                    <line x1="14" y1="10" x2="26" y2="10" stroke="#111111" strokeWidth="2" />
                  </svg>
                ),
              },
              {
                num: "03",
                title: "Instant Recall",
                body: "Keyboard-driven full-text search indexes PDFs, daily notes, and citations locally with zero latency.",
                glyph: (
                  <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" aria-hidden="true">
                    <circle cx="17" cy="17" r="11" stroke="#111111" strokeWidth="2.5" />
                    <circle cx="17" cy="17" r="4" fill="#E8431A" />
                    <line x1="25" y1="25" x2="36" y2="36" stroke="#111111" strokeWidth="3" />
                  </svg>
                ),
              },
              {
                num: "04",
                title: "Open Exit",
                body: "No proprietary database required to read your life's notes. Every entry lives as a standard file.",
                glyph: (
                  <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" aria-hidden="true">
                    <rect x="4" y="6" width="32" height="28" stroke="#111111" strokeWidth="2.5" />
                    <line x1="12" y1="20" x2="29" y2="20" stroke="#E8431A" strokeWidth="3" />
                    <polyline points="22,13 29,20 22,27" stroke="#E8431A" strokeWidth="3" />
                  </svg>
                ),
              },
            ].map((cell, idx) => (
              <div
                key={cell.num}
                className={`flex flex-col justify-between p-8 sm:p-10 ${
                  idx < 3 ? "lg:border-r-[1.5px] lg:border-[#111111]" : ""
                } ${idx % 2 === 0 ? "sm:border-r-[1.5px] sm:border-[#111111]" : ""} ${
                  idx < 2 ? "border-b-[1.5px] border-[#111111] lg:border-b-0" : idx === 2 ? "border-b-[1.5px] border-[#111111] sm:border-b-0" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-poster text-[68px] leading-[0.85] text-[#111111]">
                    {cell.num}
                  </span>
                  {cell.glyph}
                </div>
                <div className="mt-10">
                  <h3 className="text-[20px] font-extrabold tracking-[-0.02em] uppercase">
                    {cell.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-[#454542]">
                    {cell.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Raw vs Synthesized Toggle */}
        <section
          id="transform"
          className="border-b-[1.5px] border-[#111111] bg-[#F1F1EC] py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1280px] px-6 md:px-10">
            <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#E8431A] uppercase">
                  Transformation Engine
                </p>
                <h2 className="mt-2 text-[36px] leading-[1.02] font-black tracking-[-0.035em] uppercase sm:text-[48px]">
                  Noise in. Clarity out.
                </h2>
              </div>

              {/* Braun-inspired segmented switch */}
              <div
                className="inline-flex border-[1.5px] border-[#111111] bg-white p-1"
                role="tablist"
                aria-label="Compare raw capture and synthesized note"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "raw"}
                  onClick={() => setMode("raw")}
                  className={`px-5 py-2.5 font-mono text-[11.5px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                    mode === "raw"
                      ? "bg-[#111111] text-white"
                      : "text-[#111111] hover:bg-[#EAEAE4]"
                  }`}
                >
                  Raw Capture
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "synthesized"}
                  onClick={() => setMode("synthesized")}
                  className={`px-5 py-2.5 font-mono text-[11.5px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                    mode === "synthesized"
                      ? "bg-[#E8431A] text-white"
                      : "text-[#111111] hover:bg-[#EAEAE4]"
                  }`}
                >
                  Synthesized Note
                </button>
              </div>
            </div>

            <div className="border-[2px] border-[#111111] bg-[#111111] text-[#FAFAF8]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/20 px-6 py-3 font-mono text-[11px] uppercase">
                <span className="flex items-center gap-2.5">
                  <span
                    className={`h-2.5 w-2.5 ${
                      mode === "raw" ? "bg-[#FAFAF8]" : "bg-[#E8431A]"
                    }`}
                  />
                  <span>
                    {mode === "raw"
                      ? "STATE: UNSORTED STREAM (4 FRAGMENTS)"
                      : "STATE: PERMANENT CARD · REF 19.12.A"}
                  </span>
                </span>
                <span className="text-white/55">
                  ~/vault/{mode === "raw" ? "inbox.log" : "grid-discipline.md"}
                </span>
              </div>

              {mode === "raw" ? (
                <div className="divide-y divide-white/15">
                  {RAW_ENTRIES.map((entry) => (
                    <div
                      key={entry.stamp}
                      className="grid gap-3 px-6 py-5 sm:grid-cols-12 sm:items-baseline"
                    >
                      <span className="font-mono text-[12px] text-[#E8431A] sm:col-span-2">
                        {entry.stamp}
                      </span>
                      <span className="font-mono text-[10.5px] tracking-[0.1em] text-white/55 sm:col-span-2">
                        {entry.src}
                      </span>
                      <p className="font-mono text-[13.5px] leading-[1.6] text-white/90 sm:col-span-8">
                        {entry.text}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <p className="font-mono text-[11px] text-[#E8431A] uppercase">
                      Thesis
                    </p>
                    <h3 className="mt-2 text-[28px] leading-[1.15] font-bold tracking-[-0.025em] text-white sm:text-[34px]">
                      Strong grids liberate writing instead of constraining it.
                    </h3>
                    <p className="mt-5 text-[16px] leading-[1.7] text-white/80">
                      Consistent structure removes repetitive layout decisions —
                      freeing cognitive bandwidth for argument, evidence, and
                      synthesis. Across multi-year archives, predictable templates
                      make revisiting old ideas effortless.
                    </p>
                  </div>
                  <div className="border-t border-white/20 pt-6 font-mono text-[12px] lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                    <p className="text-[10.5px] tracking-[0.12em] text-white/50 uppercase">
                      Linked Concepts
                    </p>
                    <ul className="mt-3 space-y-2 text-[#FAFAF8]">
                      <li>→ [[dieter-rams-restraint]]</li>
                      <li>→ [[quiet-tools-essay]]</li>
                      <li>→ [[decision-fatigue]]</li>
                    </ul>
                    <p className="mt-6 text-[10.5px] tracking-[0.12em] text-white/50 uppercase">
                      Source Count
                    </p>
                    <p className="mt-1 font-poster text-[42px] leading-none text-[#E8431A]">
                      04
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* High-Contrast Black Technical Spec Sheet */}
        <section
          id="specs"
          className="border-b-[1.5px] border-[#111111] bg-[#111111] py-20 text-[#FAFAF8]"
        >
          <div className="mx-auto max-w-[1280px] px-6 md:px-10">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/25 pb-6">
              <h2 className="font-sans text-[38px] leading-none font-black tracking-[-0.03em] uppercase sm:text-[50px]">
                Specification<span className="text-[#E8431A]">.</span>
              </h2>
              <span className="font-mono text-[11px] tracking-[0.14em] text-white/60 uppercase">
                Doc № C-240 · Rev 12/2026
              </span>
            </div>

            <div className="divide-y divide-white/20 border-b border-white/20">
              {SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:items-center"
                >
                  <span className="font-mono text-[11.5px] tracking-[0.12em] text-[#E8431A] sm:col-span-4">
                    {spec.label}
                  </span>
                  <span className="text-[16px] font-medium text-white sm:col-span-8">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Block Pricing */}
        <section id="pricing" className="border-b-[1.5px] border-[#111111]">
          <div className="mx-auto max-w-[1440px]">
            <div className="border-b-[1.5px] border-[#111111] px-6 py-12 sm:px-10">
              <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#E8431A] uppercase">
                Licenses
              </p>
              <h2 className="mt-2 text-[40px] leading-none font-black tracking-[-0.035em] uppercase sm:text-[52px]">
                Three plans. No fine print.
              </h2>
            </div>

            <div className="grid md:grid-cols-3">
              {[
                {
                  idx: "01",
                  name: "SOLO",
                  price: "$0",
                  period: "PERMANENT",
                  features: [
                    "Unlimited local Markdown cards",
                    "Full bidirectional graph",
                    "Sub-4ms offline search",
                  ],
                  cta: "GET SOLO",
                  orange: false,
                },
                {
                  idx: "02",
                  name: "ARCHIVE",
                  price: "$9",
                  period: "PER MONTH",
                  features: [
                    "Everything in Solo",
                    "Encrypted multi-device sync",
                    "10-year version snapshots",
                    "Static essay publishing",
                  ],
                  cta: "START ARCHIVE",
                  orange: true,
                },
                {
                  idx: "03",
                  name: "STUDIO",
                  price: "$16",
                  period: "PER SEAT",
                  features: [
                    "Everything in Archive",
                    "Shared team research index",
                    "Priority human support",
                  ],
                  cta: "GET STUDIO",
                  orange: false,
                },
              ].map((plan, i) => (
                <div
                  key={plan.name}
                  className={`flex flex-col justify-between p-8 sm:p-10 ${
                    i < 2 ? "border-b-[1.5px] border-[#111111] md:border-r-[1.5px] md:border-b-0" : ""
                  } ${plan.orange ? "bg-[#E8431A] text-white" : "bg-[#FAFAF8]"}`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase">
                      <span>{plan.idx} / {plan.name}</span>
                      <span>{plan.period}</span>
                    </div>
                    <p className="mt-6 font-poster text-[88px] leading-[0.86]">
                      {plan.price}
                    </p>
                    <ul
                      className={`mt-8 space-y-3 border-t-[1.5px] pt-6 text-[14.5px] font-medium ${
                        plan.orange ? "border-white/40" : "border-[#111111]"
                      }`}
                    >
                      {plan.features.map((feat) => (
                        <li key={feat}>+ {feat}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    className={`mt-10 w-full border-[1.5px] py-3.5 font-mono text-[12px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                      plan.orange
                        ? "border-white bg-[#111111] text-white hover:bg-white hover:text-[#111111]"
                        : "border-[#111111] bg-transparent text-[#111111] hover:bg-[#111111] hover:text-white"
                    }`}
                  >
                    {plan.cta} →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Architectural Poster Footer */}
      <footer className="bg-[#FAFAF8] pt-12 pb-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
          <div className="overflow-hidden border-b-[1.5px] border-[#111111] pb-4">
            <p className="font-poster text-[22vw] leading-[0.78] tracking-[-0.01em] text-[#111111] sm:text-[180px] lg:text-[230px]">
              CAIRN<span className="text-[#E8431A]">.</span>
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase text-[#52524E]">
            <span>Edition 03 — Swiss Signal</span>
            <span>Built for permanence · © 2026 Cairn</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
