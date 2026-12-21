import type { Metadata } from "next";
import { BRAND } from "../_shared/versions";
import DraftComposer from "./DraftComposer";
import LivingPage from "./LivingPage";
import styles from "./marginalia.module.css";

export const metadata: Metadata = { title: "Marginalia" };

const METHOD = [
  {
    numeral: "I.",
    title: "Collect without ceremony",
    text: "A line from a book, a remark over lunch, half an argument at midnight. Set it down in the words it came in. Filing can wait, and usually forever.",
    margin: "no folders!",
  },
  {
    numeral: "II.",
    title: "Connect as you go",
    text: "Put two brackets around a phrase and it becomes a door to another page. Every page remembers which doors open onto it.",
    margin: "[[ like this ]]",
  },
  {
    numeral: "III.",
    title: "Compose from what is there",
    text: "When it is time to write, you do not begin with a blank page. You begin with everything you have already thought, laid side by side.",
    margin: "← the whole point",
  },
];

export default function Page() {
  return (
    <div className={styles.root}>
      <header className={styles.masthead}>
        <div className={styles.topline}>
          <span>A second brain for people who write</span>
          <a href="#subscribe">Begin a notebook</a>
        </div>
        <a href="#top" className={styles.wordmark}>{BRAND}</a>
        <nav aria-label="Page sections">
          <a href="#page">The living page</a>
          <a href="#method">The method</a>
          <a href="#drafts">From notes to drafts</a>
          <a href="#subscribe">Editions</a>
        </nav>
      </header>

      <main id="top" className={styles.wrap}>
        <section className={styles.hero}>
          <h1>
            Write it down once.
            <br />
            <em>Think with it for years.</em>
          </h1>
          <div className={styles.standfirst}>
            <p>
              Most notes are written, filed and never read again. {BRAND} is a quiet notebook that
              keeps your old thoughts within arm’s reach of your new ones, in the margin, exactly when
              they have something to add.
            </p>
            <a href="#subscribe" className={styles.button}>Start writing, free</a>
          </div>
        </section>

        <section id="page" className={styles.section}>
          <h2 className={styles.kicker}>The living page</h2>
          <LivingPage />
        </section>

        <section className={`${styles.section} ${styles.essay}`}>
          <h2>A memory is not a filing cabinet</h2>
          <div className={styles.columns}>
            <p>
              A cabinet gives back exactly what you put in, and only if you remember which drawer. Your
              mind does something stranger. A smell returns a whole summer; an argument about budgets
              reminds you of a line in a novel.
            </p>
            <p>
              A second brain worth the name should work the same way. Not by guessing what you meant,
              but by keeping the threads you tied yourself, and showing you where else they lead.
            </p>
          </div>
          <p className={styles.pull}>“You do not find ideas by searching. You find them by wandering past.”</p>
        </section>

        <section id="method" className={styles.section}>
          <h2 className={styles.kicker}>The method</h2>
          <ol className={styles.method}>
            {METHOD.map((m) => (
              <li key={m.numeral}>
                <span className={styles.numeral}>{m.numeral}</span>
                <div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
                <span className={styles.scrawl}>{m.margin}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="drafts" className={styles.section}>
          <h2 className={styles.kicker}>From notes to drafts</h2>
          <p className={styles.sectionLede}>Tick the thoughts that belong together. Watch a first draft gather.</p>
          <DraftComposer />
        </section>

        <section id="subscribe" className={styles.section}>
          <h2 className={styles.kicker}>Two editions</h2>
          <div className={styles.editions}>
            <article>
              <h3>The Reader</h3>
              <p className={styles.price}>Free</p>
              <p>One notebook, unlimited pages, links and margins. Your words stay plain text.</p>
              <a href="#top" className={styles.buttonOutline}>Open a notebook</a>
            </article>
            <article>
              <h3>The Author</h3>
              <p className={styles.price}>$7 <small>a month</small></p>
              <p>Every device in step, the draft composer, and a full history of each page.</p>
              <a href="#top" className={styles.button}>Become an author</a>
            </article>
          </div>
        </section>
      </main>

      <footer className={styles.colophon}>
        <p className={styles.wordmarkSmall}>{BRAND}</p>
        <p>Set in Newsreader, annotated in Caveat. © 2026</p>
      </footer>
    </div>
  );
}
