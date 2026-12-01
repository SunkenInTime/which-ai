import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Still — A quieter place to think",
  description: "One note. One thought. Nothing between you and what matters.",
};

export default function IterationThree() {
  return (
    <main className="min-h-screen bg-[#fafafa] pb-28 font-[var(--font-geist-sans)] text-[#171717] selection:bg-[#d7ff64]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7 sm:px-10">
        <a href="#" className="text-sm font-semibold tracking-[0.25em]" aria-label="Still home">STILL</a>
        <div className="flex items-center gap-6">
          <span className="hidden text-xs text-[#999] sm:block">A notes app with nothing to prove</span>
          <a href="#download" className="rounded-full bg-[#171717] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#3d3d3d]">Get Still</a>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:px-10 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-20">
          <div>
            <p className="mb-8 flex items-center gap-3 text-xs text-[#777]"><span className="size-2 rounded-full bg-[#b7e334]" /> Available for Mac, Windows & web</p>
            <h1 className="max-w-3xl text-[clamp(3.3rem,7vw,6.4rem)] font-normal leading-[0.98] tracking-[-0.07em]">
              A quieter place<br />for a <span className="relative inline-block">busy mind.<svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 10" aria-hidden="true"><path d="M2 7c50-8 130-8 196-2" fill="none" stroke="#b7e334" strokeLinecap="round" strokeWidth="4" /></svg></span>
            </h1>
            <p className="mt-9 max-w-lg text-lg leading-8 text-[#737373]">Still is notes without the noise. No feeds, no busywork, no complex system to maintain. Just a blank page and your next thought.</p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a href="#download" className="group flex items-center gap-4 rounded-full bg-[#171717] py-2 pl-6 pr-2 text-sm font-medium text-white transition hover:bg-[#333]">
                Start writing <span className="grid size-9 place-items-center rounded-full bg-[#d7ff64] text-[#171717] transition-transform group-hover:translate-x-0.5">↗</span>
              </a>
              <span className="text-xs leading-5 text-[#999]">Free for 30 days<br />Then $4/month. That’s it.</span>
            </div>
          </div>

          <aside className="relative self-end rounded-sm border border-[#e6e6e3] bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,.05)]" aria-label="Example note">
            <div className="flex items-center justify-between border-b border-[#efefec] pb-4 text-[10px] uppercase tracking-widest text-[#aaa]"><span>Today, 9:41</span><span>•••</span></div>
            <p className="pt-6 font-serif text-xl leading-9 text-[#444]">The best tools don’t ask for attention.<br /><br />They give it back.</p>
            <div className="mt-8 flex items-center gap-2"><span className="h-1.5 w-8 rounded-full bg-[#d7ff64]" /><span className="text-[10px] text-[#aaa]">Saved automatically</span></div>
            <span className="absolute -right-3 -top-3 grid size-9 rotate-12 place-items-center bg-[#d7ff64] text-lg">✳</span>
          </aside>
        </div>
      </section>

      <section className="border-y border-[#e8e8e4] bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-[#e8e8e4] px-6 sm:grid-cols-4 sm:px-10">
          {[["0", "feeds to scroll"], ["12ms", "to start typing"], ["100%", "private by default"], ["∞", "room for thought"]].map(([value, label]) => (
            <div key={label} className="px-3 py-9 text-center first:pl-0 last:pr-0 sm:px-7">
              <p className="text-3xl font-light tracking-[-0.06em] sm:text-4xl">{value}</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-[#999]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <div className="grid gap-14 md:grid-cols-[.75fr_1.25fr] md:gap-24">
          <div><p className="text-xs uppercase tracking-[0.2em] text-[#999]">The anti-feature list</p><h2 className="mt-5 text-4xl font-normal leading-tight tracking-[-0.05em]">Everything you need.<br />Nothing you don’t.</h2></div>
          <div className="divide-y divide-[#e4e4e0] border-y border-[#e4e4e0]">
            {[
              ["Write", "A fast, beautiful editor that stays out of your way."],
              ["Find", "One search bar. Every word, instantly."],
              ["Keep", "Your notes stay yours. Export anytime, in plain text."],
              ["Return", "Pick up exactly where you left off. On any device."],
            ].map(([title, body], index) => (
              <article key={title} className="group grid grid-cols-[36px_1fr] gap-4 py-6 sm:grid-cols-[48px_110px_1fr]">
                <span className="pt-1 text-[10px] text-[#bbb]">0{index + 1}</span>
                <h3 className="font-medium">{title}</h3>
                <p className="col-start-2 text-sm leading-6 text-[#888] sm:col-start-auto">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 sm:px-10" id="download">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#d7ff64] px-7 py-14 text-center sm:px-12 sm:py-20">
          <span className="absolute -left-8 -top-12 text-[180px] font-light leading-none text-black/[.035]" aria-hidden="true">✳</span>
          <h2 className="relative text-4xl font-normal tracking-[-0.055em] sm:text-6xl">Make space to think.</h2>
          <p className="relative mx-auto mt-5 max-w-md text-sm leading-6 text-black/55">Download Still and write your first note in the next ten seconds.</p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#" className="rounded-full bg-[#171717] px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:shadow-lg">Download for Mac</a>
            <a href="#" className="rounded-full border border-black/20 px-7 py-4 text-sm font-medium transition hover:border-black/50 hover:bg-white/25">Try it in your browser</a>
          </div>
        </div>
      </section>
    </main>
  );
}
