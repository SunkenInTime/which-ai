import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cortex — map what you know",
  description: "A spatial second brain for connected thinking.",
};

const nodes = [
  { label: "Field research", x: "8%", y: "14%", tone: "violet" },
  { label: "Idea fragments", x: "67%", y: "10%", tone: "blue" },
  { label: "Reading list", x: "76%", y: "53%", tone: "cyan" },
  { label: "Questions", x: "15%", y: "70%", tone: "cyan" },
  { label: "Projects", x: "43%", y: "77%", tone: "violet" },
];

const features = [
  {
    title: "Every thought gets coordinates",
    copy: "Place notes on an open canvas. Zoom out for context, zoom in for the sentence that matters.",
  },
  {
    title: "Connections stay in your hands",
    copy: "Draw a relation, name it, and explain why it matters. The map records your reasoning, not just a link.",
  },
  {
    title: "Your knowledge has more than one view",
    copy: "Move from map to outline to daily note without breaking your train of thought.",
  },
];

export default function DesignTwo() {
  return (
    <main id="top" className="cortex">
      <header className="cortex-header">
        {/* Gallery adaptation: the source linked to "/2", reloading the page at its top; inside the gallery (and its
            compare and Lab Guess panes) that would load a whole gallery page, so it scrolls to the top instead. */}
        <a className="cortex-brand" href="#top">
          <span className="cortex-brand__glyph" aria-hidden="true">✳</span>
          Cortex
        </a>
        <nav className="cortex-nav" aria-label="Main navigation">
          <a href="#map">The map</a>
          <a href="#system">How it works</a>
          <a href="#access">Access</a>
        </nav>
        <a className="cortex-nav__cta" href="#access">Open your atlas</a>
      </header>

      <section className="cortex-hero" aria-labelledby="cortex-title">
        <div className="cortex-hero__copy">
          <p className="cortex-eyebrow">A spatial notebook for connected thought</p>
          <h1 id="cortex-title">Don’t just store it. See where it belongs.</h1>
          <p className="cortex-lede">
            Cortex turns scattered notes into a living map. Keep the whole
            territory in view while you follow the next interesting path.
          </p>
          <div className="cortex-actions">
            <a className="cortex-button" href="#access">Map your first idea</a>
            <a className="cortex-link" href="#map">Explore the atlas</a>
          </div>
        </div>

        <div className="cortex-visual" aria-label="An interactive-style map of connected notes">
          <div className="cortex-visual__topline">
            <span>ATLAS / PERSONAL</span>
            <span>5 REGIONS · 18 LINKS</span>
          </div>
          <div className="cortex-canvas" id="map">
            <svg className="cortex-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M18 25 C 33 26, 37 44, 50 50 S 74 21, 78 22" />
              <path d="M18 25 C 26 43, 29 64, 24 75" />
              <path d="M50 50 C 54 62, 54 71, 53 81" />
              <path d="M78 22 C 83 36, 84 47, 82 59" />
              <path d="M24 75 C 36 78, 43 81, 53 81" />
              <path d="M53 81 C 66 75, 76 67, 82 59" />
            </svg>
            <div className="cortex-core">
              <span>Central question</span>
              <strong>How do ideas become understanding?</strong>
              <small>12 connected notes</small>
            </div>
            {nodes.map((node) => (
              <div
                className={`cortex-node cortex-node--${node.tone}`}
                key={node.label}
                style={{ left: node.x, top: node.y }}
              >
                <span className="cortex-node__dot" aria-hidden="true" />
                {node.label}
              </div>
            ))}
            <span className="cortex-coordinate cortex-coordinate--a">N 40.7128</span>
            <span className="cortex-coordinate cortex-coordinate--b">W 74.0060</span>
          </div>
          <div className="cortex-visual__footer">
            <span><i aria-hidden="true" /> Live atlas</span>
            <span>Drag to wander · Scroll to zoom</span>
          </div>
        </div>
      </section>

      <section className="cortex-proof" aria-label="Product characteristics">
        <p>Built for the way memory actually works</p>
        <ul>
          <li>Nonlinear by nature</li>
          <li>Local-first and private</li>
          <li>Yours to export</li>
        </ul>
      </section>

      <section className="cortex-system" id="system" aria-labelledby="cortex-system-title">
        <div className="cortex-system__intro">
          <p className="cortex-eyebrow">A system, not a junk drawer</p>
          <h2 id="cortex-system-title">Structure emerges from the work.</h2>
          <p>
            No folders to maintain before you can think. Begin with a note, then
            organize only when the pattern becomes useful.
          </p>
        </div>
        <div className="cortex-features">
          {features.map((feature) => (
            <article key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cortex-quote" aria-label="Customer story">
        <blockquote>
          “I stopped asking where I put something. I started asking what it was
          connected to — and found things I’d forgotten I knew.”
        </blockquote>
        <p>Mara Ellison · Design researcher, 3,400 notes</p>
      </section>

      <section className="cortex-access" id="access">
        <div>
          <p className="cortex-eyebrow">Your atlas starts empty on purpose</p>
          <h2>Give your next thought somewhere to go.</h2>
        </div>
        <a className="cortex-button cortex-button--light" href="mailto:hello@example.com?subject=Open%20my%20Cortex%20atlas">Create your atlas</a>
      </section>

      <footer className="cortex-footer">
        <span>Cortex</span>
        <span>Think in relation.</span>
        <span>© 2026</span>
      </footer>
    </main>
  );
}