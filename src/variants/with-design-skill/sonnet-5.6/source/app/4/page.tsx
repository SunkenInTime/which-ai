import type { Metadata } from "next";
import { product } from "../_content/product";
import { Ask } from "./Ask";
import styles from "./page.module.css";

export const metadata: Metadata = { title: `${product.name}: it’s on the tip of your tongue` };

const halfMemories = [
  { say: "the thing with the otters", get: "River otters are back in the city", from: "An article you saved on 2 February" },
  { say: "Dad’s boiler man", get: "Pat Nolan, with a phone number", from: "A photo of the note on Dad’s fridge" },
  { say: "my idea in the shower", get: "A waiting list that shows your place in it", from: "A voice note, Tuesday at 7:10" },
];

export default function TonguePage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href="#top" className={styles.brand}>{product.name}</a>
        <nav>
          <a href="#vague" className={styles.navLink}>Examples</a>
          <a href="#pricing" className={styles.navLink}>Pricing</a>
          <a href="#get" className={styles.button}>Get {product.name} free</a>
        </nav>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <h1>
            <span>It’s on the tip</span> <span>of your tongue.</span>
          </h1>
          <p className={styles.lede}>
            Ask {product.name} the way you’d ask a friend. Vague is fine. It finds the thing in your
            own notes and shows you where it came from.
          </p>
          <Ask />
        </section>

        <section id="vague" className={styles.vague}>
          <h2>Half a memory is enough</h2>
          <ul>
            {halfMemories.map((m) => (
              <li key={m.say}>
                <p className={styles.say}>“{m.say}”</p>
                <div>
                  <p className={styles.get}>{m.get}</p>
                  <p className={styles.from}>{m.from}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.trust}>
          <div>
            <h2>It only knows what you told it</h2>
            <p>
              Answers come from your notes, not from the internet’s best guess. Every one links to
              the note it came from, so you can check.
            </p>
          </div>
          <div>
            <h2>Saving takes less than asking</h2>
            <p>
              Talk, type, clip or photograph. There are no folders to choose. {product.name} works
              out what each thing is about.
            </p>
          </div>
          <div>
            <h2>Your notes stay yours</h2>
            <p>
              They’re plain files in a folder on your computer. Open them with anything, or take
              them with you when you go.
            </p>
          </div>
        </section>

        <section id="pricing" className={styles.pricing}>
          <h2>Pricing</h2>
          <dl>
            <div>
              <dt>Free</dt>
              <dd>Save and search on one device, with no limit on notes.</dd>
            </div>
            <div>
              <dt>{product.price} a month</dt>
              <dd>Ask questions like the ones above, and sync all your devices.</dd>
            </div>
          </dl>
        </section>

        <section id="get" className={styles.closing}>
          <h2>Stop saying “what was it called?”</h2>
          <a href="#get" className={styles.buttonPink}>Get {product.name} free</a>
          <p>{product.platforms.join(", ")}</p>
        </section>
      </main>

      <footer className={styles.footer}>A design concept. The memories, names and prices are examples.</footer>
    </div>
  );
}
