import type { Metadata } from "next";
import { product } from "../_content/product";
import { TheIndex } from "./TheIndex";
import styles from "./page.module.css";

export const metadata: Metadata = { title: `${product.name}: never file a note again` };

export default function IndexPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href="#top" className={styles.brand}>{product.name}</a>
        <nav>
          <a href="#places" className={styles.navLink}>Why no folders</a>
          <a href="#pricing" className={styles.navLink}>Pricing</a>
          <a href="#get" className={styles.button}>Get {product.name} free</a>
        </nav>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <h1>Never file a note again.</h1>
          <p className={styles.lede}>
            {product.name} is a second brain that writes its own index. You jot things down. It
            works out what they’re about and where else to look.
          </p>
          <TheIndex />
        </section>

        <section id="places" className={styles.places}>
          <h2>A folder makes you choose. An index doesn’t.</h2>
          <p className={styles.quoted}>“Walked with Dad. He wants lemon cake, not chocolate.”</p>
          <div className={styles.compare}>
            <div>
              <h3>In folders, it lives in one place</h3>
              <ul className={styles.folders}>
                <li>Family <span>your note</span></li>
                <li>Health <span>nothing</span></li>
                <li>Party planning <span>nothing</span></li>
              </ul>
              <p>Six weeks later you look for the cake, open Party planning and find it empty.</p>
            </div>
            <div>
              <h3>In an index, it lives everywhere it’s about</h3>
              <ul className={styles.everywhere}>
                <li>cake <span>your note</span></li>
                <li>Dad <span>your note</span></li>
                <li>walking <span>your note</span></li>
              </ul>
              <p>Look under whichever word comes to mind first. It’s there.</p>
            </div>
          </div>
        </section>

        <section className={styles.more}>
          <div>
            <h2>Entries you’d never think to make</h2>
            <p>
              “See also” links appear as your notes start to overlap. The reservoir walk ends up
              beside the piece you read about attention, and you find out they’re the same idea.
            </p>
          </div>
          <div>
            <h2>Plain files underneath</h2>
            <p>
              Each note is a Markdown file on your computer, and the index is one too. Read them
              without us, or move them somewhere else.
            </p>
          </div>
        </section>

        <section id="pricing" className={styles.pricing}>
          <h2>Pricing</h2>
          <ul>
            <li>
              <span>One device, the whole index, unlimited notes</span>
              <strong>Free</strong>
            </li>
            <li>
              <span>Every device in sync, plus questions answered from your notes</span>
              <strong>{product.price} a month</strong>
            </li>
          </ul>
        </section>

        <section id="get" className={styles.closing}>
          <h2>Start your index.</h2>
          <p>The first entry takes about ten seconds.</p>
          <a href="#get" className={styles.button}>Get {product.name} free</a>
          <p className={styles.platforms}>{product.platforms.join(", ")}</p>
        </section>
      </main>

      <footer className={styles.footer}>A design concept. The notes, names and prices are examples.</footer>
    </div>
  );
}
