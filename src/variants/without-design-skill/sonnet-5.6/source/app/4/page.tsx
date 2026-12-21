import type { Metadata } from "next";
import { BRAND } from "../_shared/versions";
import Board from "./Board";
import styles from "./pinboard.module.css";

export const metadata: Metadata = { title: "Pinboard" };

const TICKER = [
  "voice memos",
  "screenshots",
  "half-formed ideas",
  "that link you’ll “read later”",
  "whiteboard photos",
  "shower thoughts",
  "recipes",
  "things Sam said",
];

const CAPTURE = [
  { icon: "🎙️", title: "Say it", text: "Hold the button and ramble. You get the audio and a transcript you can search.", tone: "pink" },
  { icon: "📸", title: "Snap it", text: "Whiteboards, book pages, receipts. The words inside become findable.", tone: "mint" },
  { icon: "✂️", title: "Clip it", text: "One click keeps the page, the highlight and where it came from.", tone: "blue" },
  { icon: "📨", title: "Forward it", text: "Send any email to your private address and it lands on the board.", tone: "yellow" },
];

export default function Page() {
  return (
    <div className={styles.root}>
      <header className={styles.nav}>
        <a href="#top" className={styles.logo}>
          <span aria-hidden="true">✺</span>
          {BRAND}
        </a>
        <nav aria-label="Page sections">
          <a href="#capture">Capture</a>
          <a href="#sorting">The untangling</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <a href="#start" className={styles.navCta}>Try it free</a>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <h1>
            Empty your head.
            <br />
            <span>We’ll keep the pieces.</span>
          </h1>
          <p>
            {BRAND} is a second brain for messy thinkers. Throw everything in as it comes. It sorts the
            pile when you are ready, not before.
          </p>
          <Board />
          <p className={styles.tip}>Psst: drag the notes around. Then hit “Tidy up”.</p>
        </section>

        <div className={styles.ticker} aria-hidden="true">
          <div>
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i}>{t} ✺</span>
            ))}
          </div>
        </div>

        <section id="capture" className={styles.section}>
          <h2>If it crosses your mind, it can go in.</h2>
          <div className={styles.capture}>
            {CAPTURE.map((c) => (
              <article key={c.title} className={styles[c.tone]}>
                <span aria-hidden="true">{c.icon}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="sorting" className={styles.section}>
          <h2>Chaos in. Sense out.</h2>
          <ol className={styles.sorting}>
            <li>
              <span>1</span>
              <div>
                <h3>Toss it in</h3>
                <p>No titles, no folders, no “where does this go?”. That question is why the thought got lost last time.</p>
              </div>
            </li>
            <li>
              <span>2</span>
              <div>
                <h3>We group the pile</h3>
                <p>Notes about the same trip, project or person drift together. You can drag anything somewhere else.</p>
              </div>
            </li>
            <li>
              <span>3</span>
              <div>
                <h3>Sunday, five minutes</h3>
                <p>A short stack of loose ends: keep it, merge it or bin it. Then close the lid and go outside.</p>
              </div>
            </li>
          </ol>
        </section>

        <section id="pricing" className={styles.section}>
          <h2>Cheap as sticky notes.</h2>
          <div className={styles.plans}>
            <article className={styles.white}>
              <h3>Scraps</h3>
              <p className={styles.price}>$0</p>
              <ul>
                <li>300 pins a month</li>
                <li>Text, photos and links</li>
                <li>Tidy up whenever you like</li>
              </ul>
              <a href="#start">Grab it</a>
            </article>
            <article className={styles.yellow}>
              <em>most people</em>
              <h3>Whole Brain</h3>
              <p className={styles.price}>
                $6<small>/month</small>
              </p>
              <ul>
                <li>Unlimited everything</li>
                <li>Voice transcripts and photo search</li>
                <li>All your devices, in sync</li>
              </ul>
              <a href="#start">Go whole brain</a>
            </article>
          </div>
        </section>

        <section id="start" className={styles.final}>
          <h2>What’s rattling around in there right now?</h2>
          <p>Go put it somewhere safe.</p>
          <a href="#top">Start pinning →</a>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>✺ {BRAND}</span>
        <span>© 2026. Made for people with 47 open tabs.</span>
      </footer>
    </div>
  );
}
