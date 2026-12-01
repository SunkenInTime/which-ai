import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Noodle — Your brain, but with pockets",
  description: "A playful second brain for big ideas, tiny thoughts, and everything in between.",
};

const stickers = [
  { text: "ideas!", className: "left-[4%] top-[12%] -rotate-12 bg-[#ff8fab]", shape: "rounded-full" },
  { text: "to-do-ish", className: "right-[5%] top-[8%] rotate-6 bg-[#7bdff2]", shape: "rounded-xl" },
  { text: "aha ✦", className: "left-[8%] bottom-[10%] rotate-6 bg-[#f7d774]", shape: "rounded-full" },
  { text: "read me", className: "right-[7%] bottom-[7%] -rotate-6 bg-[#b8f2a1]", shape: "rounded-xl" },
];

export default function IterationFour() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f4e8] pb-32 text-[#20201d] selection:bg-[#7057ff] selection:text-white">
      <header className="relative z-30 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#" className="flex -rotate-2 items-center gap-2 text-2xl font-black tracking-[-0.08em]" aria-label="Noodle home">
          <span className="grid size-10 rotate-6 place-items-center rounded-[45%_55%_52%_48%] border-2 border-[#20201d] bg-[#ff8fab] text-lg shadow-[3px_3px_0_#20201d]">n</span>
          noodle
        </a>
        <nav className="hidden items-center gap-7 text-sm font-bold md:flex" aria-label="Main navigation">
          <a href="#pockets" className="hover:underline hover:decoration-[#ff6b6b] hover:decoration-4 hover:underline-offset-4">Pockets</a>
          <a href="#how" className="hover:underline hover:decoration-[#7057ff] hover:decoration-4 hover:underline-offset-4">How it works</a>
          <a href="#fans" className="hover:underline hover:decoration-[#16b8a6] hover:decoration-4 hover:underline-offset-4">Fan club</a>
        </nav>
        <a href="#join" className="rounded-xl border-2 border-[#20201d] bg-[#f7d774] px-4 py-2 text-sm font-black shadow-[3px_3px_0_#20201d] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#20201d]">Get the app ↗</a>
      </header>

      <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pt-16">
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-7 inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-[#20201d] bg-white px-4 py-2 text-xs font-black uppercase tracking-wider shadow-[3px_3px_0_#20201d]">
            <span>🧠</span> Your second brain is here <span>✨</span>
          </div>
          <h1 className="text-[clamp(3.4rem,8vw,7.4rem)] font-black leading-[0.86] tracking-[-0.075em]">
            Big brain energy.<br /><span className="relative inline-block"><span className="relative z-10 text-[#7057ff]">Tiny little</span> <span className="relative inline-block -rotate-2 rounded-2xl border-[3px] border-[#20201d] bg-[#ff8fab] px-4 pb-2 shadow-[6px_6px_0_#20201d]">notes.</span></span>
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-base font-medium leading-7 text-[#65635b] sm:text-lg">Noodle is the ridiculously fun home for all your thoughts. Jot it down, mix it up, and pull out something brilliant later.</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#join" className="group -rotate-1 rounded-2xl border-[3px] border-[#20201d] bg-[#7057ff] px-8 py-4 text-lg font-black text-white shadow-[6px_6px_0_#20201d] transition hover:rotate-0 hover:translate-x-1 hover:translate-y-1 hover:shadow-[3px_3px_0_#20201d]">Start noodling — it’s free!</a>
            <span className="flex items-center gap-2 text-xs font-bold text-[#77746b]"><span className="flex -space-x-2"><i className="grid size-7 place-items-center rounded-full border-2 border-[#f8f4e8] bg-[#7bdff2] not-italic">😎</i><i className="grid size-7 place-items-center rounded-full border-2 border-[#f8f4e8] bg-[#f7d774] not-italic">🤓</i><i className="grid size-7 place-items-center rounded-full border-2 border-[#f8f4e8] bg-[#b8f2a1] not-italic">🥳</i></span> 12,000+ happy brains</span>
          </div>
        </div>

        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="absolute -inset-3 -z-10 rotate-1 rounded-[2.5rem] bg-[#7057ff]/15" />
          <div className="relative overflow-hidden rounded-[2rem] border-[3px] border-[#20201d] bg-white shadow-[10px_10px_0_#20201d]">
            <div className="flex h-13 items-center justify-between border-b-[3px] border-[#20201d] bg-[#7bdff2] px-4 py-3 sm:px-6">
              <div className="flex gap-2"><i className="size-3.5 rounded-full border-2 border-[#20201d] bg-[#ff8fab]" /><i className="size-3.5 rounded-full border-2 border-[#20201d] bg-[#f7d774]" /><i className="size-3.5 rounded-full border-2 border-[#20201d] bg-[#b8f2a1]" /></div>
              <span className="rounded-full border-2 border-[#20201d] bg-white px-4 py-1 text-[10px] font-black uppercase tracking-widest">My magnificent brain</span>
              <span className="text-lg">☺</span>
            </div>
            <div className="grid min-h-[380px] md:grid-cols-[190px_1fr]">
              <aside className="hidden border-r-[3px] border-[#20201d] bg-[#f8f4e8] p-4 md:block">
                <p className="mb-4 text-[10px] font-black uppercase tracking-widest text-[#999]">My pockets</p>
                {[["🌈", "All the things", "24"], ["💡", "Bright ideas", "8"], ["🍜", "Lunch thoughts", "3"], ["🚀", "World domination", "5"]].map(([emoji, label, count], index) => (
                  <div key={label} className={`mb-1 flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-xs font-bold ${index === 1 ? "border-2 border-[#20201d] bg-[#f7d774]" : ""}`}><span>{emoji}</span><span className="flex-1">{label}</span><span className="text-[10px] text-[#777]">{count}</span></div>
                ))}
                <div className="mt-6 -rotate-3 rounded-lg border-2 border-dashed border-[#aaa] p-3 text-center text-[10px] font-bold text-[#888]">+ new pocket</div>
              </aside>
              <div className="relative overflow-hidden bg-[radial-gradient(#d8d3c5_1px,transparent_1px)] [background-size:20px_20px] p-5 sm:p-8">
                <div className="mb-6 flex items-center justify-between"><div><p className="text-xs font-black text-[#999]">POCKET / BRIGHT IDEAS</p><h2 className="mt-1 text-2xl font-black tracking-tight">Shower thoughts & sparks</h2></div><span className="grid size-10 place-items-center rounded-full border-2 border-[#20201d] bg-[#ff8fab] text-xl font-black">+</span></div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <article className="rotate-[-2deg] rounded-xl border-2 border-[#20201d] bg-[#f7d774] p-4 shadow-[4px_4px_0_#20201d] transition hover:rotate-0 hover:scale-105"><span className="text-2xl">🪴</span><h3 className="mt-5 font-black leading-tight">Plant subscription, but for offices?</h3><p className="mt-3 text-[10px] font-bold opacity-50">TUESDAY AT 08:14</p></article>
                  <article className="translate-y-4 rotate-[3deg] rounded-xl border-2 border-[#20201d] bg-[#b8f2a1] p-4 shadow-[4px_4px_0_#20201d] transition hover:rotate-0 hover:scale-105"><span className="text-2xl">🛼</span><h3 className="mt-5 font-black leading-tight">A newsletter about forgotten hobbies</h3><p className="mt-3 text-[10px] font-bold opacity-50">MONDAY AT 22:03</p></article>
                  <article className="rotate-[-1deg] rounded-xl border-2 border-[#20201d] bg-[#ff8fab] p-4 shadow-[4px_4px_0_#20201d] transition hover:rotate-0 hover:scale-105"><span className="text-2xl">🥞</span><h3 className="mt-5 font-black leading-tight">Pancakes for dinner is self-care</h3><p className="mt-3 text-[10px] font-bold opacity-50">SUNDAY AT 19:45</p></article>
                </div>
                <div className="absolute bottom-5 right-6 hidden rotate-[-5deg] rounded-lg border-2 border-[#20201d] bg-[#7057ff] px-4 py-3 text-xs font-black text-white shadow-[3px_3px_0_#20201d] sm:block">these 3 connect! ↗</div>
              </div>
            </div>
          </div>
          {stickers.map((sticker) => <span key={sticker.text} className={`absolute z-20 hidden border-2 border-[#20201d] px-5 py-3 text-sm font-black shadow-[4px_4px_0_#20201d] lg:block ${sticker.className} ${sticker.shape}`}>{sticker.text}</span>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8" id="pockets">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><h2 className="max-w-xl text-4xl font-black leading-none tracking-[-0.055em] sm:text-5xl">Your brain called.<br />It wants <span className="text-[#7057ff]">pockets.</span></h2><p className="max-w-sm font-medium leading-7 text-[#77746b]">Not another complicated system. Just cozy little places for every kind of thought.</p></div>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { icon: "✏️", title: "Scribble anything", body: "Words, lists, doodles, links. If it’s in your head, it belongs in Noodle.", color: "bg-[#7bdff2]", tilt: "rotate-1" },
            { icon: "🧲", title: "Watch ideas stick", body: "Noodle finds surprising connections between notes. You get the credit.", color: "bg-[#ff8fab]", tilt: "-rotate-1" },
            { icon: "🎁", title: "Unwrap them later", body: "The right note pops back up when you need it. Like a gift from past you.", color: "bg-[#f7d774]", tilt: "rotate-2" },
          ].map((feature) => (
            <article key={feature.title} className={`${feature.color} ${feature.tilt} rounded-3xl border-[3px] border-[#20201d] p-7 shadow-[7px_7px_0_#20201d] transition hover:rotate-0 hover:-translate-y-1`}><span className="grid size-14 place-items-center rounded-2xl border-[3px] border-[#20201d] bg-white text-3xl">{feature.icon}</span><h3 className="mt-8 text-2xl font-black tracking-tight">{feature.title}</h3><p className="mt-3 font-medium leading-7 text-black/60">{feature.body}</p></article>
          ))}
        </div>
      </section>

      <section className="border-y-[3px] border-[#20201d] bg-[#20201d] py-5 text-white" aria-label="What you can save">
        <div className="flex min-w-max animate-pulse items-center justify-center gap-8 text-sm font-black uppercase tracking-widest"><span>Shopping lists</span><span className="text-[#ff8fab]">✦</span><span>Million-dollar ideas</span><span className="text-[#7bdff2]">✦</span><span>Dream journals</span><span className="text-[#f7d774]">✦</span><span>Song lyrics</span><span className="text-[#b8f2a1]">✦</span><span>Your next big thing</span></div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-24 text-center sm:px-8" id="fans">
        <div className="relative rounded-[2rem] border-[3px] border-[#20201d] bg-white p-8 shadow-[9px_9px_0_#7057ff] sm:p-12">
          <span className="absolute -top-6 left-8 -rotate-6 rounded-lg border-2 border-[#20201d] bg-[#b8f2a1] px-4 py-2 text-xs font-black uppercase tracking-widest">A note from Sam</span>
          <blockquote className="text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl">“I came for the cute notes.<br className="hidden sm:block" /> I stayed because I finally <span className="underline decoration-[#ff8fab] decoration-[6px] underline-offset-4">finished my book.</span>”</blockquote>
          <p className="mt-6 text-sm font-bold text-[#888]">Sam Rivera · Professional overthinker, amateur novelist</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-8" id="join">
        <div className="relative overflow-hidden rounded-[2.5rem] border-[3px] border-[#20201d] bg-[#7057ff] px-6 py-14 text-center text-white shadow-[10px_10px_0_#20201d] sm:py-20">
          <span className="absolute left-[6%] top-[15%] -rotate-12 text-5xl">✦</span><span className="absolute bottom-[10%] right-[8%] rotate-12 text-6xl">☺</span>
          <h2 className="text-4xl font-black tracking-[-0.055em] sm:text-6xl">Ready, set, noodle!</h2>
          <p className="mx-auto mt-5 max-w-md font-medium leading-7 text-white/70">Your best ideas are bouncing around in there. Give them somewhere fun to land.</p>
          <form className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
            <label htmlFor="playful-email" className="sr-only">Email address</label>
            <input id="playful-email" type="email" required placeholder="smartypants@email.com" className="min-w-0 flex-1 rounded-xl border-[3px] border-[#20201d] bg-white px-5 py-4 text-sm font-bold text-[#20201d] outline-none placeholder:text-[#999] focus:ring-4 focus:ring-[#f7d774]" />
            <button className="rounded-xl border-[3px] border-[#20201d] bg-[#f7d774] px-6 py-4 font-black text-[#20201d] shadow-[4px_4px_0_#20201d] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#20201d]">Let’s go! →</button>
          </form>
        </div>
      </section>
    </main>
  );
}
