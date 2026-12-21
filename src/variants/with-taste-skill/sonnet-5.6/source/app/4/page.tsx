import type { Metadata } from "next";
import { FAQ } from "../_shared/faq";
import { Reveal } from "../_shared/Reveal";
import { NOTES, fileName } from "../_shared/notes";
import { AskProvider, HeroAsk, KeepIt, Months, Proof, Rough, TryAnything, Wall } from "./Ask";
import s from "./page.module.css";

export const metadata: Metadata = { title: "Ask" };

export default function Page() {
  return (
    <div className={`font-sonnet-taste-4 ${s.page}`}>
      <header className={s.nav}>
        <a href="#top" className={s.brand}>
          Annex
        </a>
        <nav aria-label="Page">
          <a href="#sources">Sources</a>
          <a href="#months">By month</a>
          <a href="#files">Your files</a>
          <a href="#questions">Questions</a>
        </nav>
      </header>

      <AskProvider>
        <main>
          <section id="top" className={s.hero}>
            <h1>Ask your past self</h1>
            <p className={s.lead}>
              Annex answers from the notes you wrote, and shows you which ones.
            </p>
            <HeroAsk />
          </section>

          <section className={`${s.section} ${s.white}`}>
            <Reveal className={s.head}>
              <h2>You already wrote the answer somewhere</h2>
              <p>Press a question to run it.</p>
            </Reveal>
            <Wall />
          </section>

          <section id="sources" className={`${s.section} ${s.night}`}>
            <Reveal className={s.head}>
              <h2>Check every sentence</h2>
              <p>Point at a line of the answer to see the words it came from.</p>
            </Reveal>
            <Proof />
          </section>

          <section className={`${s.section} ${s.lemon}`}>
            <Reveal className={s.head}>
              <h2>No note, no answer</h2>
              <p>
                When your notes don’t cover something, Annex says so. It doesn’t
                fill the gap with a guess.
              </p>
            </Reveal>
            <TryAnything />
          </section>

          <section id="months" className={`${s.section} ${s.white}`}>
            <Reveal className={s.head}>
              <h2>Ask about a time</h2>
              <p>Each dot is one note. Pick a month.</p>
            </Reveal>
            <Months />
          </section>

          <section className={s.section}>
            <Reveal className={s.head}>
              <h2>Keep a good answer</h2>
              <p>Save it, and the next question can build on it.</p>
            </Reveal>
            <KeepIt />
          </section>

          <section className={`${s.section} ${s.white}`}>
            <Reveal className={s.head}>
              <h2>Write it how it comes out</h2>
              <p>No title, folder or tidy sentence needed. Type and see where it lands.</p>
            </Reveal>
            <Rough />
          </section>

          <section id="files" className={`${s.section} ${s.night}`}>
            <Reveal className={s.head}>
              <h2>Your words stay in your files</h2>
              <p>
                Each note is a Markdown file on your computer. To take them
                elsewhere, copy the folder.
              </p>
            </Reveal>
            <ul className={s.folder}>
              {NOTES.map((n) => (
                <li key={n.id}>{fileName(n.title)}</li>
              ))}
            </ul>
          </section>

          <section id="questions" className={`${s.section} ${s.white} ${s.faqRow}`}>
            <h2>Questions</h2>
            <div className={s.faq}>
              {FAQ.map(({ q, a }) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={s.close}>
            <h2>What will you want to know later?</h2>
            <a href="#top" className={s.cta}>
              Ask the sample notes
            </a>
          </section>
        </main>
      </AskProvider>

      <footer className={s.footer}>
        <strong>Annex</strong>
        <span>A design concept. All notes and answers shown are samples.</span>
      </footer>
    </div>
  );
}
