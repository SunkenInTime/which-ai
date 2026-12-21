import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Signup } from "../_components/signup";
import { Chart } from "./chart";
import { LetGo, Recall } from "./recall";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "You’ll forget most of this" };
export const viewport: Viewport = { themeColor: "#ffee32" };

// The longer it has been, the wider the number is set.
const LIFE = [
  { after: "0 days", width: 50, what: "You type four words on the stairs with your coat on." },
  { after: "1 day", width: 66, what: "It has left your head. That’s normal, see above." },
  {
    after: "31 days",
    width: 96,
    what: "Still gone. Mull hasn’t mentioned it, because nothing has come up.",
  },
  {
    after: "239 days",
    width: 150,
    what: "You write “Friday, Priya, cake?” and the walnuts turn up beside the word cake.",
  },
  { after: "244 days", width: 154, what: "She asks how on earth you remembered." },
];

export default function Page() {
  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <a href="#" className={styles.mark}>
          Mull
        </a>
      </header>

      <main>
        <Chart />

        <section className={styles.life}>
          <h2>Priya can&rsquo;t have walnuts</h2>
          <p className={styles.sub}>The life of one small note, written on 14 March.</p>
          <ol>
            {LIFE.map((stage) => (
              <li key={stage.after}>
                <b style={{ "--w": stage.width } as CSSProperties}>{stage.after}</b>
                <p>{stage.what}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.recall}>
          <div className={styles.recallIntro}>
            <h2>Now you try</h2>
            <p>
              You read the first answer about a minute ago. For the rest you&rsquo;d ask Mull,
              in your own words, and it would answer with the note it came from. Press a blank
              to see.
            </p>
          </div>
          <Recall />
        </section>

        <section className={styles.forget}>
          <div>
            <h2>Forgetting is allowed</h2>
            <p>
              A second brain shouldn&rsquo;t hold grudges. Let a note go and it stops coming
              back.
            </p>
          </div>
          <LetGo />
        </section>

        <section className={styles.terms}>
          <p>
            <strong>Anything goes in.</strong> Typing, talking, photos, forwarded email. There
            are no folders to pick from.
          </p>
          <p>
            <strong>It works with no signal.</strong> Everything Mull knows about you is on
            your own device.
          </p>
          <p>
            <strong>You can always leave.</strong> Notes are plain Markdown files. Take the
            folder and go.
          </p>
        </section>

        <section className={styles.start} id="start">
          <h2>Quick, before you forget.</h2>
          <Signup
            action="Get Mull"
            done="Noted. You can forget about it now."
            className={styles.form}
            labelClassName={styles.label}
            inputClassName={styles.input}
            buttonClassName={styles.button}
            doneClassName={styles.done}
          />
          <p className={styles.source}>
            The curve at the top is Hermann Ebbinghaus&rsquo;s, published in 1885 as{" "}
            <cite>Über das Gedächtnis</cite>. He tested one person, himself, on lists of
            nonsense syllables. Your notes make more sense than that, so you may do slightly
            better. Time runs on a log scale.
          </p>
        </section>
      </main>
    </div>
  );
}
