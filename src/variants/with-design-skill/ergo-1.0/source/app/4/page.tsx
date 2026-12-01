import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Still — a notebook for deep work",
  description: "A calm, precise place for thinking without interruption.",
};

const principles = [
  { number: "01", title: "Write without an audience", copy: "No feeds, followers, or performative productivity. Just a page and the thing you are trying to understand." },
  { number: "02", title: "Return without friction", copy: "Daily notes, backlinks, and a dependable search keep the path back to your thinking short." },
  { number: "03", title: "Leave with your work", copy: "Plain text files, open formats, and complete exports. Your notes remain yours on any device, forever." },
];

export default function DesignFour() {
  return (
    <main id="top" className="still">
      <header className="still-header">
        {/* Gallery adaptation: the source linked to "/4", reloading the page at its top; inside the gallery (and its
            compare and Lab Guess panes) that would load a whole gallery page, so it scrolls to the top instead. */}
        <a className="still-brand" href="#top">Still</a>
        <nav className="still-nav" aria-label="Main navigation">
          <a href="#approach">Approach</a>
          <a href="#workspace">Workspace</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <a className="still-header__link" href="#begin">Download for Mac</a>
      </header>

      <section className="still-hero" aria-labelledby="still-title">
        <p className="still-intro">A notebook for thinking, not performing</p>
        <h1 id="still-title">Make room for<br />the thought.</h1>
        <div className="still-hero__bottom">
          <p>
            Still is a quiet writing environment for research, reflection, and
            long projects. It holds your notes without asking for your attention.
          </p>
          <div className="still-actions">
            <a className="still-button" href="#begin">Try Still free</a>
            <a className="still-link" href="#workspace">See the workspace</a>
          </div>
        </div>
      </section>

      <section className="still-workspace" id="workspace" aria-label="A preview of the Still workspace">
        <div className="still-window">
          <div className="still-window__bar">
            <span>Still</span>
            <span>Research / On attention</span>
            <span>Saved</span>
          </div>
          <div className="still-window__body">
            <aside className="still-sidebar" aria-label="Sample note list">
              <p>Notes</p>
              <ul>
                <li>Daily note <span>Today</span></li>
                <li className="is-active">On attention <span>12</span></li>
                <li>Reading: The shallows <span>8</span></li>
                <li>Ideas for the essay <span>5</span></li>
                <li>Unsorted <span>3</span></li>
              </ul>
              <div className="still-sidebar__bottom">
                <span>All notes</span>
                <span>248</span>
              </div>
            </aside>
            <article className="still-editor">
              <p className="still-editor__date">Tuesday, 12 November</p>
              <h2>On attention</h2>
              <p>
                Attention is not a resource I spend so much as a relationship I
                enter. The quality of what I notice depends on the pace I keep.
              </p>
              <p>
                A tool for thought should protect that pace. It should make room
                for the difficult sentence instead of offering an easier thing
                to do.
              </p>
              <p className="still-editor__link">Related: <a href="#approach">The ethics of tools</a></p>
              <span className="still-cursor" aria-hidden="true" />
            </article>
            <aside className="still-context" aria-label="Sample linked notes">
              <p>Linked to this note</p>
              <a href="#approach">The ethics of tools</a>
              <a href="#approach">Deep work is not an aesthetic</a>
              <a href="#approach">Notes from the library</a>
              <div>
                <span>3 backlinks</span>
                <span>612 words</span>
              </div>
            </aside>
          </div>
        </div>
        <p className="still-caption">A three-pane workspace that stays out of the way: notes, writing, and context.</p>
      </section>

      <section className="still-approach" id="approach" aria-labelledby="still-approach-title">
        <div className="still-approach__heading">
          <p>Design principles</p>
          <h2 id="still-approach-title">Less software.<br />More thought.</h2>
        </div>
        <div className="still-principles">
          {principles.map((principle) => (
            <article key={principle.number}>
              <span>{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="still-detail">
        <div className="still-detail__quote">
          <p>“The best tool I’ve used in years, mostly because I barely notice it.”</p>
          <span>Anaïs, historian and Still user</span>
        </div>
        <div className="still-specs">
          <div><span>Platforms</span><p>macOS, Windows, Linux, iOS</p></div>
          <div><span>Storage</span><p>Local Markdown, end-to-end encrypted sync</p></div>
          <div><span>Offline</span><p>Fully functional, no account required</p></div>
        </div>
      </section>

      <section className="still-pricing" id="pricing">
        <div>
          <p>One price. No subscription.</p>
          <h2>$79 once. Yours for good.</h2>
        </div>
        <div className="still-pricing__action" id="begin">
          <p>Includes every future update and one year of sync. Free for 30 days.</p>
          <a className="still-button" href="mailto:hello@example.com?subject=Download%20Still">Download Still</a>
        </div>
      </section>

      <footer className="still-footer">
        <span>Still Software Co.</span>
        <span>Made slowly, for careful work.</span>
        <a href="#approach">Colophon</a>
      </footer>
    </main>
  );
}