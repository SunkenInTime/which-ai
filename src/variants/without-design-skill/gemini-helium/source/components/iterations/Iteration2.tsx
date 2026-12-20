"use client";

import { useEffect, useMemo, useState } from "react";

interface GraphNode {
  id: string;
  label: string;
  path: string;
  x: number;
  y: number;
  r: number;
  cluster: string;
  summary: string;
  updated: string;
  latency: string;
  tags: string[];
}

interface GraphEdge {
  from: string;
  to: string;
  strength?: number;
}

const NODES: GraphNode[] = [
  {
    id: "evergreen",
    label: "Evergreen Notes",
    path: "concepts/evergreen-notes.md",
    x: 340,
    y: 195,
    r: 13,
    cluster: "Core",
    summary:
      "Atomic notes are dense, concept-oriented, and revised as understanding sharpens — never frozen by the calendar date they entered your inbox.",
    updated: "2h ago",
    latency: "3.4ms",
    tags: ["knowledge", "atomic"],
  },
  {
    id: "systems",
    label: "Systems Thinking",
    path: "models/systems-thinking.md",
    x: 165,
    y: 112,
    r: 10,
    cluster: "Models",
    summary:
      "Second-order effects dominate long horizons. Mapping feedback loops beside product specs reveals hidden bottlenecks before code ships.",
    updated: "1d ago",
    latency: "2.8ms",
    tags: ["models", "loops"],
  },
  {
    id: "taste",
    label: "Product Taste",
    path: "craft/product-taste.md",
    x: 515,
    y: 115,
    r: 10,
    cluster: "Craft",
    summary:
      "Taste is curated memory. Keeping annotated screenshots, typography studies, and friction logs compounds judgment faster than opinion threads.",
    updated: "3d ago",
    latency: "4.1ms",
    tags: ["design", "craft"],
  },
  {
    id: "sleep",
    label: "Sleep & Consolidation",
    path: "research/sleep-recall.md",
    x: 135,
    y: 280,
    r: 9,
    cluster: "Research",
    summary:
      "Memory transfer accelerates when raw notes are distilled briefly before rest. Short evening synthesis beats marathon weekend sorting.",
    updated: "5d ago",
    latency: "3.0ms",
    tags: ["neuro", "recall"],
  },
  {
    id: "spaced",
    label: "Spaced Retrieval",
    path: "practice/spaced-retrieval.md",
    x: 270,
    y: 325,
    r: 9.5,
    cluster: "Practice",
    summary:
      "Passive re-reading decays. Light prompts drawn from your own linked notes preserve mental models for years at two minutes a day.",
    updated: "1w ago",
    latency: "2.6ms",
    tags: ["memory", "habit"],
  },
  {
    id: "writing",
    label: "Writing as Tool",
    path: "essays/writing-as-tool.md",
    x: 470,
    y: 295,
    r: 11,
    cluster: "Craft",
    summary:
      "You rarely know what you think until two disparate notes collide inside one paragraph. Drafting is how gaps surface cleanly.",
    updated: "6h ago",
    latency: "3.2ms",
    tags: ["writing", "thinking"],
  },
  {
    id: "local",
    label: "Local-First Sync",
    path: "arch/local-first-sync.md",
    x: 565,
    y: 215,
    r: 8.5,
    cluster: "Engine",
    summary:
      "CRDT deltas layered over plain UTF-8 files guarantee zero spinners offline and deterministic conflict-free merges across devices.",
    updated: "12h ago",
    latency: "1.9ms",
    tags: ["crdt", "markdown"],
  },
  {
    id: "models",
    label: "Mental Models",
    path: "models/index.md",
    x: 330,
    y: 72,
    r: 8.5,
    cluster: "Models",
    summary:
      "A compact cross-index of inversion, Goodhart's law, Lindy effect, and reversible decisions linked across real post-mortems.",
    updated: "4d ago",
    latency: "3.7ms",
    tags: ["decisions", "index"],
  },
];

