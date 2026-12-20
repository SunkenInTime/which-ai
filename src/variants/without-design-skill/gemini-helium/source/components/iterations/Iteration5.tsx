"use client";

import { useMemo, useState } from "react";

const INITIAL_MD = `# Designing quiet tools

Notes written in plain text outlast every platform shift.
Keep ideas small enough to recombine inside [[evergreen-notes]].

## Reading threads
- Revisit [[attention-economy]] before writing Friday's memo
- Compare [[slip-box-method]] with flat timestamp logs

## Open tasks
- [x] Export old highlight archive to UTF-8 Markdown
- [ ] Draft section on [[local-first]] search speed

#systems #plain-text #craft`;

const SNIPPETS: Array<{ label: string; text: string }> = [
  {
    label: "+ Daily log",
    text: "\n\n## 2026-12-19 log\nNoticed faster recall when linking [[morning-pages]] to concrete projects. #daily",
  },
  {
    label: "+ Book quote",
    text: '\n\n> "Write notes for a stranger who shares your curiosity five years from now." — [[reading-notes]] #quotes',
  },
  {
    label: "+ Task",
    text: "\n- [ ] Prune orphaned drafts inside [[archive-index]]",
  },
];

type ArchTab = "storage" | "indexing" | "sync" | "export";

const ARCH_SPECS: Record<
  ArchTab,
  { fig: string; title: string; summary: string; lines: string[]; detail: string }
> = {
  storage: {
    fig: "FIG 02.1",
    title: "Directory-as-Database",
    summary:
      "Every note is a plain .md file with optional YAML frontmatter. Deleting Cairn leaves 100% of your archive intact and readable.",
    lines: [
      "~/vault/",
      "├── daily/2026-12-19.md        [UTF-8, 1.4 KB]",
      "├── notes/evergreen-notes.md   [UTF-8, 3.8 KB]",
      "├── notes/local-first.md       [UTF-8, 2.2 KB]",
      "├── assets/sketch-04.svg       [referenced]",
      "└── .cairn/cache.sqlite        [disposable index]",
    ],
    detail: "No binary blobs · Git-friendly line diffs · Zero import tax",
  },
  indexing: {
    fig: "FIG 02.2",
    title: "Incremental FTS5 + Link Graph",
    summary:
      "File-system watchers update only modified paragraphs. Backlinks, tags, and task states stay live in memory in under four milliseconds.",
    lines: [
      "fs.watch('~/vault/*.md')  ──▶  delta parser (0.3ms)",
      "                          ──▶  SQLite FTS5 trigram index",
      "                          ──▶  bidirectional edge table",
      "                          ──▶  query cache invalidated",
      "query('#systems')         ◀──  3.1ms p95 across 52k files",
    ],
    detail: "Disposable cache · Rebuild full 50k vault in 1.8s",
  },
  sync: {
    fig: "FIG 02.3",
    title: "Client-Encrypted Delta Relay",
    summary:
      "Changes encrypt locally before leaving your device. Relay servers store opaque ciphertext chunks — never titles, tags, or prose.",
    lines: [
      "[laptop]  edit.md  ──▶  XChaCha20-Poly1305 encrypt",
      "                   ──▶  opaque chunk (412 B)",
      "[relay]   stores blob only · zero plaintext keys",
      "[phone]   fetches chunk  ──▶  CRDT merge + decrypt",
      "                         ──▶  atomic file write",
    ],
    detail: "BYO sync supported (Git, iCloud, Syncthing, Dropbox)",
  },
  export: {
    fig: "FIG 02.4",
    title: "Lossless Compilation Pipeline",
    summary:
      "Compile any filtered subset of linked notes into clean static HTML essays, printable Tufte-style PDF monographs, or JSON graphs.",
    lines: [
      "$ cairn build --query '#evergreen' --out ./site",
      "  ✓ resolved 42 notes and 118 wikilinks",
      "  ✓ checked 0 broken internal references",
      "  ✓ wrote static HTML bundle (184 KB gzipped)",
      "  ✓ checksum sha256:9f2c...8b41",
    ],
    detail: "Deterministic builds · Scriptable CLI included",
  },
};

