import type { Metadata, Viewport } from "next";
import { Fragment } from "react";
import { Signup } from "../_components/signup";
import { IndexTable } from "./index-table";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "The back of your mind, alphabetised" };
export const viewport: Viewport = { themeColor: "#f8bccb" };

const CHAIN = ["Priya", "dinner", "wine", "Lisbon", "hills", "left knee"];

export default function Page() {
  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <a href="#" className={styles.mark}>
          Mull
        </a>
        <a href="#start">Start at A</a>
      </header>

      <main>
        <h1 className={styles.title}>The back of your mind, alphabetised.</h1>

        <IndexTable>
          <div className={styles.intro}>
            <p>
              Mull is a second brain that writes its own index. You jot things down in any
              order. It reads them, files each one under every word that matters, and joins up
              the ones that belong together.
            </p>
            <p className={styles.key}>
              This is one person&rsquo;s. Numbers are notes. Pick an entry to read it and
              see what it&rsquo;s joined to.
            </p>
          </div>
        </IndexTable>

        <section className={styles.chain}>
          <p className={styles.run}>
            walnuts,{" "}
            {CHAIN.map((word, i) => (
              <Fragment key={word}>
                <span>
                  <i>see</i> {word}
                  {i < CHAIN.length - 1 ? "," : "."}
                </span>{" "}
              </Fragment>
            ))}
          </p>
          <p className={styles.after}>
            That&rsquo;s how remembering goes: one thing hands you the next. Search boxes only
            find what you already know to ask for. Mull keeps the trail as well as the notes,
            so you can start from walnuts and end up at the physio.
          </p>
        </section>

        {/* Gallery adaptation: explicit {" "} after each <b>; the gallery's Next 16.2 compiler drops the plain space. */}
        <section className={styles.how}>
          <h2>You never write the index</h2>
          <div>
            <p>
              <b>Put notes in, 1.</b>{" "}
              Type, talk, take a photograph, forward an email. Don&rsquo;t
              title it. Don&rsquo;t tag it.
            </p>
            <p>
              <b>Get entries out, 2.</b>{" "}
              Mull reads each note and files it under everything
              it&rsquo;s about. Edit the note and its entries follow.
            </p>
            <p>
              <b>Keep the lot, 3.</b>{" "}
              Notes are plain Markdown files on your own device. They
              open offline, and they&rsquo;d open without Mull.
            </p>
          </div>
        </section>

        <section className={styles.start} id="start">
          <h2>Start at A.</h2>
          <Signup
            action="Begin my index"
            done="Filed under: people we’ll write to soon."
            className={styles.form}
            labelClassName={styles.label}
            inputClassName={styles.input}
            buttonClassName={styles.button}
            doneClassName={styles.done}
          />
        </section>
      </main>
    </div>
  );
}
