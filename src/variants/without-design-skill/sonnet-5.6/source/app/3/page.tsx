import type { Metadata } from "next";
import { BRAND } from "../_shared/versions";
import Keymap from "./Keymap";
import Vault from "./Vault";
import styles from "./console.module.css";

export const metadata: Metadata = { title: "Console" };

const DIFF = [
  { minus: "notes live on a company’s server", plus: "notes live in a folder you picked" },
  { minus: "a proprietary block format", plus: "markdown you can read with cat" },
  { minus: "export, then repair the export", plus: "nothing to export" },
  { minus: "spinner while it syncs", plus: "opens instantly, syncs behind you" },
  { minus: "cancel and lose access", plus: "cancel and keep every file" },
];

export default function Page() {
  const cli = BRAND.toLowerCase();

  return (
    <div className={styles.root}>
      <header className={styles.bar}>
        <a href="#top" className={styles.logo}>
          {cli}
          <span>:~$</span>
        </a>
        <nav aria-label="Page sections">
          <a href="#files">files</a>
          <a href="#keys">keys</a>
          <a href="#diff">diff</a>
          <a href="#pricing">pricing</a>
        </nav>
        <a href="#get" className={styles.button}>download</a>
      </header>

      <main id="top" className={styles.wrap}>
        <section className={styles.hero}>
          <h1>
            grep your own mind<i aria-hidden="true">_</i>
          </h1>
          <div>
            <p>
              A second brain made of plain markdown files on your disk. Capture, link and find anything
              without your hands leaving the keyboard.
            </p>
            <div className={styles.actions}>
              <a href="#get" className={styles.button}>get {cli}</a>
              <a href="#files" className={styles.buttonDim}>see the files</a>
            </div>
          </div>
        </section>

        <Vault />
        <p className={styles.note}># that window is live. type in it, or click a [[link]].</p>

        <section id="files" className={styles.section}>
          <h2>## your notes are just files</h2>
          <div className={styles.split}>
            <pre className={styles.block}>
{`$ tree ~/brain -L 2
~/brain
├── daily/
│   └── 2026-12-21.md
├── ideas/
│   ├── second-brain.md
│   ├── sleep-and-recall.md
│   └── spaced-repetition.md
├── people/
│   └── sam.md
├── work/
│   └── onboarding.md
└── writing/
    └── attention.md`}
            </pre>
            <pre className={styles.block}>
{`$ cat ideas/spaced-repetition.md
---
created: 2026-03-14
tags: [memory, learning]
---
# Spaced repetition

Review just before you would forget.
Pairs well with [[sleep-and-recall]].

$ rg -l "spaced-repetition"
ideas/second-brain.md
work/onboarding.md`}
            </pre>
          </div>
          <p className={styles.note}># no database. open them in vim, sync them with git, keep them in 2046.</p>
        </section>

        <section id="keys" className={styles.section}>
          <h2>## eight keys, whole brain</h2>
          <p className={styles.note}># go ahead, press one.</p>
          <Keymap />
        </section>

        <section id="diff" className={styles.section}>
          <h2>## what changes</h2>
          <div className={styles.diff}>
            <div className={styles.diffHead}>@@ cloud-only notes app → {cli} @@</div>
            {DIFF.map((d) => (
              <div key={d.plus}>
                <p className={styles.minus}>- {d.minus}</p>
                <p className={styles.plus}>+ {d.plus}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className={styles.section}>
          <h2>## pricing</h2>
          <div className={styles.split}>
            <article className={styles.plan}>
              <h3>local</h3>
              <p className={styles.price}>$0</p>
              <p>the whole app, forever, on as many vaults as you like.</p>
              <ul>
                <li>[x] search, links, backlinks, graph</li>
                <li>[x] plugins and themes</li>
                <li>[ ] hosted sync</li>
              </ul>
            </article>
            <article className={`${styles.plan} ${styles.planHot}`}>
              <h3>sync</h3>
              <p className={styles.price}>
                $5<small>/mo</small>
              </p>
              <p>for when you want the vault on your phone too.</p>
              <ul>
                <li>[x] everything in local</li>
                <li>[x] end-to-end encrypted sync</li>
                <li>[x] 12 months of file history</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="get" className={styles.get}>
          <h2>start with one file.</h2>
          {/* Gallery adaptation: explicit {" "} before "capture"; the gallery's Next 16.2 compiler drops the plain space. */}
          <pre>
            $ {cli} init ~/brain{"\n"}$ {cli}{" "}capture &quot;the thing i don’t want to lose&quot;
          </pre>
          <div className={styles.actions}>
            <a href="#top" className={styles.button}>macOS</a>
            <a href="#top" className={styles.button}>Linux</a>
            <a href="#top" className={styles.button}>Windows</a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>[process exited with code 0]</span>
        <span>© 2026 {BRAND}</span>
      </footer>
    </div>
  );
}