interface QueryPreset {
  id: string;
  expr: string;
  count: number;
  time: string;
  rows: Array<{ file: string; line: number; snippet: string; tags: string[] }>;
}

const QUERY_PRESETS: QueryPreset[] = [
  {
    id: "systems",
    expr: "#systems AND status:evergreen",
    count: 3,
    time: "2.4ms",
    rows: [
      {
        file: "notes/feedback-loops.md",
        line: 14,
        snippet: "Delayed signals hide small regressions until [[systems]] drift past equilibrium.",
        tags: ["#systems", "evergreen"],
      },
      {
        file: "notes/plain-text-longevity.md",
        line: 7,
        snippet: "Tools fade; clean UTF-8 conventions survive across operating [[systems]].",
        tags: ["#systems", "evergreen"],
      },
      {
        file: "notes/small-reversible-bets.md",
        line: 22,
        snippet: "Keep schema migrations additive so personal archives stay resilient.",
        tags: ["#systems", "evergreen"],
      },
    ],
  },
  {
    id: "attention",
    expr: "links:[[attention]]",
    count: 3,
    time: "1.9ms",
    rows: [
      {
        file: "reading/simone-weil.md",
        line: 31,
        snippet: "Unmixed [[attention]] waits without forcing an immediate summary.",
        tags: ["#reading"],
      },
      {
        file: "daily/2026-12-12.md",
        line: 9,
        snippet: "Quiet tools protect [[attention]] by refusing badges and feeds.",
        tags: ["#daily"],
      },
      {
        file: "drafts/calm-software.md",
        line: 45,
        snippet: "See [[attention]] notes before finalizing opening paragraph.",
        tags: ["#draft"],
      },
    ],
  },
  {
    id: "tasks",
    expr: "tasks:open this-week",
    count: 3,
    time: "1.6ms",
    rows: [
      {
        file: "projects/field-guide.md",
        line: 18,
        snippet: "- [ ] Verify cross-references across chapter 3 diagrams",
        tags: ["open"],
      },
      {
        file: "daily/2026-12-19.md",
        line: 11,
        snippet: "- [ ] Synthesize margin notes from reading log",
        tags: ["open"],
      },
      {
        file: "notes/archive-backup.md",
        line: 6,
        snippet: "- [ ] Run quarterly offline SHA-256 vault snapshot",
        tags: ["open"],
      },
    ],
  },
  {
    id: "recent",
    expr: "modified:last-7d",
    count: 3,
    time: "1.2ms",
    rows: [
      {
        file: "daily/2026-12-19.md",
        line: 1,
        snippet: "Captured three architectural notes on [[local-first]] indexing.",
        tags: ["today"],
      },
      {
        file: "notes/designing-quiet-tools.md",
        line: 4,
        snippet: "Merged two older cards regarding zero-latency keyboard search.",
        tags: ["2d ago"],
      },
      {
        file: "reading/tufte-visual-display.md",
        line: 19,
        snippet: "Maximize data-ink ratio inside small floating status bars.",
        tags: ["5d ago"],
      },
    ],
  },
];

function renderInlineTokens(text: string) {
  const tokens = text.split(/(\[\[[^\]]+\]\]|#[a-zA-Z0-9_-]+)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith("[[") && tok.endsWith("]]")) {
      return (
        <span
          key={i}
          className="rounded bg-[#DCE6FA] px-1 py-0.5 font-tech-mono text-[12px] text-[#1B4FD6]"
        >
          {tok}
        </span>
      );
    }
    if (tok.startsWith("#") && tok.length > 1) {
      return (
        <span
          key={i}
          className="rounded bg-[#E6ECE8] px-1.5 py-0.5 font-tech-mono text-[11.5px] text-[#1E7A4C]"
        >
          {tok}
        </span>
      );
    }
    return <span key={i}>{tok}</span>;
  });
}

