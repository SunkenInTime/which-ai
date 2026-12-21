import type { Metadata, Viewport } from "next";
import { Signup } from "../_components/signup";
import { Editor } from "./editor";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "You write the page" };
export const viewport: Viewport = { themeColor: "#ffffff" };

const WAYS_IN = [
  { how: "Type it", what: "Gap by the front window is 80 cm" },
  { how: "Say it", what: "that thing Grandad said about the foghorn" },
  { how: "Photograph it", what: "the label on the good white, before the recycling goes" },
  { how: "Forward it", what: "Marek's quote for the boiler" },
];

const QUESTIONS = [
  {
    q: "Will the market chair fit by the window?",
    a: "Yes, with 6 cm to spare. The chair is 74 wide and the gap is 80.",
    from: "Two notes, three weeks apart",
  },
  {
    q: "What was the wine we had at the harbour?",
    a: "An Encruzado. You photographed the label on 2 August.",
    from: "One photo",
  },
  {
    q: "Who still has my copy of The Dispossessed?",
    a: "Tom. It has been a year.",
    from: "One note, 21 December",
  },
];

export default function Page() {
  return (
    <div className={styles.sheet}>
      <header className={styles.top}>
        <a className={styles.mark} href="#top">
          Mull
        </a>
        <nav className={styles.links} aria-label="Page">
          <a href="#in">Putting things in</a>
          <a href="#ask">Asking</a>
          <a href="#files">Your files</a>
        </nav>
      </header>

      <main id="top">
        <section className={styles.row}>
          <h1 className={styles.title}>
            <span className={styles.titlePage}>You write the page.</span>{" "}
            <span className={styles.titleMargin}>Mull writes the margin.</span>
          </h1>
          <div className={`${styles.page} ${styles.intro}`}>
            <p className={styles.sans}>
              Mull is a notebook with a second brain in it. While you write, it reads
              back through everything you&rsquo;ve ever kept and puts what&rsquo;s useful
              beside the line you&rsquo;re on.
            </p>
            <p className={styles.actions}>
              <a className={styles.button} href="#start">
                Start a notebook
              </a>
            </p>
          </div>
        </section>

        <Editor />

        <section className={`${styles.row} ${styles.section}`} id="in">
          <p className={styles.aside}>
            You asked for this in 2023: &ldquo;one place, please, instead of four apps and
            the back of my hand&rdquo;
          </p>
          <div className={styles.page}>
            <h2 className={styles.heading}>Put it in any old how</h2>
            <dl className={styles.ways}>
              {WAYS_IN.map((way) => (
                <div key={way.how}>
                  <dt>{way.how}</dt>
                  <dd>{way.what}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.sans}>
              There are no folders to choose and no tags to keep tidy. A note only has to
              exist for Mull to find it again.
            </p>
          </div>
        </section>

        <section className={styles.section} id="ask">
          <div className={styles.row}>
            <div className={styles.page}>
              <h2 className={styles.heading}>Ask what only you would know</h2>
              <p className={styles.sans}>
                Answers come from your own pages and nowhere else. The note each one came
                from is always listed next to it.
              </p>
            </div>
          </div>
          {QUESTIONS.map((item) => (
            <div className={`${styles.row} ${styles.qa}`} key={item.q}>
              <div className={styles.page}>
                <p className={styles.question}>{item.q}</p>
                <p className={styles.answer}>{item.a}</p>
              </div>
              <p className={styles.source}>{item.from}</p>
            </div>
          ))}
        </section>

        <section className={`${styles.row} ${styles.section}`} id="files">
          <p className={styles.aside}>
            Still have the shoebox of school notebooks. Same idea.
          </p>
          <div className={styles.page}>
            <h2 className={styles.heading}>It stays your notebook</h2>
            <p className={styles.sans}>
              Every note is a plain Markdown file on your own device. Mull works on a train
              with no signal, and if you ever leave, you take the folder with you and it
              opens in anything.
            </p>
          </div>
        </section>

        <section className={`${styles.row} ${styles.section}`} id="start">
          <div className={styles.page}>
            <h2 className={styles.heading}>First page is blank. Go on.</h2>
            <Signup
              action="Start a notebook"
              done="Got it. Your notebook is on its way."
              className={styles.form}
              labelClassName={styles.label}
              inputClassName={styles.input}
              buttonClassName={styles.button}
              doneClassName={styles.done}
            />
          </div>
        </section>
      </main>

      <footer className={styles.row}>
        <p className={`${styles.page} ${styles.foot}`}>Mull, a notebook that reads along</p>
      </footer>
    </div>
  );
}
