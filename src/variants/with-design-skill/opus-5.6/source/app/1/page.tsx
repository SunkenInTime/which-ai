import type { Metadata } from "next";
import { Signup } from "../_shared/signup";
import { Bundles } from "./bundles";
import { Pile } from "./pile";
import { Clipping, Napkin, Receipt, Tape } from "./scraps";
import styles from "./pile.module.css";

export const metadata: Metadata = { title: "Pile" };

const readings = [
  {
    scrap: <Napkin />,
    title: "Your handwriting, read",
    text: "“The red Ana opened. Frappato? Light, like cherries.”",
  },
  {
    scrap: <Receipt />,
    title: "The receipt, itemised",
    text: "Bar Lupo, 14 June. Two glasses of Frappato 2021, one plate of olives, €24.",
  },
  {
    scrap: <Tape />,
    title: "The voice memo, written out",
    text: "“…so not the green. The green makes it look like a dentist’s. Go with the blue one.”",
  },
  {
    scrap: <Clipping />,
    title: "The link, saved whole",
    text: "The full article, kept with your notes, so it’s still there when the website isn’t.",
  },
];

export default function Page() {
  return (
    <div
      className={styles.page}
    >
      <header className={styles.header}>
        <a href="#top" className={styles.logo}>
          Mull
        </a>
        <a href="#start" className={styles.headerCta}>
          Start your first note
        </a>
      </header>

      <main id="top">
        <Pile />

        <section className={styles.readings}>
          <h2 className={styles.h2}>Put it down however it comes.</h2>
          <p className={styles.lede}>
            Type it, photograph it, say it out loud, paste the link. Mull reads
            every scrap, so you can find it later by what it says.
          </p>
          <ul className={styles.readingList}>
            {readings.map((reading) => (
              <li key={reading.title}>
                <div className={styles.readingScrap}>{reading.scrap}</div>
                <h3>{reading.title}</h3>
                <p>{reading.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.bundled}>
          <div className={styles.bundledText}>
            <h2 className={styles.h2}>Related scraps find each other.</h2>
            <p className={styles.lede}>
              You don’t make folders or keep up a system of tags. Mull notices
              when things are about the same person, place or half-formed plan,
              and clips them together. Open a bundle to see what it found.
            </p>
          </div>
          <Bundles />
        </section>

        <section className={styles.start} id="start">
          <div className={styles.sheet}>
            <h2 className={styles.sheetTitle}>Begin with one scrap.</h2>
            <p>
              Whatever is on the back of your hand right now will do nicely.
            </p>
            <Signup
              className={styles.form}
              fieldClassName={styles.field}
              buttonClassName={styles.submit}
              messageClassName={styles.message}
            />
          </div>
          <div className={styles.terms}>
            <div className={styles.tag}>
              <p className={styles.tagPrice}>Free</p>
              <p>for your first 500 notes. After that it’s $6 a month.</p>
            </div>
            <ul className={styles.promises}>
              <li>
                <strong>It stays yours.</strong> Your notes are never used to
                train anything, and never sold.
              </li>
              <li>
                <strong>It works without a signal.</strong> Write and search
                anywhere. Everything catches up when you’re back.
              </li>
              <li>
                <strong>You can leave with all of it.</strong> Export the whole
                pile as plain text files, any time.
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        Mull runs on iPhone, Android, Mac, Windows and the web.
      </footer>
    </div>
  );
}