const EDGES: GraphEdge[] = [
  { from: "evergreen", to: "systems", strength: 2 },
  { from: "evergreen", to: "taste", strength: 1.5 },
  { from: "evergreen", to: "spaced", strength: 2 },
  { from: "evergreen", to: "writing", strength: 2 },
  { from: "evergreen", to: "models", strength: 1.5 },
  { from: "evergreen", to: "local", strength: 1 },
  { from: "systems", to: "models", strength: 1.5 },
  { from: "systems", to: "sleep", strength: 1 },
  { from: "sleep", to: "spaced", strength: 2 },
  { from: "spaced", to: "writing", strength: 1 },
  { from: "taste", to: "writing", strength: 1.5 },
  { from: "taste", to: "local", strength: 1 },
  { from: "models", to: "taste", strength: 1 },
  { from: "writing", to: "local", strength: 1 },
];

const FILE_TREE = [
  { name: "vault/", depth: 0, kind: "dir" },
  { name: "concepts/", depth: 1, kind: "dir" },
  { name: "evergreen-notes.md", depth: 2, kind: "active" },
  { name: "atomic-claims.md", depth: 2, kind: "file" },
  { name: "models/", depth: 1, kind: "dir" },
  { name: "systems-thinking.md", depth: 2, kind: "file" },
  { name: "daily/", depth: 1, kind: "dir" },
  { name: "2026-12-19.md", depth: 2, kind: "file" },
  { name: ".cairn/", depth: 1, kind: "dim" },
  { name: "index.sqlite", depth: 2, kind: "dim" },
];

const SHORTCUTS = [
  { keys: ["⌘", "K"], desc: "Quick jump & search" },
  { keys: ["⌘", "N"], desc: "New atomic note" },
  { keys: ["[", "["], desc: "Insert wikilink" },
  { keys: ["⌘", "G"], desc: "Toggle constellation" },
  { keys: ["⌘", "\\"], desc: "Pin backlinks pane" },
  { keys: ["⇧", "⌘", "D"], desc: "Open daily log" },
];

function DarkMark({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="5.5" r="2.1" fill="#E2A857" />
      <circle cx="6.5" cy="14" r="2.1" fill="#F2F3F5" />
      <circle cx="17.5" cy="14" r="2.1" fill="#F2F3F5" />
      <circle cx="12" cy="19.5" r="2.1" fill="#6C9BCF" />
      <line x1="12" y1="5.5" x2="6.5" y2="14" stroke="#E2A857" strokeWidth="1.2" opacity="0.7" />
      <line x1="12" y1="5.5" x2="17.5" y2="14" stroke="#E2A857" strokeWidth="1.2" opacity="0.7" />
      <line x1="6.5" y1="14" x2="17.5" y2="14" stroke="#F2F3F5" strokeWidth="1" opacity="0.35" />
      <line x1="6.5" y1="14" x2="12" y2="19.5" stroke="#6C9BCF" strokeWidth="1.1" opacity="0.6" />
      <line x1="17.5" y1="14" x2="12" y2="19.5" stroke="#6C9BCF" strokeWidth="1.1" opacity="0.6" />
    </svg>
  );
}

