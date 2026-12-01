import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Serein — a second brain with a past",
  description: "An archive for the ideas you do not want to lose.",
};

const entries = [
  {
    date: "14 October",
    title: "On keeping a commonplace book",
    note: "A thought is not a possession until you can find it again. Index the thought, not just the page.",
    tag: "Attention",
  },
  {
    date: "02 October",
    title: "The shape of a good question",
    note: "What would I believe if the opposite were true? A prompt for reading against the grain.",
    tag: "Inquiry",
  },
  {
    date: "21 September",
    title: "A walk is a kind of editing",
    note: "Leave the desk with one question. Return with fewer words and a clearer sentence.",
    tag: "Process",
  },
];

export default function DesignOne() {
  return (
    <main id="top" className="archive">
      <header className="archive-header">
        {/* Gallery adaptation: the source linked to "/1", reloading the page at its top; inside the gallery (and its
            compare and Lab Guess panes) that would load a whole gallery page, so it scrolls to the top instead. */}
        <a className="archive-mark" href="#top" aria-label="Serein home">
          Serein
        </a>
        <p className="archive-motto">A commonplace book for the digital age</p>
        <nav className="archive-nav" aria-label="Main navigation">
          <a href="#method">Method</a>
          <a href="#record">The record</a>
          <a className="archive-enter" href="#begin">Begin writing</a>
        </nav>
      </header>

      <section className="archive-hero" aria-labelledby="archive-title">
        <div className="archive-hero__text">
          <p className="archive-date">Volume I · Notes on a life of thought</p>
          <h1 id="archive-title">Give your ideas a place to grow roots.</h1>
          <p className="archive-lede">
            Serein is a patient archive for half-formed thoughts, borrowed wisdom,
            and the connections that appear when you return to them.
          </p>
          <div className="archive-actions">
            <a className="archive-button" href="#begin">Start your commonplace book</a>
            <a className="archive-text-link" href="#record">Read a sample entry</a>
          </div>
        </div>

        <div className="archive-specimen" aria-label="A sample note card">
          <div className="archive-specimen__pin" aria-hidden="true" />
          <p className="archive-specimen__kicker">Note no. 0042</p>
          <h2>“The mind is not a vessel to be filled, but a fire to be kindled.”</h2>
          <p className="archive-specimen__source">After Plutarch</p>
          <div className="archive-specimen__rule" />
          <p className="archive-specimen__aside">
            Filed under <em>Education</em>, cross-referenced with <em>Curiosity</em>.
          </p>
          <div className="archive-stamp" aria-hidden="true">Kept<br />with care</div>
        </div>
      </section>

      <section className="archive-index" id="method" aria-labelledby="archive-method-title">
        <div className="archive-section-head">
          <p>On the method</p>
          <h2 id="archive-method-title">Remembering is a practice, not a feature.</h2>
        </div>
        <div className="archive-method-grid">
          <article>
            <span className="archive-method__mark" aria-hidden="true">✳</span>
            <h3>Collect what catches you</h3>
            <p>
              Save a sentence, a sketch, a source. Keep the context attached so
              every fragment remains meaningful.
            </p>
          </article>
          <article>
            <span className="archive-method__mark" aria-hidden="true">⌁</span>
            <h3>Return with intention</h3>
            <p>
              Revisit old notes in a daily review. Add what you know now; let the
              original thought remain.
            </p>
          </article>
          <article>
            <span className="archive-method__mark" aria-hidden="true">∞</span>
            <h3>Let ideas find each other</h3>
            <p>
              Link one note to another in your own words. A body of thought grows
              through relation, not storage.
            </p>
          </article>
        </div>
      </section>

      <section className="archive-record" id="record" aria-labelledby="archive-record-title">
        <div className="archive-record__heading">
          <p>From the record</p>
          <h2 id="archive-record-title">Recent leaves</h2>
          <span>Three entries from a working notebook.</span>
        </div>
        <div className="archive-entries">
          {entries.map((entry) => (
            <article className="archive-entry" key={entry.title}>
              <time>{entry.date}</time>
              <div>
                <h3>{entry.title}</h3>
                <p>{entry.note}</p>
              </div>
              <span className="archive-entry__tag">{entry.tag}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="archive-closing" id="begin">
        <p className="archive-closing__ornament" aria-hidden="true">❧</p>
        <h2>A thought kept is a thought you can return to.</h2>
        <p>Start with one note. Give it a title, a place, and a little room to breathe.</p>
        <a className="archive-button" href="mailto:hello@example.com?subject=Start%20my%20Serein%20archive">Request an invitation</a>
        <p className="archive-closing__fine">Private by default · Export whenever you wish</p>
      </section>

      <footer className="archive-footer">
        <span>Serein</span>
        <span>Notes for the long now</span>
        <span>MMXXVI</span>
      </footer>
    </main>
  );
}