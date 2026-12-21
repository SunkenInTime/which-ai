import type { Metadata, Viewport } from "next";
import { Signup } from "../_components/signup";
import { Clock, Night } from "./night";
import { Stage } from "./stage";
import { Street } from "./street";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Sleep on it" };
export const viewport: Viewport = { themeColor: "#10233a" };

const DAY = [
  { time: "08:15", what: "Say it into your phone at the bus stop." },
  { time: "13:40", what: "Photograph the whiteboard before someone wipes it." },
  { time: "17:05", what: "Forward the email with Marek’s quote for the boiler." },
  { time: "22:10", what: "Type the last thing on your mind, then put the light out." },
];

export default function Page() {
  return (
    <Night className={styles.world}>
      <main>
        {/* The clock is sticky inside this block, so it leaves once it is morning. */}
        <div className={styles.overnight}>
          <Clock />
          <section className={styles.hero}>
            <div className={styles.dusk} />
            <div className={styles.nightfall} />
            <div className={styles.heroText}>
              <h1>Sleep on it.</h1>
              <p>
                Mull is a second brain that works the night shift. Put the day into it before
                bed. By morning it has read every note, matched each one with what you already
                knew, and left you the three things worth waking up to.
              </p>
              <a className={styles.button} href="#tonight">
                Start tonight
              </a>
            </div>
            <Street className={styles.street} />
          </section>

          <Stage />
          <div className={styles.firstLight} />
        </div>

        <div className={styles.daytime}>
          <section className={styles.morning}>
            <div className={styles.lead}>
              <h2>
                <span>Good morning.</span> <span>The chair fits.</span>
              </h2>
              <div className={styles.measure} role="img" aria-label="The chair is 74 centimetres wide and the gap is 80">
                <p style={{ width: "100%" }}>
                  <span>Gap by the front window</span> <b>80 cm</b>
                </p>
                <p style={{ width: "92.5%" }}>
                  <span>Chair from the market</span> <b>74 cm</b>
                </p>
              </div>
              <p className={styles.body}>
                You wrote those down three weeks apart and never put them side by side. Mull did
                it at ten past two, while you were asleep.
              </p>
            </div>
            <div className={styles.others}>
              <article>
                <h3>Your knee only minds the ridge.</h3>
                <p>
                  It was sore after four runs since March, every one of them on the hill route.
                  The flat ones were fine.
                </p>
              </article>
              <article>
                <h3>Grandad belongs in the story.</h3>
                <p>
                  You&rsquo;re writing about a keeper who&rsquo;s afraid of the dark. In 2021 you
                  wrote down everything he told you about night shifts at the radio station.
                </p>
              </article>
            </div>
          </section>

          <section className={styles.day}>
            <h2>All it needs is your day</h2>
            <ol className={styles.times}>
              {DAY.map((entry) => (
                <li key={entry.time}>
                  <time>{entry.time}</time>
                  <p>{entry.what}</p>
                </li>
              ))}
            </ol>
            <div className={styles.facts}>
              <p>
                <strong>Ask it things while you&rsquo;re up.</strong> &ldquo;What was that wine?&rdquo;
                gets you the name, and the photo you took of the label.
              </p>
              <p>
                <strong>It never moves your notes.</strong> They stay plain Markdown files on
                your own device, they open with no signal, and they leave with you if you go.
              </p>
            </div>
          </section>

          <section className={styles.tonight} id="tonight">
            <h2>Tonight, write down one thing.</h2>
            <Signup
              action="Start tonight"
              done="Lovely. Sleep well, and look in the morning."
              className={styles.form}
              labelClassName={styles.label}
              inputClassName={styles.input}
              buttonClassName={styles.button}
              doneClassName={styles.done}
            />
            <Street className={styles.street} />
          </section>
        </div>
      </main>
    </Night>
  );
}