export function Iteration2() {
  const [selectedId, setSelectedId] = useState<string>("evergreen");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");

  const activeId = hoveredId ?? selectedId;
  const activeNode = useMemo(
    () => NODES.find((n) => n.id === activeId) ?? NODES[0],
    [activeId]
  );

  const connectedIds = useMemo(() => {
    const set = new Set<string>([activeNode.id]);
    for (const edge of EDGES) {
      if (edge.from === activeNode.id) set.add(edge.to);
      if (edge.to === activeNode.id) set.add(edge.from);
    }
    return set;
  }, [activeNode.id]);

  const filteredNodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NODES;
    return NODES.filter(
      (n) =>
        n.label.toLowerCase().includes(q) ||
        n.cluster.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q)) ||
        n.summary.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      } else if (event.key === "Escape") {
        setPaletteOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#F2F3F5] font-geist selection:bg-[#E2A857]/30 selection:text-white">
      {/* Subtle top ambient horizon glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_65%_50%_at_50%_-12%,rgba(226,168,87,0.12),transparent_70%)]"
        aria-hidden="true"
      />

      {/* Navigation */}
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#0B0C0E]/82 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-6 md:px-10">
          <a href="#top" className="flex items-center gap-2.5">
            <DarkMark className="h-5 w-5" />
            <span className="text-[16px] font-semibold tracking-[-0.025em] text-white">
              Cairn
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-[13.5px] text-[#9197A3] md:flex">
            <a href="#constellation" className="transition-colors hover:text-white">
              Graph
            </a>
            <a href="#engine" className="transition-colors hover:text-white">
              Engine
            </a>
            <a href="#architecture" className="transition-colors hover:text-white">
              Architecture
            </a>
            <a href="#pricing" className="transition-colors hover:text-white">
              Pricing
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11.5px] text-[#A8AEBA] transition-colors hover:border-white/20 hover:bg-white/[0.07] hover:text-white sm:inline-flex"
            >
              <span>Search vault...</span>
              <kbd className="rounded border border-white/12 bg-white/[0.06] px-1.5 py-0.5 text-[10px] text-white/75">
                ⌘K
              </kbd>
            </button>
            <a
              href="#pricing"
              className="inline-flex items-center rounded-lg bg-[#F2F3F5] px-4 py-1.5 text-[13px] font-medium text-[#0B0C0E] transition-colors hover:bg-[#E2A857]"
            >
              Get started
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative night-grid border-b border-white/[0.07] pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <button
                  type="button"
                  onClick={() => setPaletteOpen(true)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#E2A857]/30 bg-[#E2A857]/[0.08] px-3.5 py-1 font-mono text-[11px] text-[#E2A857] transition-colors hover:bg-[#E2A857]/[0.14]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E2A857]" />
                  <span>Engine v2.4 · Press ⌘K to jump between ideas</span>
                </button>

                <h1 className="mt-6 text-[44px] leading-[1.04] font-semibold tracking-[-0.04em] text-white sm:text-[62px] lg:text-[72px]">
                  Think at the speed
                  <br />
                  of{" "}
                  <span className="text-[#E2A857]">recall.</span>
                </h1>
              </div>

              <div className="lg:col-span-4 lg:pb-2">
                <p className="text-[16px] leading-[1.65] text-[#9BA1AE]">
                  Cairn is a local-first knowledge instrument built for dense
                  networks of thought. Instant search, keyboard-native graph
                  traversal, and plain Markdown files underneath.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#pricing"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#E2A857] px-5 py-2.5 text-[14px] font-medium text-[#0B0C0E] transition-colors hover:bg-[#F0BE73]"
                  >
                    Download for macOS
                    <span aria-hidden="true">→</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPaletteOpen(true)}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/14 bg-white/[0.03] px-4 py-2.5 font-mono text-[12.5px] text-[#D7DBE3] transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                  >
                    Try ⌘K palette
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Constellation Graph & Inspector */}
            <div
              id="constellation"
              className="mt-14 overflow-hidden rounded-2xl border border-white/12 bg-[#111317] shadow-[0_32px_90px_-30px_rgba(0,0,0,0.85)]"
            >
              {/* Window chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#14171C] px-5 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="font-mono text-[11.5px] text-[#8E95A3]">
                    vault://personal/graph
                  </span>
                </div>
                <div className="flex items-center gap-4 font-mono text-[11px] text-[#7D8492]">
                  <span>{NODES.length} active nodes</span>
                  <span>{EDGES.length} edges</span>
                  <span className="text-[#E2A857]">● local index {activeNode.latency}</span>
                </div>
              </div>

              <div className="grid lg:grid-cols-12">
                {/* SVG Constellation */}
                <div className="relative bg-[#0D0F13] p-4 sm:p-6 lg:col-span-8">
                  <p className="pointer-events-none absolute top-4 left-5 font-mono text-[10.5px] tracking-[0.08em] text-[#666D7A] uppercase">
                    Hover or click any star to inspect connections
                  </p>
                  <svg
                    viewBox="0 0 680 390"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Interactive Cairn knowledge graph constellation"
                  >
                    {/* Faint orbital rings */}
                    <circle
                      cx="340"
                      cy="195"
                      r="105"
                      fill="none"
                      stroke="rgba(255,255,255,0.035)"
                      strokeDasharray="3 6"
                    />
                    <circle
                      cx="340"
                      cy="195"
                      r="185"
                      fill="none"
                      stroke="rgba(255,255,255,0.03)"
                      strokeDasharray="3 8"
                    />

                    {/* Edges */}
                    {EDGES.map((edge) => {
                      const a = NODES.find((n) => n.id === edge.from);
                      const b = NODES.find((n) => n.id === edge.to);
                      if (!a || !b) return null;
                      const lit =
                        edge.from === activeNode.id || edge.to === activeNode.id;
                      return (
                        <line
                          key={`${edge.from}-${edge.to}`}
                          x1={a.x}
                          y1={a.y}
                          x2={b.x}
                          y2={b.y}
                          stroke={lit ? "#E2A857" : "#6C9BCF"}
                          strokeWidth={lit ? 1.8 : 0.9}
                          strokeOpacity={lit ? 0.85 : 0.22}
                          className="transition-all duration-200"
                        />
                      );
                    })}

                    {/* Nodes */}
                    {NODES.map((node) => {
                      const isActive = node.id === activeNode.id;
                      const isNeighbor = connectedIds.has(node.id);
                      return (
                        <g
                          key={node.id}
                          onMouseEnter={() => setHoveredId(node.id)}
                          onMouseLeave={() => setHoveredId(null)}
                          onClick={() => setSelectedId(node.id)}
                          className="cursor-pointer"
                          role="button"
                          tabIndex={0}
                          aria-label={`Inspect note ${node.label}`}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelectedId(node.id);
                            }
                          }}
                        >
                          {isActive && (
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r={node.r + 12}
                              fill="#E2A857"
                              fillOpacity="0.14"
                            />
                          )}
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={node.r}
                            fill={
                              isActive
                                ? "#E2A857"
                                : isNeighbor
                                  ? "#F2F3F5"
                                  : "#3B4250"
                            }
                            stroke={isActive ? "#FDE2B1" : "rgba(255,255,255,0.22)"}
                            strokeWidth={isActive ? 1.6 : 1}
                            className="transition-all duration-200"
                          />
                          <text
                            x={node.x}
                            y={node.y + node.r + 18}
                            textAnchor="middle"
                            fontSize="12"
                            fontWeight={isActive ? "600" : "400"}
                            fill={
                              isActive
                                ? "#FFFFFF"
                                : isNeighbor
                                  ? "#C5CBD6"
                                  : "#666E7C"
                            }
                            style={{
                              paintOrder: "stroke",
                              stroke: "#0D0F13",
                              strokeWidth: 5,
                              strokeLinejoin: "round",
                            }}
                            className="select-none transition-colors duration-200"
                          >
                            {node.label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Right Note Inspector */}
                <aside className="flex flex-col justify-between border-t border-white/[0.08] bg-[#13151B] p-6 sm:p-7 lg:col-span-4 lg:border-t-0 lg:border-l">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.1em] uppercase">
                      <span className="text-[#E2A857]">{activeNode.cluster}</span>
                      <span className="text-[#7B8291]">
                        Updated {activeNode.updated}
                      </span>
                    </div>
                    <h2 className="mt-3 text-[23px] leading-tight font-semibold tracking-[-0.02em] text-white">
                      {activeNode.label}
                    </h2>
                    <p className="mt-1 font-mono text-[11px] text-[#6C9BCF]">
                      {activeNode.path}
                    </p>
                    <p className="mt-5 text-[14.5px] leading-[1.68] text-[#AAB1BE]">
                      {activeNode.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {activeNode.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10.5px] text-[#B8BEC9]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 border-t border-white/[0.08] pt-5">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#7B8291] uppercase">
                      Direct links ({connectedIds.size - 1})
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {Array.from(connectedIds)
                        .filter((id) => id !== activeNode.id)
                        .map((id) => {
                          const neighbor = NODES.find((n) => n.id === id);
                          if (!neighbor) return null;
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => setSelectedId(id)}
                              className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[12px] text-[#D1D6DF] transition-colors hover:border-[#E2A857]/50 hover:text-[#E2A857]"
                            >
                              ↗ {neighbor.label}
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* Precision Bento Grid */}
        <section id="engine" className="border-b border-white/[0.07] py-20 md:py-24">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="mb-12 max-w-[600px]">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#E2A857] uppercase">
                Engineered for flow
              </p>
              <h2 className="mt-3 text-[34px] leading-[1.1] font-semibold tracking-[-0.035em] text-white sm:text-[42px]">
                Zero chrome between the thought and the link.
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-12">
              {/* Sub-10ms search */}
              <div className="rounded-2xl border border-white/10 bg-[#121419] p-7 md:col-span-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#8E95A3] uppercase">
                    01 · Full-text &amp; semantic recall
                  </span>
                  <span className="rounded bg-[#E2A857]/12 px-2 py-0.5 font-mono text-[11px] text-[#E2A857]">
                    4.2ms p95
                  </span>
                </div>
                <h3 className="mt-4 text-[24px] font-semibold tracking-[-0.02em] text-white">
                  Search 48,000 notes before your second keystroke finishes.
                </h3>
                <p className="mt-2.5 max-w-[520px] text-[14.5px] leading-[1.65] text-[#969DAA]">
                  Every keystroke queries a local memory-mapped FTS5 index built
                  directly from your Markdown folder. No cloud round-trips.
                </p>

                <div className="mt-7 space-y-3 font-mono text-[11.5px]">
                  {[
                    { name: "Cairn (local FTS5)", ms: "4.2ms", width: "10%", accent: true },
                    { name: "Standard Electron app", ms: "148ms", width: "52%", accent: false },
                    { name: "Cloud workspace API", ms: "410ms", width: "92%", accent: false },
                  ].map((row) => (
                    <div key={row.name} className="grid grid-cols-12 items-center gap-3">
                      <span className="col-span-5 text-[#A2A8B4]">{row.name}</span>
                      <div className="col-span-5 h-2 rounded-full bg-white/[0.06]">
                        <div
                          className={`h-full rounded-full ${
                            row.accent ? "bg-[#E2A857]" : "bg-white/25"
                          }`}
                          style={{ width: row.width }}
                        />
                      </div>
                      <span
                        className={`col-span-2 text-right tabular-nums ${
                          row.accent ? "text-[#E2A857]" : "text-[#7A818F]"
                        }`}
                      >
                        {row.ms}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Keyboard shortcuts */}
              <div className="rounded-2xl border border-white/10 bg-[#121419] p-7 md:col-span-5">
                <span className="font-mono text-[11px] text-[#8E95A3] uppercase">
                  02 · Hands on home row
                </span>
                <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.02em] text-white">
                  Every surface obeys the keyboard.
                </h3>
                <div className="mt-6 divide-y divide-white/[0.07]">
                  {SHORTCUTS.map((sc) => (
                    <div
                      key={sc.desc}
                      className="flex items-center justify-between py-2.5 text-[13.5px]"
                    >
                      <span className="text-[#AEB5C2]">{sc.desc}</span>
                      <span className="flex items-center gap-1">
                        {sc.keys.map((k, idx) => (
                          <kbd
                            key={`${sc.desc}-${idx}`}
                            className="inline-flex min-w-[22px] items-center justify-center rounded border border-white/14 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10.5px] text-white/90"
                          >
                            {k}
                          </kbd>
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Link degree card */}
              <div className="rounded-2xl border border-white/10 bg-[#121419] p-7 md:col-span-5">
                <span className="font-mono text-[11px] text-[#8E95A3] uppercase">
                  03 · Link momentum
                </span>
                <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.02em] text-white">
                  Watch isolated notes cluster into theses.
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#969DAA]">
                  Unlinked mentions appear subtly as you type so recurring themes
                  surface without manual tagging sprints.
                </p>
                <div className="mt-6 flex items-end gap-2 h-24 pt-2" aria-hidden="true">
                  {[22, 34, 28, 48, 40, 62, 58, 76, 84, 72, 94, 88].map((h, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-t-sm ${
                        i >= 9 ? "bg-[#E2A857]" : "bg-[#6C9BCF]/35"
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Privacy / Ownership */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121419] p-7 md:col-span-7">
                <div>
                  <span className="font-mono text-[11px] text-[#8E95A3] uppercase">
                    04 · Sovereign storage
                  </span>
                  <h3 className="mt-4 text-[24px] font-semibold tracking-[-0.02em] text-white">
                    End-to-end encrypted sync, zero cloud captivity.
                  </h3>
                  <p className="mt-2.5 max-w-[540px] text-[14.5px] leading-[1.65] text-[#969DAA]">
                    Sync between macOS, Windows, Linux, and iOS using rotating
                    device keys you hold. Keep Git, iCloud, or plain local folders
                    whenever you prefer.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-6 font-mono">
                  <div>
                    <div className="text-[22px] font-semibold text-white">AES-256</div>
                    <div className="mt-1 text-[11px] text-[#7D8492]">client-side GCM</div>
                  </div>
                  <div>
                    <div className="text-[22px] font-semibold text-white">0.0%</div>
                    <div className="mt-1 text-[11px] text-[#7D8492]">telemetry on prose</div>
                  </div>
                  <div>
                    <div className="text-[22px] font-semibold text-[#E2A857]">UTF-8</div>
                    <div className="mt-1 text-[11px] text-[#7D8492]">open Markdown</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Architecture Preview */}
        <section
          id="architecture"
          className="border-b border-white/[0.07] bg-[#0F1115] py-20 md:py-24"
        >
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#E2A857] uppercase">
                  Under the hood
                </p>
                <h2 className="mt-3 text-[34px] leading-[1.12] font-semibold tracking-[-0.03em] text-white">
                  Just a folder of files that happens to think.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.68] text-[#9BA1AE]">
                  Inspect every note with{" "}
                  <code className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[12.5px] text-[#E2A857]">
                    grep
                  </code>
                  , commit drafts with{" "}
                  <code className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[12.5px] text-[#E2A857]">
                    git
                  </code>
                  , or back up to an encrypted thumb drive. Cairn enriches your
                  folder without hijacking it.
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#13161C] lg:col-span-7">
                <div className="grid sm:grid-cols-12">
                  <div className="border-b border-white/[0.08] bg-[#0F1216] p-5 font-mono text-[12px] sm:col-span-5 sm:border-r sm:border-b-0">
                    <p className="mb-3 text-[10px] tracking-[0.12em] text-[#6A7180] uppercase">
                      Files
                    </p>
                    <ul className="space-y-1.5">
                      {FILE_TREE.map((item) => (
                        <li
                          key={item.name}
                          style={{ paddingLeft: `${item.depth * 14}px` }}
                          className={
                            item.kind === "active"
                              ? "rounded bg-[#E2A857]/12 px-2 py-1 text-[#E2A857]"
                              : item.kind === "dir"
                                ? "text-[#CBD0DA]"
                                : item.kind === "dim"
                                  ? "text-[#5C6370]"
                                  : "text-[#8F96A3]"
                          }
                        >
                          {item.kind === "dir" ? "▸ " : "  "}
                          {item.name}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6 font-mono text-[12.5px] leading-[1.8] sm:col-span-7">
                    <p className="text-[#6A7180]">---</p>
                    <p>
                      <span className="text-[#6C9BCF]">id:</span>{" "}
                      <span className="text-[#D4D9E2]">2026-evergreen</span>
                    </p>
                    <p>
                      <span className="text-[#6C9BCF]">links:</span>{" "}
                      <span className="text-[#E2A857]">6 backlinks</span>
                    </p>
                    <p className="text-[#6A7180]">---</p>
                    <p className="mt-3 text-[14px] font-semibold text-white">
                      # Evergreen Notes
                    </p>
                    <p className="mt-2 font-geist text-[13.5px] leading-[1.65] text-[#B4BAC6]">
                      Good notes evolve over years. Connect each concept to{" "}
                      <span className="rounded bg-[#E2A857]/15 px-1 text-[#E2A857]">
                        [[systems-thinking]]
                      </span>{" "}
                      and{" "}
                      <span className="rounded bg-[#6C9BCF]/15 px-1 text-[#8BB6E6]">
                        [[spaced-retrieval]]
                      </span>{" "}
                      so arguments sharpen automatically.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quotes */}
        <section className="border-b border-white/[0.07] py-16">
          <div className="mx-auto grid max-w-[1240px] gap-8 px-6 md:grid-cols-3 md:divide-x md:divide-white/[0.08] md:px-10">
            {[
              {
                quote:
                  "“The first note app where pressing Cmd+K genuinely feels like recalling my own memory.”",
                author: "Hannah Lindholm",
                role: "Staff Systems Engineer",
              },
              {
                quote:
                  "“Moved twelve years of research journals in three minutes. Search latency fell off a cliff.”",
                author: "Dr. Kenji Takahashi",
                role: "Computational Linguist",
              },
              {
                quote:
                  "“Dark, quiet, razor-sharp, and completely allergic to bloat. I write twice as much now.”",
                author: "David Okafor",
                role: "Product Designer & Essayist",
              },
            ].map((item, idx) => (
              <figure
                key={item.author}
                className={idx === 0 ? "md:pr-8" : idx === 1 ? "md:px-8" : "md:pl-8"}
              >
                <blockquote className="text-[15.5px] leading-[1.65] text-[#DCE0E8]">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-5 font-mono text-[11px] text-[#7D8492]">
                  <span className="text-white/90">{item.author}</span> · {item.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-20 md:py-28">
          <div className="mx-auto max-w-[1160px] px-6 md:px-10">
            <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#E2A857] uppercase">
                  Pricing
                </p>
                <h2 className="mt-3 text-[36px] leading-[1.1] font-semibold tracking-[-0.03em] text-white">
                  Simple plans for durable minds.
                </h2>
              </div>
              <p className="font-mono text-[12px] text-[#7D8492]">
                Local vault stays free forever.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  tier: "Personal",
                  price: "$0",
                  sub: "forever",
                  desc: "Offline desktop engine with full Markdown ownership.",
                  items: [
                    "Unlimited notes & graphs",
                    "Local FTS5 instant search",
                    "Full keyboard command palette",
                  ],
                  cta: "Download free",
                  highlight: false,
                },
                {
                  tier: "Pro",
                  price: "$10",
                  sub: "/ month",
                  desc: "Encrypted CRDT sync across macOS, Linux, Windows & iOS.",
                  items: [
                    "Everything in Personal",
                    "End-to-end encrypted sync",
                    "Semantic link suggestions",
                    "Unlimited snapshot history",
                  ],
                  cta: "Start free trial",
                  highlight: true,
                },
                {
                  tier: "Team",
                  price: "$18",
                  sub: "/ seat / mo",
                  desc: "Shared research graphs for design and engineering groups.",
                  items: [
                    "Everything in Pro",
                    "Shared encrypted team vaults",
                    "SSO & audit snapshots",
                  ],
                  cta: "Contact sales",
                  highlight: false,
                },
              ].map((plan) => (
                <div
                  key={plan.tier}
                  className={`flex flex-col justify-between rounded-2xl border p-7 ${
                    plan.highlight
                      ? "border-[#E2A857]/55 bg-[#151820] shadow-[0_24px_60px_-30px_rgba(226,168,87,0.22)]"
                      : "border-white/10 bg-[#111318]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-[18px] font-semibold text-white">
                        {plan.tier}
                      </h3>
                      {plan.highlight && (
                        <span className="rounded-full bg-[#E2A857]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#E2A857] uppercase">
                          Popular
                        </span>
                      )}
                    </div>
                    <div className="mt-5 flex items-baseline gap-1.5">
                      <span className="text-[42px] leading-none font-semibold tracking-[-0.03em] text-white tabular-nums">
                        {plan.price}
                      </span>
                      <span className="font-mono text-[12px] text-[#7D8492]">
                        {plan.sub}
                      </span>
                    </div>
                    <p className="mt-3 text-[14px] leading-[1.6] text-[#949BA8]">
                      {plan.desc}
                    </p>
                    <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5 text-[13.5px] text-[#C8CDD6]">
                      {plan.items.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <span className="text-[#E2A857]">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    className={`mt-8 w-full rounded-lg py-2.5 text-[13.5px] font-medium transition-colors ${
                      plan.highlight
                        ? "bg-[#E2A857] text-[#0B0C0E] hover:bg-[#F0BE73]"
                        : "border border-white/14 bg-white/[0.04] text-white hover:bg-white/[0.09]"
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-[#090A0C] pt-12 pb-24">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-6 md:px-10">
          <div className="flex items-center gap-2.5">
            <DarkMark className="h-4 w-4" />
            <span className="text-[14px] font-medium text-white">Cairn</span>
            <span className="font-mono text-[11px] text-[#666D7A]">
              · Edition 02 — Nocturnal Graph
            </span>
          </div>
          <div className="flex items-center gap-6 font-mono text-[11px] text-[#7D8492]">
            <span>Press ⌘K anywhere</span>
            <span>© 2026 Cairn Labs</span>
          </div>
        </div>
      </footer>

      {/* Live Command Palette Modal */}
      {paletteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-24 backdrop-blur-sm"
          onClick={() => setPaletteOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Cairn command palette"
        >
          <div
            className="w-full max-w-[540px] overflow-hidden rounded-2xl border border-white/15 bg-[#151820] shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <span className="font-mono text-[12px] text-[#E2A857]">⌘K</span>
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a note in the constellation..."
                className="flex-1 bg-transparent text-[14.5px] text-white placeholder:text-[#6E7583] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[#8E95A3] hover:text-white"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[320px] overflow-y-auto p-2">
              {filteredNodes.length === 0 ? (
                <p className="px-3 py-6 text-center font-mono text-[12px] text-[#6E7583]">
                  No matching notes found.
                </p>
              ) : (
                filteredNodes.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(node.id);
                      setPaletteOpen(false);
                      setQuery("");
                      document
                        .getElementById("constellation")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/[0.07]"
                  >
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-medium text-white">
                        {node.label}
                      </p>
                      <p className="truncate font-mono text-[11px] text-[#7D8492]">
                        {node.path}
                      </p>
                    </div>
                    <span className="ml-3 shrink-0 rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#E2A857]">
                      {node.cluster}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
