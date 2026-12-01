import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Second Brain — Five landing page explorations",
  description: "Five distinct landing page concepts for a note-taking app that acts as your second brain.",
};

const iterations = [
  { id: 1, name: "Margin", style: "Warm editorial", color: "bg-[#e4572e]", paper: "bg-[#f3f0e8]", description: "Tactile notes, thoughtful typography, and a maker’s sensibility." },
  { id: 2, name: "Synapse", style: "Neural network", color: "bg-[#8b5cf6]", paper: "bg-[#0c0f1d]", description: "A living knowledge graph with an electric, futuristic edge." },
  { id: 3, name: "Still", style: "Quiet minimalism", color: "bg-[#d7ff64]", paper: "bg-white", description: "A calm, distraction-free case for notes without the noise." },
  { id: 4, name: "Noodle", style: "Playful & expressive", color: "bg-[#ff8fab]", paper: "bg-[#f8f4e8]", description: "A friendly, sticker-covered home for every kind of thought." },
  { id: 5, name: "Lore", style: "Refined & premium", color: "bg-[#b99a5f]", paper: "bg-[#e8e2d5]", description: "A private library for deep thinkers and lifelong learners." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#111] px-6 py-10 text-white sm:px-10 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col justify-between gap-6 border-b border-white/15 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40">Design explorations · 2026</p>
            <h1 className="mt-4 max-w-2xl text-4xl font-medium leading-none tracking-[-0.055em] sm:text-6xl">One second brain.<br />Five points of view.</h1>
          </div>
          <p className="max-w-xs text-sm leading-6 text-white/45">Five complete landing page concepts for a note-taking app. Pick one to explore, or use the switcher to move between them.</p>
        </header>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {iterations.map((item) => (
            <Link
              key={item.id}
              href={`/${item.id}`}
              className="group relative flex min-h-72 flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <div className={`absolute inset-x-0 top-0 h-1.5 ${item.color}`} />
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium text-white/30">0{item.id} / 05</span>
                <span className="grid size-9 place-items-center rounded-full border border-white/15 text-lg transition group-hover:rotate-45 group-hover:bg-white group-hover:text-black">↗</span>
              </div>
              <div className={`my-7 flex flex-1 items-center justify-center rounded-xl ${item.paper} relative overflow-hidden`}>
                <span className={`absolute -left-5 -top-5 size-20 rounded-full ${item.color} opacity-60 blur-2xl`} />
                <span className={`relative grid size-16 place-items-center rounded-2xl ${item.color} text-2xl font-black ${item.id === 2 || item.id === 4 || item.id === 5 ? "text-white" : "text-black"} shadow-xl`}>{item.name[0]}</span>
              </div>
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/35">{item.style}</p>
                <h2 className="mt-2 text-2xl font-medium tracking-tight">{item.name}</h2>
                <p className="mt-2 text-xs leading-5 text-white/40">{item.description}</p>
              </div>
            </Link>
          ))}
          <div className="flex min-h-72 flex-col justify-between rounded-2xl border border-dashed border-white/15 p-6 text-white/35">
            <span className="text-3xl">⌘</span>
            <div><p className="text-sm font-medium text-white/60">Quick switching</p><p className="mt-2 text-xs leading-5">Use the floating switcher below, or press Alt + ← / → to cycle through concepts.</p></div>
          </div>
        </div>
      </div>
    </main>
  );
}
