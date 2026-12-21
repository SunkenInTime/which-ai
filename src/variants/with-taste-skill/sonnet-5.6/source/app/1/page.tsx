import type { Metadata } from "next";
import { Reveal } from "../_shared/Reveal";
import { FAQ } from "../_shared/faq";
import { backlinksOf, byId, plain, segments } from "../_shared/notes";
import { AskDemo, Capture, Files, LinkSteps, Resurface } from "./Demos";
import { Workbench, WriteButton } from "./Workbench";
import s from "./page.module.css";

export const metadata: Metadata = { title: "Workbench" };

export default function Page() {
  const target = byId("walking")!;
  const incoming = backlinksOf(target.id);

  return (
    <div className={`font-sonnet-taste-1 ${s.page}`}>
      <header className={s.nav}>
        <a href="#top" className={s.brand}>
          Annex
        </a>
        <nav aria-label="Page">
          <a href="#linking">Linking</a>
          <a href="#ask">Ask</a>
          <a href="#files">Files</a>
          <a href="#questions">Questions</a>
        </nav>
        <WriteButton className={s.button} />
      </header>

      <main id="top">
        <section className={s.hero}>
          <h1>Notes that find each other</h1>
          <p>
            Annex links what you write, so an old thought turns up when you need
            it.
          </p>
          <div className={s.actions}>
            <WriteButton className={s.button} />
            <a href="#linking" className={s.link}>
              See how linking works
            </a>
          </div>
          <Workbench />
        </section>

        <section id="linking" className={s.section}>
          <Reveal className={s.head}>
            <h2>Type two brackets to link a note</h2>
            <p>No folder to choose first. You link while you write, or never.</p>
          </Reveal>
          <LinkSteps />
        </section>

        <section className={`${s.section} ${s.tinted}`}>
          <div className={s.backWrap}>
            <Reveal className={s.head}>
              <h2>Each note knows what points to it</h2>
              <p>Open one note and read every line elsewhere that mentions it.</p>
            </Reveal>
            <Reveal className={s.converge}>
              <ul>
                {incoming.map((n) => (
                  <li key={n.id}>
                    <strong>{n.title}</strong>
                    <p>
                      {segments(n.body).map((seg, i) =>
                        seg.link && seg.text === target.title ? (
                          <mark key={i}>{seg.text}</mark>
                        ) : (
                          <span key={i}>{seg.text}</span>
                        ),
                      )}
                    </p>
                  </li>
                ))}
              </ul>
              <article>
                <h3>{target.title}</h3>
                <p>{plain(target.body)}</p>
                <small>Linked from {incoming.length} notes</small>
              </article>
            </Reveal>
          </div>
        </section>

        <section id="ask" className={s.section}>
          <Reveal className={s.head}>
            <h2>Ask in your own words</h2>
            <p>Each answer shows the notes it came from, so you can check it.</p>
          </Reveal>
          <AskDemo />
        </section>

        <section className={s.section}>
          <Reveal className={s.head}>
            <h2>Old notes come back while you write</h2>
            <p>Change the page and watch the list. Try “starter” or “decision”.</p>
          </Reveal>
          <Resurface />
        </section>

        <section id="files" className={`${s.section} ${s.dark}`}>
          <Reveal className={s.head}>
            <h2>Your notes are files you can open anywhere</h2>
            <p>
              One Markdown file per note, in a folder on your computer. Copy the
              folder and you have everything.
            </p>
          </Reveal>
          <Files />
        </section>

        <section className={s.section}>
          <Reveal className={`${s.head} ${s.centre}`}>
            <h2>Catch it in one line</h2>
            <p>
              A thought on the way to something else goes into today’s note.
              Deal with it later.
            </p>
          </Reveal>
          <Capture />
        </section>

        <section id="questions" className={`${s.section} ${s.faq}`}>
          <h2>Questions</h2>
          <div>
            {FAQ.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={s.close}>
          <h2>Start with the thought you have now</h2>
          <WriteButton className={`${s.button} ${s.big}`} />
        </section>
      </main>

      <footer className={s.footer}>
        <strong>Annex</strong>
        <span>A design concept. All notes shown are sample data.</span>
      </footer>
    </div>
  );
}
