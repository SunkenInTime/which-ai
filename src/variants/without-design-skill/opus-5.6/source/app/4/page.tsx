import type { Metadata, Viewport } from "next";
import { Signup } from "../_components/signup";
import { Ask } from "./ask";
import { Pile } from "./pile";
import { ScrapView } from "./scraps";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Empty your head here" };
export const viewport: Viewport = { themeColor: "#0c7650" };

export default function Page() {
  return (
    <div className={styles.page}>
      <main>
        <section className={styles.hero}>
          <header className={styles.top}>
            <a href="#">Mull</a>
            <a href="#start">Get Mull</a>
          </header>
          <h1>Empty your head here.</h1>
          <div className={styles.under}>
            <p>
              Mull is a second brain that doesn&rsquo;t mind the mess. Throw in notes, photos,
              receipts and half-thoughts. It knows what each one is, so you can sort the lot
              any way you like, whenever you like.
            </p>
            <a className={styles.button} href="#start">
              Clear some space
            </a>
          </div>
          <Pile />
        </section>

        <section className={styles.asking}>
          <h2>Or leave it in a heap and ask.</h2>
          <Ask />
        </section>

        <section className={styles.ways}>
          <h2>
            <span className={styles.type}>Type it,</span>{" "}
            <span className={styles.say}>say it,</span>{" "}
            <span className={styles.snap}>snap it,</span>{" "}
            <span className={styles.forward}>forward it.</span>
          </h2>
          <div className={styles.waysText}>
            <p>
              It takes about as long as dropping keys in a bowl. No title, no folder, no tag,
              and nothing to tidy on Sunday night.
            </p>
            <p>
              Your things stay your things. Mull keeps them as plain files on your own device,
              opens them with no signal, and hands back the whole drawer if you leave.
            </p>
          </div>
        </section>

        <section className={styles.start} id="start">
          <div>
            <h2>Go on, turn out your pockets.</h2>
            <Signup
              action="Get Mull"
              done="In it goes. We’ll be in touch."
              className={styles.form}
              labelClassName={styles.label}
              inputClassName={styles.input}
              buttonClassName={styles.button}
              doneClassName={styles.done}
            />
          </div>
          <div className={styles.pocket} aria-hidden="true">
            <ScrapView id="ticket" />
            <ScrapView id="receipt" />
            <ScrapView id="paint" />
          </div>
        </section>
      </main>
    </div>
  );
}
