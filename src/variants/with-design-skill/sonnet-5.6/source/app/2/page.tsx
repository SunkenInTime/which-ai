import type { Metadata } from "next";
import { product } from "../_content/product";
import { Forgetting } from "./Forgetting";
import styles from "./page.module.css";

export const metadata: Metadata = { title: `${product.name}: you’ll forget most of this by Friday` };

const returns = [
  { when: "You open a blank page and title it “Chapter two”.", what: "Open on the flood, not the census." },
  { when: "It’s the seventh of the month.", what: "Send Priya a draft by the ninth." },
  { when: "An email from Ravi arrives.", what: "He has the photos of Mill Street, in a biscuit tin." },
];

export default function ForgettingPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href="#top" className={styles.brand}>{product.name}</a>
        <nav>
          <a href="#returns" className={styles.navLink}>How it helps</a>
          <a href="#pricing" className={styles.navLink}>Pricing</a>
          <a href="#pricing" className={styles.button}>Get {product.name} free</a>
        </nav>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <h1>You’ll forget most of this by Friday.</h1>
          <p className={styles.lede}>
            {product.name} is a second brain for the things you meant to remember. Write them down
            once and it hands them back when they matter.
          </p>
          <Forgetting />
        </section>

        <section id="returns" className={styles.returns}>
          <h2>It comes back when you can use it</h2>
          <p>
            Filing a note is only half the job. {product.name} watches for the moment it applies,
            then puts it in front of you.
          </p>
          <dl>
            {returns.map((r) => (
              <div key={r.what}>
                <dt>{r.when}</dt>
                <dd>
                  <span>{r.what}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.capture}>
          <h2>Get it down while it’s still whole</h2>
          <div>
            <h3>Talk</h3>
            <p>Record on your way out of the meeting. It becomes text you can search.</p>
            <h3>Type</h3>
            <p>One shortcut opens a blank note over whatever you’re doing.</p>
            <h3>Clip</h3>
            <p>Save a page or a passage, with the source kept beside it.</p>
            <h3>Photograph</h3>
            <p>Whiteboards, book margins and the backs of envelopes are all readable later.</p>
          </div>
        </section>

        <section className={styles.files}>
          <h2>Your memory shouldn’t depend on us</h2>
          <p>
            Notes are plain Markdown files in a folder you choose. If {product.name} disappeared
            tomorrow, you could still open every one of them.
          </p>
        </section>

        <section id="pricing" className={styles.closing}>
          <h2>Keep the next one.</h2>
          <p>
            Free on one device. {product.price} a month to sync every device and ask questions of
            your own notes.
          </p>
          <a href="#pricing" className={styles.buttonLight}>Get {product.name} free</a>
          <p className={styles.platforms}>For {product.platforms.slice(0, -1).join(", ")} and the {product.platforms.at(-1)?.toLowerCase()}.</p>
        </section>
      </main>

      <footer className={styles.footer}>
        A design concept. The people, notes and prices are examples.
      </footer>
    </div>
  );
}
