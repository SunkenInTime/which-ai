import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nook — your brain's favorite place",
  description: "A friendly, playful home for notes and bright ideas.",
};

const notes = [
  { text: "Ask better questions", color: "yellow", rotate: "-6deg", className: "nook-note--one" },
  { text: "Book idea: chapter 4", color: "pink", rotate: "5deg", className: "nook-note--two" },
  { text: "Call Grandma Sunday", color: "blue", rotate: "-3deg", className: "nook-note--three" },
  { text: "What if we tried it backwards?", color: "green", rotate: "7deg", className: "nook-note--four" },
];

const steps = [
  { title: "Catch it", copy: "A thought, a link, a voice memo. Get it into Nook before it slips away." },
  { title: "Make it yours", copy: "Add a doodle, a highlight, a reminder. Notes should feel like your stuff." },
  { title: "Find it later", copy: "Search the words you remember. Nook finds the note, even if it was a messy one." },
];

export default function DesignThree() {
  return (
    <main id="top" className="nook">
      <header className="nook-header">
        {/* Gallery adaptation: the source linked to "/3", reloading the page at its top; inside the gallery (and its
            compare and Lab Guess panes) that would load a whole gallery page, so it scrolls to the top instead. */}
        <a className="nook-logo" href="#top" aria-label="Nook home">
          <span aria-hidden="true">n</span>ook
        </a>
        <nav className="nook-nav" aria-label="Main navigation">
          <a href="#inside">What’s inside</a>
          <a href="#notes">Little notes</a>
          <a href="#join">Come on in</a>
        </nav>
        <a className="nook-button nook-button--small" href="#join">Try Nook</a>
      </header>

      <section className="nook-hero" aria-labelledby="nook-title">
          <div className="nook-hero__copy">
          <p className="nook-kicker">Your second brain, without the serious face</p>
          <h1 id="nook-title">Big ideas need a little nook.</h1>
          <p className="nook-lede">
            A cheerful home for all the things worth remembering — from brilliant
            ideas to “don’t forget the good olive oil.”
          </p>
          <div className="nook-actions">
            <a className="nook-button" href="#join">Make yourself at home</a>
            <a className="nook-play" href="#inside"><span aria-hidden="true">▶</span> See how it feels</a>
          </div>
          <p className="nook-footnote">Free for your first 1,000 notes. No credit card, no fuss.</p>
        </div>

        <div className="nook-board-wrap">
          <div className="nook-board" aria-label="A playful board of sticky notes">
            <div className="nook-board__bar">
              <span className="nook-board__dot" />
              <span className="nook-board__dot" />
              <span className="nook-board__dot" />
              <p>my brain, today</p>
            </div>
            <div className="nook-board__canvas" id="notes">
              <div className="nook-doodle nook-doodle--arrow" aria-hidden="true">↘</div>
              <div className="nook-doodle nook-doodle--star" aria-hidden="true">✦</div>
              {notes.map((note) => (
                <div
                  className={`nook-note nook-note--${note.color} ${note.className}`}
                  key={note.text}
                  style={{ transform: `rotate(${note.rotate})` }}
                >
                  <span className="nook-note__tape" aria-hidden="true" />
                  {note.text}
                </div>
              ))}
              <div className="nook-reminder">
                <span className="nook-reminder__check" aria-hidden="true">✓</span>
                <div>
                  <strong>Water the plants</strong>
                  <small>Today at 5:30 · Done-ish</small>
                </div>
              </div>
            </div>
          </div>
          <div className="nook-sticker" aria-hidden="true">oh!<br />that’s<br />where it is.</div>
        </div>
      </section>

      <section className="nook-marquee" aria-label="Things you can keep in Nook">
        <div>
          <span>bright ideas</span><span aria-hidden="true">✳</span>
          <span>grocery lists</span><span aria-hidden="true">✳</span>
          <span>half-baked plans</span><span aria-hidden="true">✳</span>
          <span>favorite quotes</span><span aria-hidden="true">✳</span>
          <span>shower thoughts</span><span aria-hidden="true">✳</span>
        </div>
      </section>

      <section className="nook-inside" id="inside" aria-labelledby="nook-inside-title">
        <div className="nook-inside__heading">
          <p className="nook-kicker">Less organizing. More noticing.</p>
          <h2 id="nook-inside-title">A place for every kind of thought.</h2>
          <p>Not everything needs a folder. Some things just need to be findable.</p>
        </div>
        <div className="nook-steps">
          {steps.map((step, index) => (
            <article key={step.title}>
              <span className="nook-steps__number" aria-hidden="true">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="nook-testimonial">
        <div className="nook-testimonial__face" aria-hidden="true">☺</div>
        <blockquote>
          “Nook is the first notes app that doesn’t make me feel behind on my own life.”
        </blockquote>
        <p>Jules, chronic overthinker and enthusiastic list-maker</p>
      </section>

      <section className="nook-join" id="join">
        <p className="nook-kicker">There’s room for your weird ideas, too</p>
        <h2>Come in. Make a note.</h2>
        <p>Your next favorite thought is probably already on its way.</p>
        <a className="nook-button nook-button--light" href="mailto:hello@example.com?subject=I%20want%20a%20Nook">Claim your nook</a>
      </section>

      <footer className="nook-footer">
        <span>nook</span>
        <span>Keep the good stuff.</span>
        <a href="mailto:hello@example.com">Say hello</a>
      </footer>
    </main>
  );
}