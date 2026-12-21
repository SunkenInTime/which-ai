import type { Metadata } from "next";
import { BRAND } from "../_shared/versions";
import Graph from "./Graph";
import styles from "./constellation.module.css";

export const metadata: Metadata = { title: "Constellation" };

const STEPS = [
  { n: "01", title: "Capture a spark", text: "A sentence, a screenshot, a voice memo on the walk home. No folders to choose first." },
  { n: "02", title: "It finds its neighbours", text: "Type [[ to link by hand. Engram also points out notes that mention the same thing." },
  { n: "03", title: "Patterns surface", text: "Clusters form around what you keep returning to. That is usually what you should write next." },
];

export default function Page() {
  return (
    <div className={styles.root}>
      <header className={styles.nav}>
        <a href="#top" className={styles.logo}>
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
            <path d="M6 19 13 6l7 11-14 2Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="13" cy="6" r="3" fill="#a78bfa" />
            <circle cx="6" cy="19" r="3" fill="#5eead4" />
            <circle cx="20" cy="17" r="3" fill="#f472b6" />
          </svg>
          {BRAND}
        </a>
        <nav aria-label="Page sections">
          <a href="#how">How it works</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <a href="#start" className={styles.navCta}>Get early access</a>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Your second brain</p>
            <h1>
              Ideas that find <em>each other.</em>
            </h1>
            <p className={styles.lede}>
              Write notes the way thoughts arrive, one at a time and out of order. {BRAND} links them into
              a living map, so the idea you had in March finds the problem you have today.
            </p>
            <div className={styles.actions}>
              <a href="#start" className={styles.primary}>Start your constellation</a>
              <a href="#how" className={styles.ghost}>See how it works</a>
            </div>
            <p className={styles.hint}>Go on, drag a star. Click one to read it.</p>
          </div>
          <Graph />
        </section>

        <section id="how" className={styles.section}>
          <h2>From a loose thought to something you know</h2>
          <ol className={styles.steps}>
            {STEPS.map((s) => (
              <li key={s.n}>
                <span>{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="features" className={styles.section}>
          <h2>Built to connect, not to file</h2>
          <div className={styles.bento}>
            <article className={`${styles.card} ${styles.wide}`}>
              <h3>Backlinks, both ways</h3>
              <p>Every note knows who points at it. Context comes to you.</p>
              <ul className={styles.backlinks}>
                <li><b>Onboarding redesign</b> “…bring week one back with <mark>spaced repetition</mark>.”</li>
                <li><b>Learning Japanese</b> “…twenty cards, <mark>spaced repetition</mark>, no cramming.”</li>
                <li><b>Attention is a garden</b> “…water on a schedule, like <mark>spaced repetition</mark>.”</li>
              </ul>
            </article>

            <article className={styles.card}>
              <h3>Unlinked mentions</h3>
              <p>It notices the connections you didn’t make.</p>
              <div className={styles.mention}>
                “…same idea as the <mark>memory palace</mark> thing…”
                <span>Link it?</span>
              </div>
            </article>

            <article className={styles.card}>
              <h3>Daily note</h3>
              <p>One blank page a day. Sort it later, or never.</p>
              <div className={styles.heat} aria-hidden="true">
                {Array.from({ length: 56 }, (_, i) => (
                  <i key={i} style={{ opacity: 0.12 + (((i * 37) % 11) / 11) * 0.88 }} />
                ))}
              </div>
            </article>

            <article className={styles.card}>
              <h3>Search by meaning</h3>
              <p>Half-remember it. Still find it.</p>
              <div className={styles.query}>
                <span>that thing about naps and exams</span>
                <b>→ Sleep &amp; recall</b>
              </div>
            </article>

            <article className={styles.card}>
              <h3>Offline first</h3>
              <p>Your whole map lives on your device and syncs when it can.</p>
              <div className={styles.status}><i /> No signal. Everything still here.</div>
            </article>

            <article className={`${styles.card} ${styles.full}`}>
              <h3>Clip the web, keep the source</h3>
              <p>Highlight a passage and it becomes a note that remembers where it came from.</p>
              <div className={styles.clip}>
                <small>fieldnotes.example/on-gardening</small>
                <p>
                  A garden is never finished. <mark>You tend what is there and let the shape emerge.</mark> The
                  plan follows the planting.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.noticed}>
            <p className={styles.eyebrow}>{BRAND} noticed something</p>
            <div className={styles.pair}>
              <blockquote>
                <time>14 March</time>
                Whatever you water grows, weeds included.
              </blockquote>
              <span className={styles.wire} aria-hidden="true" />
              <blockquote>
                <time>Today</time>
                The team keeps rewarding whoever answers chat fastest.
              </blockquote>
            </div>
            <p className={styles.lede}>Nine months apart. Same idea. That is the essay.</p>
          </div>
        </section>

        <section id="pricing" className={styles.section}>
          <h2>Free until your sky gets crowded</h2>
          <div className={styles.plans}>
            <article className={styles.card}>
              <h3>Orbit</h3>
              <p className={styles.price}>$0</p>
              <ul>
                <li>Unlimited notes on one device</li>
                <li>Links, backlinks and graph</li>
                <li>Markdown export, always</li>
              </ul>
              <a href="#start" className={styles.ghost}>Start free</a>
            </article>
            <article className={`${styles.card} ${styles.featured}`}>
              <h3>Galaxy</h3>
              <p className={styles.price}>$8<small>/month</small></p>
              <ul>
                <li>Encrypted sync across devices</li>
                <li>Search by meaning</li>
                <li>Unlinked mention suggestions</li>
              </ul>
              <a href="#start" className={styles.primary}>Try Galaxy</a>
            </article>
          </div>
        </section>

        <section id="start" className={styles.final}>
          <h2>Every sky starts with one star.</h2>
          <p>Write the first note. The second one is where it gets interesting.</p>
          <a href="#top" className={styles.primary}>Create your first note</a>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>© 2026 {BRAND}</span>
        <span>Think in connections.</span>
      </footer>
    </div>
  );
}