export function Iteration5() {
  const [markdown, setMarkdown] = useState<string>(INITIAL_MD);
  const [archTab, setArchTab] = useState<ArchTab>("storage");
  const [queryId, setQueryId] = useState<string>("systems");

  const stats = useMemo(() => {
    const words = markdown.trim() ? markdown.trim().split(/\s+/).length : 0;
    const links = (markdown.match(/\[\[[^\]]+\]\]/g) ?? []).length;
    const tags = (markdown.match(/#[a-zA-Z0-9_-]+/g) ?? []).length;
    const openTasks = (markdown.match(/^- \[ \]/gm) ?? []).length;
    const uniqueLinks = Array.from(
      new Set(
        (markdown.match(/\[\[[^\]]+\]\]/g) ?? []).map((m) => m.slice(2, -2))
      )
    );
    return { words, links, tags, openTasks, uniqueLinks };
  }, [markdown]);

  const activeArch = ARCH_SPECS[archTab];
  const activeQuery =
    QUERY_PRESETS.find((q) => q.id === queryId) ?? QUERY_PRESETS[0];

  function toggleTaskLine(lineIndex: number) {
    const lines = markdown.split("\n");
    const target = lines[lineIndex];
    if (!target) return;
    if (target.startsWith("- [ ] ")) {
      lines[lineIndex] = target.replace("- [ ] ", "- [x] ");
    } else if (target.startsWith("- [x] ")) {
      lines[lineIndex] = target.replace("- [x] ", "- [ ] ");
    }
    setMarkdown(lines.join("\n"));
  }

  return (
    <div className="min-h-screen bg-[#F4F5F2] text-[#161B22] font-tech-sans selection:bg-[#1B4FD6]/20 selection:text-[#161B22]">
      {/* Editor Status Header */}
      <header className="sticky top-0 z-30 border-b border-[#CFD5CC] bg-[#F4F5F2]/94 backdrop-blur-md">
        <div className="mx-auto flex h-12 max-w-[1320px] items-center justify-between px-5 font-tech-mono text-[12px] md:px-8">
          <a href="#top" className="flex items-center gap-2.5 text-[#161B22]">
            <span className="inline-flex h-5 w-5 items-center justify-center bg-[#1B4FD6] text-[11px] font-semibold text-white">
              C
            </span>
            <span className="font-semibold">cairn</span>
            <span className="hidden text-[#68737F] sm:inline">/ v2.4.1</span>
          </a>

          <nav className="hidden items-center gap-5 text-[11.5px] text-[#525C68] md:flex">
            <a href="#scratchpad" className="hover:text-[#1B4FD6]">
              [01 scratchpad]
            </a>
            <a href="#architecture" className="hover:text-[#1B4FD6]">
              [02 engine]
            </a>
            <a href="#queries" className="hover:text-[#1B4FD6]">
              [03 query]
            </a>
            <a href="#pricing" className="hover:text-[#1B4FD6]">
              [04 pricing]
            </a>
          </nav>

          <a
            href="#pricing"
            className="inline-flex items-center gap-1.5 border border-[#1B4FD6] bg-[#1B4FD6] px-3 py-1 text-[11.5px] font-medium text-white transition-colors hover:bg-[#143CA8]"
          >
            <span>download</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* Blueprint Drafting Hero */}
        <section
          id="scratchpad"
          className="drafting-grid border-b border-[#CFD5CC] pt-12 pb-16 md:pt-16 md:pb-24"
        >
          <div className="mx-auto max-w-[1320px] px-5 md:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              {/* Left Monograph Copy */}
              <div className="lg:col-span-5 lg:pt-4">
                <div className="inline-flex items-center gap-2 border border-[#1B4FD6]/30 bg-white px-2.5 py-1 font-tech-mono text-[10.5px] text-[#1B4FD6]">
                  <span>FIG 01</span>
                  <span className="text-[#9AA5B2]">|</span>
                  <span>SECOND BRAIN ENGINE</span>
                </div>

                <h1 className="mt-5 font-tech-sans text-[38px] leading-[1.08] font-semibold tracking-[-0.03em] text-[#161B22] sm:text-[48px]">
                  Plain text notes that outlive every app.
                </h1>
                <p className="mt-5 text-[16px] leading-[1.68] text-[#4C5661]">
                  Cairn is a local-first knowledge notebook built on standard
                  UTF-8 Markdown, an embedded SQLite link graph, and zero
                  proprietary lock-in. Try editing the live buffer right here.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#pricing"
                    className="inline-flex items-center gap-2 bg-[#161B22] px-5 py-2.5 font-tech-mono text-[12px] font-medium text-white transition-colors hover:bg-[#1B4FD6]"
                  >
                    <span>./install cairn</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <a
                    href="#architecture"
                    className="inline-flex items-center gap-2 border border-[#BFC7BC] bg-white px-5 py-2.5 font-tech-mono text-[12px] font-medium text-[#161B22] transition-colors hover:border-[#1B4FD6] hover:text-[#1B4FD6]"
                  >
                    read spec
                  </a>
                </div>

                <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#CFD5CC] pt-6 font-tech-mono">
                  <div>
                    <dt className="text-[10px] text-[#68737F] uppercase">
                      Cold Launch
                    </dt>
                    <dd className="mt-1 text-[20px] font-semibold text-[#161B22]">
                      0.4s
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-[#68737F] uppercase">
                      FTS5 Search
                    </dt>
                    <dd className="mt-1 text-[20px] font-semibold text-[#1B4FD6]">
                      3.1ms
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-[#68737F] uppercase">
                      Lock-in
                    </dt>
                    <dd className="mt-1 text-[20px] font-semibold text-[#1E7A4C]">
                      0 bytes
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right Live Editable Markdown Split Buffer */}
              <div className="overflow-hidden border border-[#182026] bg-white shadow-[0_24px_60px_-30px_rgba(24,32,38,0.28)] lg:col-span-7">
                {/* Buffer Chrome */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#182026] bg-[#182026] px-4 py-2.5 font-tech-mono text-[11px] text-[#D8E0E8]">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#1E7A4C]" />
                    <span>buffer: vault/notes/quiet-tools.md</span>
                  </span>
                  <span className="text-[#8FA0B0]">editable live demo</span>
                </div>

                {/* Quick Snippet Toolbar */}
                <div className="flex flex-wrap items-center gap-1.5 border-b border-[#DDE2DA] bg-[#F8F9F7] px-3 py-2">
                  {SNIPPETS.map((snip) => (
                    <button
                      key={snip.label}
                      type="button"
                      onClick={() => setMarkdown((prev) => prev + snip.text)}
                      className="border border-[#CFD5CC] bg-white px-2.5 py-1 font-tech-mono text-[11px] text-[#37414C] transition-colors hover:border-[#1B4FD6] hover:text-[#1B4FD6]"
                    >
                      {snip.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setMarkdown(INITIAL_MD)}
                    className="ml-auto px-2 py-1 font-tech-mono text-[10.5px] text-[#68737F] hover:text-[#161B22]"
                  >
                    reset
                  </button>
                </div>

                {/* Split Editor + Live Preview */}
                <div className="grid sm:grid-cols-2">
                  <div className="border-b border-[#DDE2DA] bg-[#FCFCFA] sm:border-r sm:border-b-0">
                    <div className="border-b border-[#ECEFEA] px-3 py-1.5 font-tech-mono text-[10px] tracking-[0.1em] text-[#68737F] uppercase">
                      Source (.md)
                    </div>
                    <textarea
                      value={markdown}
                      onChange={(e) => setMarkdown(e.target.value)}
                      spellCheck={false}
                      aria-label="Live Markdown note editor"
                      className="h-[368px] w-full resize-none bg-transparent p-4 font-tech-mono text-[11.5px] leading-[1.58] text-[#161B22] focus:outline-none"
                    />
                  </div>

                  <div className="bg-white">
                    <div className="border-b border-[#ECEFEA] px-3 py-1.5 font-tech-mono text-[10px] tracking-[0.1em] text-[#1B4FD6] uppercase">
                      Rendered Preview
                    </div>
                    <div className="h-[368px] overflow-y-auto p-4 text-[13px] leading-[1.55] text-[#283038]">
                      {markdown.split("\n").map((line, i) => {
                        if (line.startsWith("# ")) {
                          return (
                            <h3
                              key={i}
                              className="mb-2 text-[19px] font-semibold tracking-[-0.02em] text-[#161B22]"
                            >
                              {line.slice(2)}
                            </h3>
                          );
                        }
                        if (line.startsWith("## ")) {
                          return (
                            <h4
                              key={i}
                              className="mt-4 mb-1.5 font-tech-mono text-[11px] font-semibold tracking-[0.08em] text-[#1B4FD6] uppercase"
                            >
                              {line.slice(3)}
                            </h4>
                          );
                        }
                        if (line.startsWith("> ")) {
                          return (
                            <blockquote
                              key={i}
                              className="my-2 border-l-2 border-[#1B4FD6] bg-[#F4F7FD] py-1.5 pr-2 pl-3 italic text-[#36414C]"
                            >
                              {renderInlineTokens(line.slice(2))}
                            </blockquote>
                          );
                        }
                        if (line.startsWith("- [ ] ") || line.startsWith("- [x] ")) {
                          const checked = line.startsWith("- [x] ");
                          return (
                            <label
                              key={i}
                              className="flex cursor-pointer items-start gap-2 py-0.5"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleTaskLine(i)}
                                className="mt-1 accent-[#1B4FD6]"
                              />
                              <span className={checked ? "text-[#7A8490] line-through" : ""}>
                                {renderInlineTokens(line.slice(6))}
                              </span>
                            </label>
                          );
                        }
                        if (line.startsWith("- ")) {
                          return (
                            <p key={i} className="py-0.5 pl-3">
                              <span className="mr-2 text-[#1B4FD6]">•</span>
                              {renderInlineTokens(line.slice(2))}
                            </p>
                          );
                        }
                        if (!line.trim()) {
                          return <div key={i} className="h-2" />;
                        }
                        return (
                          <p key={i} className="mb-1.5">
                            {renderInlineTokens(line)}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Status Bar Telemetry */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE2DA] bg-[#F4F5F2] px-4 py-2 font-tech-mono text-[10.5px] text-[#525C68]">
                  <div className="flex flex-wrap items-center gap-4 tabular-nums">
                    <span>{stats.words} words</span>
                    <span className="text-[#1B4FD6]">{stats.links} [[links]]</span>
                    <span className="text-[#1E7A4C]">{stats.tags} #tags</span>
                    <span>{stats.openTasks} open tasks</span>
                  </div>
                  <span className="hidden max-w-[240px] truncate text-[#68737F] md:inline">
                    links: {stats.uniqueLinks.slice(0, 3).join(", ") || "none"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Architecture Tabs */}
        <section
          id="architecture"
          className="border-b border-[#CFD5CC] bg-white py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1320px] px-5 md:px-8">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#DDE2DA] pb-6">
              <div>
                <p className="font-tech-mono text-[11px] font-semibold tracking-[0.12em] text-[#1B4FD6] uppercase">
                  FIG 02 · Architecture
                </p>
                <h2 className="mt-2 text-[32px] font-semibold tracking-[-0.025em] text-[#161B22] sm:text-[38px]">
                  Inspectable from disk to pixel.
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { key: "storage", label: "01 Storage" },
                    { key: "indexing", label: "02 Indexing" },
                    { key: "sync", label: "03 Sync" },
                    { key: "export", label: "04 Export" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setArchTab(tab.key)}
                    className={`border px-3.5 py-2 font-tech-mono text-[11.5px] transition-colors ${
                      archTab === tab.key
                        ? "border-[#1B4FD6] bg-[#1B4FD6] text-white"
                        : "border-[#CFD5CC] bg-[#F4F5F2] text-[#3B444E] hover:border-[#1B4FD6]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <span className="font-tech-mono text-[11px] text-[#1B4FD6]">
                    {activeArch.fig}
                  </span>
                  <h3 className="mt-2 text-[26px] font-semibold tracking-[-0.02em] text-[#161B22]">
                    {activeArch.title}
                  </h3>
                  <p className="mt-4 text-[15.5px] leading-[1.7] text-[#4C5661]">
                    {activeArch.summary}
                  </p>
                </div>
                <p className="mt-8 border-t border-dashed border-[#CFD5CC] pt-4 font-tech-mono text-[11px] text-[#525C68]">
                  {activeArch.detail}
                </p>
              </div>

              <div className="overflow-x-auto border border-[#182026] bg-[#182026] p-6 font-tech-mono text-[12.5px] leading-[1.9] text-[#E4EBF2] lg:col-span-7">
                {activeArch.lines.map((line, i) => (
                  <pre key={i} className="whitespace-pre">
                    <span className="mr-4 select-none text-[#5F7182]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={
                        line.includes("3.1ms") || line.includes("✓")
                          ? "text-[#6CE09C]"
                          : line.includes("──▶")
                            ? "text-[#8CB4FF]"
                            : ""
                      }
                    >
                      {line}
                    </span>
                  </pre>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Query Explorer */}
        <section
          id="queries"
          className="border-b border-[#CFD5CC] bg-[#F4F5F2] py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1320px] px-5 md:px-8">
            <div className="mb-8">
              <p className="font-tech-mono text-[11px] font-semibold tracking-[0.12em] text-[#1B4FD6] uppercase">
                FIG 03 · Query Language
              </p>
              <h2 className="mt-2 text-[32px] font-semibold tracking-[-0.025em] text-[#161B22]">
                Ask structured questions across decades of notes.
              </h2>
            </div>

            <div className="mb-5 flex flex-wrap gap-2">
              {QUERY_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setQueryId(preset.id)}
                  className={`border px-3.5 py-2 font-tech-mono text-[12px] transition-colors ${
                    queryId === preset.id
                      ? "border-[#1B4FD6] bg-[#DCE6FA] text-[#1B4FD6]"
                      : "border-[#CFD5CC] bg-white text-[#4C5661] hover:border-[#1B4FD6]"
                  }`}
                >
                  {preset.expr}
                </button>
              ))}
            </div>

            <div className="border border-[#CFD5CC] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE2DA] bg-[#F8F9F7] px-5 py-3 font-tech-mono text-[11.5px]">
                <span className="text-[#161B22]">
                  $ cairn query{" "}
                  <span className="text-[#1B4FD6]">&quot;{activeQuery.expr}&quot;</span>
                </span>
                <span className="text-[#1E7A4C]">
                  {activeQuery.count} matches · {activeQuery.time}
                </span>
              </div>

              <div className="divide-y divide-[#ECEFEA]">
                {activeQuery.rows.map((row) => (
                  <div
                    key={`${row.file}-${row.line}`}
                    className="grid gap-3 px-5 py-4 md:grid-cols-12 md:items-baseline"
                  >
                    <div className="font-tech-mono text-[12px] text-[#1B4FD6] md:col-span-4">
                      {row.file}
                      <span className="text-[#87929E]">:{row.line}</span>
                    </div>
                    <p className="text-[14px] text-[#283038] md:col-span-6">
                      {renderInlineTokens(row.snippet)}
                    </p>
                    <div className="flex flex-wrap gap-1.5 md:col-span-2 md:justify-end">
                      {row.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#DDE2DA] bg-[#F4F5F2] px-2 py-0.5 font-tech-mono text-[10px] text-[#525C68]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Comparison Table */}
        <section id="pricing" className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[1160px] px-5 md:px-8">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-tech-mono text-[11px] font-semibold tracking-[0.12em] text-[#1B4FD6] uppercase">
                  FIG 04 · Licensing
                </p>
                <h2 className="mt-2 text-[32px] font-semibold tracking-[-0.025em] text-[#161B22]">
                  Free core forever. Pay only for relay storage.
                </h2>
              </div>
              <span className="font-tech-mono text-[11px] text-[#68737F]">
                MIT-licensed parser &amp; CLI
              </span>
            </div>

            <div className="grid border border-[#182026] md:grid-cols-3">
              {[
                {
                  name: "Local",
                  code: "TIER 01",
                  price: "$0",
                  note: "MIT core + desktop apps",
                  items: [
                    "Unlimited Markdown vaults",
                    "FTS5 search & graph view",
                    "CLI export & Git workflows",
                  ],
                  cta: "Download binary",
                  featured: false,
                },
                {
                  name: "Sync",
                  code: "TIER 02",
                  price: "$6",
                  note: "per month · E2EE relay",
                  items: [
                    "Everything in Local",
                    "End-to-end encrypted relay",
                    "macOS, Linux, Windows & iOS",
                    "10 GB encrypted assets",
                  ],
                  cta: "Start 30-day trial",
                  featured: true,
                },
                {
                  name: "Archive+",
                  code: "TIER 03",
                  price: "$12",
                  note: "per month · long-term",
                  items: [
                    "Everything in Sync",
                    "100 GB PDF & audio archive",
                    "Static publishing hosting",
                  ],
                  cta: "Upgrade to Archive+",
                  featured: false,
                },
              ].map((tier, idx) => (
                <div
                  key={tier.name}
                  className={`flex flex-col justify-between p-8 ${
                    idx < 2 ? "border-b border-[#182026] md:border-r md:border-b-0" : ""
                  } ${tier.featured ? "bg-[#F4F7FD]" : "bg-white"}`}
                >
                  <div>
                    <div className="flex items-center justify-between font-tech-mono text-[10.5px] uppercase">
                      <span className="text-[#68737F]">{tier.code}</span>
                      {tier.featured && (
                        <span className="bg-[#1B4FD6] px-2 py-0.5 text-white">
                          recommended
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 text-[24px] font-semibold text-[#161B22]">
                      {tier.name}
                    </h3>
                    <div className="mt-3 flex items-baseline gap-2 font-tech-mono">
                      <span className="text-[40px] leading-none font-semibold text-[#161B22]">
                        {tier.price}
                      </span>
                      <span className="text-[11px] text-[#68737F]">
                        {tier.note}
                      </span>
                    </div>
                    <ul className="mt-7 space-y-2.5 border-t border-[#DDE2DA] pt-6 font-tech-mono text-[12px] text-[#3B444E]">
                      {tier.items.map((item) => (
                        <li key={item}>[✓] {item}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    className={`mt-9 w-full border py-2.5 font-tech-mono text-[12px] font-medium transition-colors ${
                      tier.featured
                        ? "border-[#1B4FD6] bg-[#1B4FD6] text-white hover:bg-[#143CA8]"
                        : "border-[#182026] bg-white text-[#161B22] hover:bg-[#182026] hover:text-white"
                    }`}
                  >
                    {tier.cta} →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Monospace Checksum Footer */}
      <footer className="border-t border-[#CFD5CC] bg-[#F4F5F2] py-10 pb-24 font-tech-mono text-[11px] text-[#525C68]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-5 md:px-8">
          <span>cairn v2.4.1 · Edition 05 — Terminal Monograph</span>
          <span>MIT core · sha256:9f2c4e...8b41 · plain text forever</span>
        </div>
      </footer>
    </div>
  );
}
