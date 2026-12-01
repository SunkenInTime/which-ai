import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zapnote — think out loud",
  description: "The loud, fast, delightfully unorganized second brain.",
};

const stream = [
  { type: "idea", text: "A library, but the books find you.", meta: "Just now" },
  { type: "link", text: "The surprising history of the index card", meta: "2m ago" },
  { type: "voice", text: "Voice note · 0:42 — “What if the onboarding was a game?”", meta: "8m ago" },
  { type: "task", text: "Send Mina the good version of the brief", meta: "14m ago" },
];

const benefits = [
  { title: "Zero filing required", copy: "Throw it in. Zapnote catches the words, the source, and the context. You can sort it never." },
  { title: "Search that gets you", copy: "Type the half-remembered phrase. We’ll find the note, the screenshot, and the thing you meant." },
  { title: "Fast is a feature", copy: "Capture from anywhere in under a second. Your idea shouldn’t have to wait for an app to load." },
];

export default function DesignFive() {
  return (
    <main id="top" className="zap">
      <header className="zap-header">
        {/* Gallery adaptation: the source linked to "/5", reloading the page at its top; inside the gallery (and its
            compare and Lab Guess panes) that would load a whole gallery page, so it scrolls to the top instead. */}
        <a className="zap-logo" href="#top">ZAPNOTE!</a>
        <nav className="zap-nav" aria-label="Main navigation">
          <a href="#stream">The stream</a>
          <a href="#why">Why it slaps</a>
          <a href="#get">Get it</a>
        </nav>
        <a className="zap-button zap-button--small" href="#get">Get the app</a>
      </header>

      <section className="zap-hero" aria-labelledby="zap-title">
        <div className="zap-burst" aria-hidden="true">NEW!<br />BRAIN<br />JUST<br />DROPPED</div>
        <p className="zap-kicker">Your head is full. Let it out.</p>
        <h1 id="zap-title">Think it.<br /><span>Zap it.</span><br />Keep it.</h1>
        <div className="zap-hero__aside">
          <p>
            The notes app for people with 47 tabs, 12 half-finished ideas, and
            one brilliant thought they refuse to lose.
          </p>
          <a className="zap-button" href="#get">Start zapping — it’s free</a>
          <small>Mac · Windows · Phone · Browser · Probably your fridge soon</small>
        </div>
        <div className="zap-bolt" aria-hidden="true">ϟ</div>
      </section>

      <section className="zap-ticker" aria-label="Product highlights">
        <div>
          <span>CAPTURE AT THE SPEED OF THOUGHT</span><span aria-hidden="true">✹</span>
          <span>NO FOLDERS</span><span aria-hidden="true">✹</span>
          <span>NO FUSS</span><span aria-hidden="true">✹</span>
          <span>NO LOST IDEAS</span><span aria-hidden="true">✹</span>
        </div>
      </section>

      <section className="zap-stream" id="stream" aria-labelledby="zap-stream-title">
        <div className="zap-stream__copy">
          <p className="zap-kicker">This is your brain on Zapnote</p>
          <h2 id="zap-stream-title">One stream.<br />All the good stuff.</h2>
          <p>
            Notes, links, tasks, and voice memos land in one fast-moving stream.
            No decisions about where things go. Future you can search it.
          </p>
          <a className="zap-text-link" href="#why">Why this works</a>
        </div>
        <div className="zap-phone">
          <div className="zap-phone__top">
            <span>9:41</span>
            <span>ZAPNOTE</span>
            <span>●</span>
          </div>
          <div className="zap-compose">
            <span>What’s on your mind?</span>
            <span className="zap-compose__button">Zap it</span>
          </div>
          <div className="zap-feed">
            {stream.map((item) => (
              <article className={`zap-feed__item zap-feed__item--${item.type}`} key={item.text}>
                <span className="zap-feed__type">{item.type}</span>
                <p>{item.text}</p>
                <time>{item.meta}</time>
              </article>
            ))}
          </div>
          <div className="zap-phone__nav" aria-hidden="true">
            <span className="is-active">Stream</span>
            <span>Search</span>
            <span>You</span>
          </div>
        </div>
      </section>

      <section className="zap-why" id="why" aria-labelledby="zap-why-title">
        <div className="zap-why__heading">
          <p className="zap-kicker">Finally, software with a pulse</p>
          <h2 id="zap-why-title">Your brain isn’t a filing cabinet.</h2>
        </div>
        <div className="zap-benefits">
          {benefits.map((benefit, index) => (
            <article key={benefit.title}>
              <span className="zap-benefits__icon" aria-hidden="true">{["↯", "⌕", "»"][index]}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="zap-shout">
        <p>“I found a note from three years ago that solved a problem I had yesterday. I actually yelled.”</p>
        <span>Theo, product designer and reformed folder-maker</span>
      </section>

      <section className="zap-get" id="get">
        <div className="zap-get__sticker" aria-hidden="true">FREE<br />FOREVER*<br /><small>*for the basics</small></div>
        <h2>Your next idea deserves better than a forgotten tab.</h2>
        <a className="zap-button zap-button--dark" href="mailto:hello@example.com?subject=Zapnote%20me">Get Zapnote</a>
        <p>Set up in 30 seconds. Bring your messy notes. We’ll keep up.</p>
      </section>

      <footer className="zap-footer">
        <span>ZAPNOTE!</span>
        <span>Made for the beautifully distracted.</span>
        <a href="mailto:hello@example.com">hello@zapnote.example</a>
      </footer>
    </main>
  );
}