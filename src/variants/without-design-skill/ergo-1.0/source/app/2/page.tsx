import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Synapse — Your second brain, connected",
  description: "A living network for your notes. Capture, connect, and rediscover your best thinking.",
};

const nodes = [
  { label: "Product ideas", className: "left-[7%] top-[17%]", tone: "cyan", delay: "0s" },
  { label: "Deep work", className: "left-[18%] bottom-[14%]", tone: "violet", delay: ".7s" },
  { label: "Research", className: "right-[7%] top-[12%]", tone: "violet", delay: "1.2s" },
  { label: "Reading list", className: "right-[4%] bottom-[20%]", tone: "cyan", delay: ".3s" },
  { label: "Big questions", className: "left-[40%] top-[5%]", tone: "white", delay: "1.6s" },
];

export default function IterationTwo() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070912] pb-28 text-white selection:bg-[#8b5cf6] selection:text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(99,102,241,.14),transparent_35%),radial-gradient(circle_at_85%_75%,rgba(34,211,238,.07),transparent_30%)]" />
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <a href="#" className="flex items-center gap-3 font-semibold tracking-tight" aria-label="Synapse home">
          <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
            <circle cx="16" cy="16" r="4" fill="#8b5cf6" />
            <circle cx="5" cy="8" r="2.5" fill="#22d3ee" />
            <circle cx="28" cy="7" r="2.5" fill="#a78bfa" />
            <circle cx="27" cy="26" r="2.5" fill="#22d3ee" />
            <path d="m7 9 7 5m7-1 7-6m-6 14-5-7" stroke="currentColor" strokeOpacity=".45" />
          </svg>
          synapse
        </a>
        <nav className="hidden items-center gap-8 text-sm text-white/55 md:flex" aria-label="Main navigation">
          <a className="transition hover:text-white" href="#network">Your network</a>
          <a className="transition hover:text-white" href="#intelligence">Intelligence</a>
          <a className="transition hover:text-white" href="#access">Early access</a>
        </nav>
        <a href="#access" className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium transition hover:border-[#8b5cf6]/70 hover:bg-[#8b5cf6]/10">
          Enter the beta
        </a>
      </header>

      <section className="relative mx-auto max-w-7xl px-6 pb-16 pt-14 text-center lg:px-10 lg:pt-20">
        <div className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-[#8b5cf6]/25 bg-[#8b5cf6]/10 px-4 py-2 text-xs font-medium text-[#c4b5fd]">
          <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-[#22d3ee] opacity-60" /><span className="relative inline-flex size-2 rounded-full bg-[#22d3ee]" /></span>
          Now in private beta · 2,400 minds connected
        </div>
        <h1 className="mx-auto max-w-5xl text-[clamp(3.2rem,7.3vw,6.8rem)] font-medium leading-[0.98] tracking-[-0.065em]">
          Your thoughts don’t<br />live in <span className="bg-gradient-to-r from-[#a78bfa] via-[#818cf8] to-[#22d3ee] bg-clip-text text-transparent">folders.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-white/50 sm:text-lg">
          They live in constellations. Synapse turns every note into a living network—so old ideas find new ones, automatically.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#access" className="group inline-flex h-13 items-center gap-3 rounded-xl bg-white px-7 py-4 font-semibold text-[#0a0b14] transition hover:bg-[#c4b5fd]">
            Start connecting <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a href="#network" className="inline-flex items-center gap-2 px-5 py-4 text-sm text-white/60 transition hover:text-white">
            <span className="grid size-7 place-items-center rounded-full border border-white/20">▷</span> See how it thinks
          </a>
        </div>

        <div className="relative mx-auto mt-14 h-[460px] max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c0f1d]/80 shadow-[0_40px_120px_rgba(67,56,202,.18)] sm:h-[490px]" id="network">
          <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] [background-size:42px_42px]" />
          <div className="absolute inset-x-0 top-0 z-20 flex h-12 items-center justify-between border-b border-white/10 bg-white/[.025] px-5 text-[10px] text-white/35">
            <div className="flex gap-1.5"><i className="size-2 rounded-full bg-white/15" /><i className="size-2 rounded-full bg-white/15" /><i className="size-2 rounded-full bg-white/15" /></div>
            <span className="tracking-widest">KNOWLEDGE GRAPH / 128 NOTES</span>
            <span className="text-[#22d3ee]">● LIVE</span>
          </div>
          <svg className="absolute inset-0 top-12 size-full" viewBox="0 0 900 430" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="line-gradient" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8b5cf6" stopOpacity=".7" /><stop offset="1" stopColor="#22d3ee" stopOpacity=".15" /></linearGradient>
              <radialGradient id="core-glow"><stop stopColor="#8b5cf6" stopOpacity=".4" /><stop offset="1" stopColor="#8b5cf6" stopOpacity="0" /></radialGradient>
            </defs>
            <circle cx="450" cy="220" r="150" fill="url(#core-glow)" />
            <g fill="none" stroke="url(#line-gradient)" strokeWidth="1">
              <path d="M450 220 120 100M450 220 190 355M450 220 780 90M450 220 810 325M450 220 410 55M450 220 290 120M450 220 640 340M450 220 670 130" />
              <path d="M120 100 190 355M780 90 810 325M290 120 410 55 670 130" strokeOpacity=".35" strokeDasharray="4 7" />
            </g>
            <g fill="#a78bfa"><circle cx="290" cy="120" r="4" /><circle cx="640" cy="340" r="4" /><circle cx="670" cy="130" r="4" /></g>
            <g fill="#22d3ee"><circle cx="410" cy="55" r="3" /><circle cx="190" cy="355" r="3" /></g>
          </svg>
          <div className="absolute left-1/2 top-[53%] z-10 grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#a78bfa]/50 bg-[#17152d] text-center shadow-[0_0_70px_rgba(139,92,246,.4)]">
            <div className="absolute inset-2 animate-pulse rounded-full border border-[#8b5cf6]/30" />
            <div><span className="block text-xl">✦</span><span className="mt-1 block text-xs font-medium">Second brain</span><span className="mt-1 block text-[9px] text-white/35">128 connections</span></div>
          </div>
          {nodes.map((node) => (
            <div key={node.label} className={`absolute z-10 ${node.className} flex animate-pulse items-center gap-2 rounded-full border border-white/10 bg-[#131629]/95 px-3.5 py-2 text-[11px] shadow-lg backdrop-blur`} style={{ animationDuration: "4s", animationDelay: node.delay }}>
              <span className={`size-1.5 rounded-full ${node.tone === "cyan" ? "bg-[#22d3ee]" : node.tone === "violet" ? "bg-[#a78bfa]" : "bg-white"}`} />
              {node.label}
            </div>
          ))}
          <div className="absolute inset-x-5 bottom-4 z-20 flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-left backdrop-blur">
            <div><p className="text-[10px] uppercase tracking-widest text-[#a78bfa]">Resurfaced for you</p><p className="mt-1 text-xs text-white/70">“Good ideas are always adjacent to other good ideas.”</p></div>
            <span className="hidden text-[10px] text-white/30 sm:block">3 related notes →</span>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 py-20 lg:px-10" id="intelligence">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["⌘", "Effortless capture", "Web, mobile, voice, or plain text. Everything lands in one connected space."],
            ["⌁", "Automatic backlinks", "Synapse maps relationships as you write. No tagging taxonomy required."],
            ["✦", "Serendipity, on demand", "Resurface forgotten notes at the moment they become useful again."],
          ].map(([icon, title, body]) => (
            <article key={title} className="group rounded-2xl border border-white/10 bg-gradient-to-b from-white/[.055] to-transparent p-7 transition hover:border-[#8b5cf6]/40 hover:bg-[#8b5cf6]/[.04]">
              <span className="grid size-10 place-items-center rounded-lg border border-[#8b5cf6]/25 bg-[#8b5cf6]/10 text-lg text-[#c4b5fd]">{icon}</span>
              <h2 className="mt-8 text-lg font-medium">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-white/45">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-5xl px-6 pb-16 pt-8 text-center" id="access">
        <p className="text-xs uppercase tracking-[0.3em] text-[#22d3ee]">Your network is waiting</p>
        <h2 className="mt-5 text-4xl font-medium tracking-[-0.045em] sm:text-5xl">Give every thought somewhere to go.</h2>
        <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-2 sm:flex-row">
          <label htmlFor="neural-email" className="sr-only">Email address</label>
          <input id="neural-email" type="email" required placeholder="you@example.com" className="min-w-0 flex-1 rounded-xl bg-transparent px-4 py-3 text-sm outline-none placeholder:text-white/25 focus:ring-2 focus:ring-[#8b5cf6]" />
          <button className="rounded-xl bg-[#8b5cf6] px-5 py-3 text-sm font-semibold transition hover:bg-[#7c3aed]">Request access</button>
        </form>
        <p className="mt-4 text-xs text-white/25">No spam. Just one email when your space is ready.</p>
      </section>
    </main>
  );
}
