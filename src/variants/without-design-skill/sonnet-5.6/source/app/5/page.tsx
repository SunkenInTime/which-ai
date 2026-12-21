import type { Metadata } from "next";
import { BRAND } from "../_shared/versions";
import AskPast from "./AskPast";
import DailyStack from "./DailyStack";
import ForgettingCurve from "./ForgettingCurve";
import styles from "./recall.module.css";

export const metadata: Metadata = { title: "Recall" };

const PRINCIPLES = [
  { n: "01", title: "Writing is not remembering", text: "Saving a note feels like keeping it. It isn’t, until you meet it again." },
  { n: "02", title: "Timing beats volume", text: "A handful of old notes on the right day is worth more than an archive you never open." },
  { n: "03", title: "Forgetting on purpose", text: "Some things have done their job. Letting them go keeps the rest findable." },
];

function SectionHead({ index, title }: { index: string; title: string }) {
  return (
    <header className={styles.sectionHead}>
      <span>{index}</span>
      <h2>{title}</h2>
    </header>
  );
}

export default function Page() {
  return (
    <div className={styles.root}>
      <header className={styles.nav}>
        <a href="#top" className={styles.logo}>{BRAND}</a>
        <span>A second brain</span>
        <nav aria-label="Page sections">
          <a href="#curve">Curve</a>
          <a href="#ask">Ask</a>
          <a href="#daily">Daily five</a>
          <a href="#price">Price</a>
        </nav>
        <a href="#price" className={styles.navCta}>Get {BRAND} →</a>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <h1>
            You will
            <br />
            forget this<span>.</span>
          </h1>
          <div className={styles.heroFoot}>
            <p>
              {BRAND} is a second brain that brings your notes back before they are gone, so what you
              learned once stays yours.
            </p>
            <a href="#price" className={styles.button}>Start remembering</a>
            <a href="#curve" className={styles.textLink}>See how fast it fades ↓</a>
          </div>
        </section>

        <section id="curve" className={styles.blue}>
          <SectionHead index="(1)" title="Drag time forward." />
          <ForgettingCurve />
        </section>

        <section id="ask" className={styles.section}>
          <SectionHead index="(2)" title="Ask your past self." />
          <AskPast />
        </section>

        <section id="daily" className={styles.section}>
          <SectionHead index="(3)" title="Five notes. Two minutes. Every morning." />
          <div className={styles.dailyGrid}>
            <p>
              No streaks to protect and no inbox to clear. {BRAND} picks what is about to slip and you
              decide what happens to it.
            </p>
            <DailyStack />
          </div>
        </section>

        <section className={styles.section}>
          <SectionHead index="(4)" title="What we believe." />
          <ol className={styles.principles}>
            {PRINCIPLES.map((p) => (
              <li key={p.n}>
                <span>{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="price" className={styles.section}>
          <SectionHead index="(5)" title="One price." />
          <div className={styles.pricing}>
            <p className={styles.bigPrice}>
              $7<small>per month</small>
            </p>
            <div>
              <ul>
                <li>Unlimited notes and resurfacing</li>
                <li>Ask questions, get answers with sources</li>
                <li>Every device, synced and encrypted</li>
                <li>Free for your first 200 notes</li>
              </ul>
              <a href="#top" className={styles.button}>Start remembering</a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p aria-hidden="true">{BRAND}</p>
        <div>
          <span>© 2026 {BRAND}</span>
          <span>Remember what you meant to.</span>
        </div>
      </footer>
    </div>
  );
}
