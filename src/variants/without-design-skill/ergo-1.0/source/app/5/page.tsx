import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lore — A private library of your mind",
  description: "A considered space to gather your thoughts, cultivate ideas, and keep what matters.",
};

const principles = [
  { number: "I", title: "Considered capture", text: "Record ideas with an editor designed for clarity, not busywork. Every detail has earned its place." },
  { number: "II", title: "Enduring connections", text: "Build a body of knowledge that grows more valuable with every note, link, and revisited thought." },
  { number: "III", title: "Private by design", text: "Your inner world is not a dataset. Your notes are encrypted, exportable, and entirely yours." },
];

export default function IterationFive() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f3f0e8] pb-28 font-[var(--font-geist-sans)] text-[#18352e] selection:bg-[#b99a5f] selection:text-white">
      <header className="mx-auto flex max-w-[1400px] items-center justify-between border-b border-[#18352e]/15 px-6 py-6 sm:px-10 lg:px-14">
        <a href="#" className="flex items-center gap-3" aria-label="Lore home">
          <svg viewBox="0 0 36 36" className="size-8" aria-hidden="true"><path d="M18 3 31 10.5v15L18 33 5 25.5v-15Z" fill="none" stroke="currentColor" strokeWidth="1" /><path d="M18 8v20M10 12l16 12M26 12 10 24" stroke="currentColor" strokeOpacity=".5" strokeWidth=".7" /><circle cx="18" cy="18" r="3" fill="#b99a5f" /></svg>
          <span className="font-serif text-2xl tracking-[0.12em]">LORE</span>
        </a>
        <nav className="hidden items-center gap-10 text-[11px] font-medium uppercase tracking-[0.18em] text-[#18352e]/65 lg:flex" aria-label="Main navigation">
          <a className="transition hover:text-[#9b7740]" href="#philosophy">Philosophy</a>
          <a className="transition hover:text-[#9b7740]" href="#workspace">The workspace</a>
          <a className="transition hover:text-[#9b7740]" href="#membership">Membership</a>
        </nav>
        <a href="#membership" className="group flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em]">Request an invitation <span className="grid size-8 place-items-center rounded-full border border-[#18352e]/30 transition group-hover:border-[#18352e] group-hover:bg-[#18352e] group-hover:text-white">↗</span></a>
      </header>

      <section className="mx-auto grid max-w-[1400px] gap-14 px-6 pb-20 pt-14 sm:px-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-10 lg:px-14 lg:pb-28 lg:pt-20">
        <div className="relative z-10">
          <p className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#9b7740]"><span className="h-px w-10 bg-[#b99a5f]" /> A private library of your mind</p>
          <h1 className="mt-8 font-serif text-[clamp(3.7rem,6.3vw,6.6rem)] font-normal leading-[0.94] tracking-[-0.055em]">
            Your life’s work,<br /><em className="font-normal text-[#9b7740]">thoughtfully</em> kept.
          </h1>
          <p className="mt-8 max-w-md text-base leading-8 text-[#18352e]/60">Lore is a second brain for people who think in decades, not feeds. Gather what moves you. Cultivate what matters. Return to what makes you, you.</p>
          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center">
            <a href="#membership" className="inline-flex h-14 items-center justify-center bg-[#18352e] px-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f3f0e8] transition hover:bg-[#9b7740]">Begin your library <span className="ml-6">→</span></a>
            <a href="#workspace" className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#18352e]/65 transition hover:text-[#18352e]"><span className="grid size-10 place-items-center rounded-full border border-[#18352e]/20">Ⅰ</span> Take the tour</a>
          </div>
          <div className="mt-12 flex items-center gap-5 border-t border-[#18352e]/15 pt-6">
            <div className="flex -space-x-2">{["JW", "MC", "ET"].map((initials, i) => <span key={initials} className={`grid size-8 place-items-center rounded-full border-2 border-[#f3f0e8] font-serif text-[9px] text-white ${i === 0 ? "bg-[#718078]" : i === 1 ? "bg-[#9b7740]" : "bg-[#354d46]"}`}>{initials}</span>)}</div>
            <p className="text-[11px] leading-5 text-[#18352e]/50">Trusted by 8,000 writers, researchers<br />and lifelong learners</p>
          </div>
        </div>

        <div className="relative" id="workspace">
          <div className="absolute -right-20 -top-20 -z-0 size-80 rounded-full border border-[#b99a5f]/20" />
          <div className="absolute -right-10 -top-10 -z-0 size-80 rounded-full border border-[#b99a5f]/15" />
          <div className="relative overflow-hidden border border-[#18352e]/20 bg-[#faf9f5] shadow-[0_35px_90px_rgba(24,53,46,.16)]">
            <div className="flex items-center justify-between border-b border-[#18352e]/10 bg-[#ece8de] px-5 py-3">
              <div className="flex items-center gap-2"><i className="size-2 rounded-full bg-[#18352e]/20" /><i className="size-2 rounded-full bg-[#18352e]/20" /><i className="size-2 rounded-full bg-[#18352e]/20" /></div>
              <span className="font-serif text-[9px] uppercase tracking-[0.25em] text-[#18352e]/45">The quiet study</span>
              <span className="text-[9px] text-[#18352e]/40">⌘ K</span>
            </div>
            <div className="grid min-h-[450px] grid-cols-[115px_1fr] sm:grid-cols-[155px_1fr]">
              <aside className="border-r border-[#18352e]/10 bg-[#f0ede5] p-4 sm:p-5">
                <p className="font-serif text-sm tracking-wide">Lore</p>
                <div className="mt-7 space-y-1 text-[9px] text-[#18352e]/50 sm:text-[10px]">
                  <p className="flex items-center gap-2 bg-[#18352e] px-2.5 py-2 text-[#f3f0e8]"><span>◫</span> Daily pages</p>
                  <p className="flex items-center gap-2 px-2.5 py-2"><span>⌕</span> Library</p>
                  <p className="flex items-center gap-2 px-2.5 py-2"><span>☷</span> Collections</p>
                  <p className="flex items-center gap-2 px-2.5 py-2"><span>⌁</span> Connections</p>
                </div>
                <div className="mt-8 border-t border-[#18352e]/10 pt-4"><p className="text-[8px] uppercase tracking-[0.2em] text-[#18352e]/35">Collections</p><div className="mt-3 space-y-3 text-[9px] text-[#18352e]/55"><p><span className="mr-2 text-[#b99a5f]">●</span>Commonplace</p><p><span className="mr-2 text-[#718078]">●</span>Field notes</p><p><span className="mr-2 text-[#9b7740]">●</span>Works in progress</p></div></div>
              </aside>
              <div className="relative bg-[#faf9f5] p-6 sm:p-9">
                <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.2em] text-[#18352e]/35"><span>Tuesday, 14 May</span><span>Private · Saved</span></div>
                <p className="mt-8 font-serif text-[10px] italic text-[#9b7740]">Daily reflection · No. 148</p>
                <h2 className="mt-3 font-serif text-2xl leading-tight tracking-[-0.03em] sm:text-3xl">On the value of<br />an unhurried mind</h2>
                <div className="mt-6 h-px w-12 bg-[#b99a5f]" />
                <p className="mt-6 font-serif text-[13px] leading-7 text-[#18352e]/65">The most meaningful ideas rarely arrive on demand. They gather quietly, at the edges of attention, waiting for us to make room.</p>
                <p className="mt-4 font-serif text-[13px] leading-7 text-[#18352e]/65">What would change if I treated my attention as something to <span className="border-b border-[#b99a5f] text-[#9b7740]">protect</span>, rather than spend?</p>
                <div className="mt-7 flex flex-wrap gap-2"><span className="border border-[#18352e]/10 bg-[#f0ede5] px-2.5 py-1.5 text-[8px] uppercase tracking-wider text-[#18352e]/50">Attention</span><span className="border border-[#18352e]/10 bg-[#f0ede5] px-2.5 py-1.5 text-[8px] uppercase tracking-wider text-[#18352e]/50">Creative practice</span></div>
                <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between border-t border-[#18352e]/10 pt-3 text-[8px] text-[#18352e]/35 sm:left-9 sm:right-9"><span>428 words</span><span>3 links · 2 backlinks</span></div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-8 -left-3 w-52 border border-[#b99a5f]/40 bg-[#18352e] p-5 text-[#f3f0e8] shadow-2xl sm:-left-8 sm:w-60">
            <p className="text-[8px] uppercase tracking-[0.25em] text-[#b99a5f]">A thread, rediscovered</p>
            <p className="mt-3 font-serif text-sm leading-6">“The unhurried mind” appears in 7 notes across 3 years.</p>
            <p className="mt-4 text-[8px] uppercase tracking-[0.15em] text-white/40">Follow the thread →</p>
          </div>
        </div>
      </section>

      <section className="bg-[#18352e] text-[#f3f0e8]" id="philosophy">
        <div className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 lg:px-14 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
            <div><p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#b99a5f]">The Lore philosophy</p><h2 className="mt-6 font-serif text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl">Not more notes.<br /><em className="text-[#b99a5f]">More meaning.</em></h2><p className="mt-7 max-w-md text-sm leading-7 text-white/50">Most tools optimize for capture. Lore is designed for return—helping you revisit, reconsider, and build upon your best thinking.</p></div>
            <div className="divide-y divide-white/15 border-y border-white/15">
              {principles.map((item) => <article key={item.title} className="grid gap-4 py-8 sm:grid-cols-[50px_1fr] sm:gap-6"><span className="font-serif text-sm italic text-[#b99a5f]">{item.number}</span><div><h3 className="font-serif text-2xl">{item.title}</h3><p className="mt-3 max-w-lg text-sm leading-7 text-white/45">{item.text}</p></div></article>)}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 text-center sm:px-10 lg:py-32">
        <span className="font-serif text-5xl text-[#b99a5f]" aria-hidden="true">“</span>
        <blockquote className="mt-5 font-serif text-3xl leading-snug tracking-[-0.025em] sm:text-4xl">Lore feels less like software and more like a beautifully bound notebook that happens to remember everything.</blockquote>
        <footer className="mt-8"><p className="text-[11px] font-semibold uppercase tracking-[0.2em]">Elena Marchetti</p><p className="mt-2 text-xs text-[#18352e]/45">Essayist and author of The Examined Hour</p></footer>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pb-12 sm:px-10 lg:px-14" id="membership">
        <div className="relative grid gap-10 overflow-hidden border border-[#b99a5f]/40 bg-[#e8e2d5] p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center lg:p-16">
          <svg className="absolute -right-16 -top-24 size-96 text-[#b99a5f]/10" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" /><circle cx="100" cy="100" r="65" fill="none" stroke="currentColor" /><path d="M100 10v180M10 100h180" stroke="currentColor" /></svg>
          <div className="relative"><p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9b7740]">Membership · $12 per month</p><h2 className="mt-5 font-serif text-4xl tracking-[-0.04em] sm:text-5xl">Keep your mind’s best company.</h2><p className="mt-5 max-w-lg text-sm leading-7 text-[#18352e]/55">One considered space for every device. Unlimited notes, thoughtful tools, and a quieter kind of productivity.</p></div>
          <a href="#" className="relative inline-flex h-14 items-center justify-center bg-[#18352e] px-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#9b7740]"><span>Request an invitation</span><span className="ml-6">↗</span></a>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-3 text-[9px] uppercase tracking-[0.18em] text-[#18352e]/35 sm:flex-row"><span>© 2026 Lore Library</span><span>Private by design · Export anytime · No advertising</span></div>
      </section>
    </main>
  );
}
