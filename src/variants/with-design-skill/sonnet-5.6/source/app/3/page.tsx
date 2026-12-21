import type { Metadata } from "next";
import { product } from "../_content/product";
import { Desk } from "./Desk";
import styles from "./page.module.css";

export const metadata: Metadata = { title: `${product.name}: get it off your desk` };

const ways = [
  ["On your phone", "Press share in any app and pick Hindmind."],
  ["At your computer", "One shortcut opens a blank note on top of your work."],
  ["Hands full", "Hold the button and talk. You get the text and the recording."],
  ["Paper", "Point the camera at it. Handwriting is searchable too."],
  ["Email", "Forward anything to your private Hindmind address."],
];

export default function DeskPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href="#top" className={styles.brand}>{product.name}</a>
        <nav>
          <a href="#ways">Ways in</a>
          <a href="#pricing">Pricing</a>
        </nav>
      </header>

      <main id="top">
        <Desk />

        <section id="ways" className={styles.ways}>
          <h2>Five ways to throw something in</h2>
          <dl>
            {ways.map(([when, how]) => (
              <div key={when}>
                <dt>{when}</dt>
                <dd>{how.replaceAll("Hindmind", product.name)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.reading}>
          <div>
            <h2>It reads the crumpled stuff</h2>
            <p>
              Search for “grout” and you’ll get the receipt, even though you never typed the word.
              {" "}{product.name} reads print, handwriting and speech, then puts each piece with the
              project it belongs to. Move anything it gets wrong and it learns your piles.
            </p>
          </div>
          <div>
            <h2>Still your files</h2>
            <p>
              Notes are plain Markdown. Photos and recordings are ordinary photos and recordings.
              They all sit in a folder on your computer that you can open without us.
            </p>
          </div>
        </section>

        <section id="pricing" className={styles.pricing}>
          <h2>Pricing</h2>
          <div className={styles.notes}>
            <div>
              <h3>Free</h3>
              <p>One device, as many scraps as you like.</p>
            </div>
            <div>
              <h3>{product.price} a month</h3>
              <p>All your devices in sync, and answers to questions about your own notes.</p>
            </div>
          </div>
        </section>

        <section id="get" className={styles.closing}>
          <h2>Go on, clear the desk.</h2>
          <a href="#get" className={styles.primary}>Get {product.name} free</a>
          <p>{product.platforms.join(", ")}</p>
        </section>
      </main>

      <footer className={styles.footer}>A design concept. The scraps, names and prices are examples.</footer>
    </div>
  );
}
