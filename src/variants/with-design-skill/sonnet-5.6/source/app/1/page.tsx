import type { Metadata } from "next";
import { product } from "../_content/product";
import { TransitMap } from "./TransitMap";
import styles from "./page.module.css";

export const metadata: Metadata = { title: `${product.name}: you can get there from here` };

function Mark() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
      <path d="M2 21h9l12-12h5" fill="none" stroke="#0062c4" strokeWidth="5" />
      <path d="M11 2v26" fill="none" stroke="#dc241f" strokeWidth="5" />
      <circle cx="11" cy="21" r="5" fill="#fff" stroke="#0a1a4f" strokeWidth="3" />
    </svg>
  );
}

export default function TransitPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href="#top" className={styles.brand}>
          <Mark />
          {product.name}
        </a>
        <nav className={styles.nav}>
          <a href="#how">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#get" className={styles.button}>Get {product.name} free</a>
        </nav>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <h1>You can get there from here.</h1>
          <p>
            {product.name} is a second brain that links what you write, read and hear, so one
            half-finished thought can lead you to the next.
          </p>
          <TransitMap />
        </section>

        <section id="how" className={styles.how}>
          <h2>How the map gets drawn</h2>
          <ol>
            <li>
              <h3>You write it down</h3>
              <p>Type it, say it, clip a web page or photograph a whiteboard. It takes a few seconds.</p>
            </li>
            <li>
              <h3>{product.name} suggests a link</h3>
              <p>It reads the new note and proposes what it connects to. You keep the links that are true.</p>
            </li>
            <li>
              <h3>You follow it somewhere</h3>
              <p>Open any note and see what sits one, two or three stops away.</p>
            </li>
          </ol>
        </section>

        <section className={styles.files}>
          <div>
            <h2>The map is yours to keep</h2>
            <p>
              Every note is a plain Markdown file in a folder on your computer. Read them in any
              editor, back them up your own way and leave whenever you like. The links come with you.
            </p>
          </div>
          <ul aria-label="Example notes folder">
            <li>attention-residue.md</li>
            <li>naps-and-memory.md</li>
            <li>no-meeting-tuesdays.md</li>
            <li>walking-meetings.md</li>
          </ul>
        </section>

        <section id="pricing" className={styles.pricing}>
          <h2>Pricing</h2>
          <div className={styles.tickets}>
            <div className={styles.ticket}>
              <h3>One device</h3>
              <p className={styles.fare}>Free</p>
              <p>Unlimited notes and links, stored on your computer or phone.</p>
            </div>
            <div className={`${styles.ticket} ${styles.ticketAll}`}>
              <h3>All your devices</h3>
              <p className={styles.fare}>
                {product.price}<span> a month</span>
              </p>
              <p>Private sync, plus questions answered from your own notes.</p>
            </div>
          </div>
        </section>

        <section id="get" className={styles.closing}>
          <h2>Start your first line.</h2>
          <p>Write two notes today. The third one is where it gets interesting.</p>
          <a href="#get" className={styles.buttonLight}>Get {product.name} free</a>
          <ul>
            {product.platforms.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>{product.name}</span>
        <span>A design concept. Names, notes and prices are examples.</span>
      </footer>
    </div>
  );
}
