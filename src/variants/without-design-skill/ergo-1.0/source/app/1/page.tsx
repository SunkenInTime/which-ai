import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Margin — A second brain for original thinkers",
  description: "Capture ideas, connect your thinking, and make space for what matters.",
};

const notes = [
  { title: "The shape of a good idea", tag: "Essays", color: "bg-[#e8b4a0]", rotate: "-rotate-6", x: "left-0 top-10" },
  { title: "Books that changed my mind", tag: "Reading", color: "bg-[#b8c8b0]", rotate: "rotate-3", x: "right-0 top-0" },
  { title: "Questions worth keeping", tag: "Notes to self", color: "bg-[#e7cf72]", rotate: "-rotate-2", x: "left-10 bottom-0" },
];

export default function IterationOne() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f3f0e8] pb-28 text-[#1d1d1b] selection:bg-[#e4572e] selection:text-white">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-10">
        <a href="#" className="flex items-center gap-2 text-xl font-black tracking-[-0.06em]" aria-label="Margin home">
          <span className="grid size-8 place-items-center rounded-full bg-[#1d1d1b] text-sm text-[#f3f0e8]">M</span>
          margin.
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex" aria-label="Main navigation">
          <a className="transition hover:text-[#e4572e]" href="#method">The method</a>
          <a className="transition hover:text-[#e4572e]" href="#stories">Stories</a>
          <a className="transition hover:text-[#e4572e]" href="#pricing">Pricing</a>
        </nav>
        <a href="#start" className="border-b-2 border-[#1d1d1b] pb-0.5 text-sm font-bold transition hover:border-[#e4572e] hover:text-[#e4572e]">
          Start writing ↗
        </a>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-12 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:pb-28 lg:pt-20">
        <div className="relative z-10">
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#e4572e]">
            <span className="h-px w-9 bg-[#e4572e]" /> Your second brain, on paper
          </p>
          <h1 className="max-w-3xl text-[clamp(3.6rem,7.5vw,7.2rem)] font-black leading-[0.88] tracking-[-0.075em]">
            Think it.<br />Keep it.<br /><em className="font-serif font-normal tracking-[-0.06em] text-[#e4572e]">Connect it.</em>
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-8 text-[#5f5b53]">
            Margin is a calm home for your notes, ideas, and unfinished thoughts. Capture now. Find the thread later.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a id="start" href="#method" className="inline-flex h-14 items-center justify-center rounded-full bg-[#1d1d1b] px-8 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#e4572e]">
              Build your second brain
            </a>
            <span className="text-sm text-[#777168]">Free forever · No credit card</span>
          </div>
        </div>

        <div className="relative mx-auto h-[460px] w-full max-w-[510px]" aria-label="A collection of colorful connected notes">
          <div className="absolute inset-8 rounded-full border border-dashed border-[#aaa398]" />
          <div className="absolute left-1/2 top-1/2 grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#1d1d1b] text-center text-xs font-bold uppercase leading-5 tracking-widest text-white shadow-xl">
            Your<br />mind
          </div>
          {notes.map((note) => (
            <article key={note.title} className={`absolute w-56 rounded-sm ${note.color} ${note.rotate} ${note.x} p-5 shadow-[0_18px_40px_rgba(40,35,25,.14)] transition duration-300 hover:rotate-0 hover:scale-105`}>
              <p className="mb-10 text-[10px] font-bold uppercase tracking-[0.18em] opacity-60">{note.tag}</p>
              <h2 className="font-serif text-2xl leading-tight">{note.title}</h2>
              <div className="mt-5 h-px bg-black/20" />
              <p className="mt-3 text-xs opacity-60">Last tended today ↗</p>
            </article>
          ))}
          <svg className="pointer-events-none absolute inset-0 -z-10 size-full" aria-hidden="true">
            <path d="M90 125 Q250 220 400 90 M105 360 Q260 240 405 340" fill="none" stroke="#1d1d1b" strokeDasharray="5 7" strokeWidth="1" opacity=".35" />
          </svg>
        </div>
      </section>

      <section className="border-y border-[#d5d0c5] bg-[#ebe7dd]" id="method">
        <div className="mx-auto grid max-w-7xl divide-y divide-[#d5d0c5] px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10">
          {[
            ["01", "Capture without friction", "A thought, a quote, a voice memo. Get it down before it gets away."],
            ["02", "Connect the dots", "Links appear naturally as your notes become a web of your own thinking."],
            ["03", "Make something of it", "Turn scattered fragments into essays, plans, and ideas worth sharing."],
          ].map(([number, title, body]) => (
            <article key={number} className="py-10 md:px-9 md:first:pl-0 md:last:pr-0">
              <span className="font-serif text-sm italic text-[#e4572e]">{number}</span>
              <h2 className="mt-5 text-2xl font-bold tracking-tight">{title}</h2>
              <p className="mt-3 leading-7 text-[#6b665e]">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-[.8fr_1.2fr] lg:px-10" id="stories">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e4572e]">From the margins</p>
          <h2 className="mt-4 max-w-md text-4xl font-black leading-none tracking-[-0.05em] sm:text-5xl">Less collecting.<br />More connecting.</h2>
        </div>
        <blockquote className="border-l-2 border-[#e4572e] pl-7 lg:pl-12">
          <p className="font-serif text-3xl leading-snug text-[#39362f]">“I stopped saving things I’d never see again. Margin helped me return to my ideas—and finally do something with them.”</p>
          <footer className="mt-7 flex items-center gap-4">
            <span className="grid size-11 place-items-center rounded-full bg-[#b8c8b0] font-serif font-bold">AK</span>
            <div><cite className="not-italic font-bold">Ana Klein</cite><p className="text-sm text-[#777168]">Writer & researcher</p></div>
          </footer>
        </blockquote>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10" id="pricing">
        <div className="flex flex-col items-start justify-between gap-8 rounded-sm bg-[#1d1d1b] p-8 text-white sm:p-12 md:flex-row md:items-center">
          <div><h2 className="text-3xl font-black tracking-tight sm:text-4xl">Make room for your best thinking.</h2><p className="mt-3 text-white/60">Start free. Your ideas will thank you.</p></div>
          <a href="#start" className="shrink-0 rounded-full bg-[#e4572e] px-7 py-4 font-bold transition hover:bg-white hover:text-[#1d1d1b]">Open your notebook →</a>
        </div>
      </section>
    </main>
  );
}
