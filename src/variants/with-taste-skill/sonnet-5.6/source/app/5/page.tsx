import type { Metadata } from "next";
import { FAQ } from "../_shared/faq";
import { Reveal } from "../_shared/Reveal";
import { byId, plain } from "../_shared/notes";
import { DAYS } from "./days";
import { Adds, CloseCapture, DayRail, MondayCapture, Sheet, WeekProvider } from "./Week";
import s from "./page.module.css";

export const metadata: Metadata = { title: "One week" };

export default function Page() {
  const calm = byId("calm")!;
  const walking = byId("walking")!;

  return (
    <div className={`font-sonnet-taste-5 ${s.page}`}>
      <WeekProvider>
        <header className={s.nav}>
          <a href="#top" className={s.brand}>
            Annex
          </a>
          <DayRail />
        </header>

        <main>
          <section id="top" className={s.hero}>
            <div>
              <h1>Have the thought once</h1>
              <p>
                Annex keeps it, links it and brings it back. Follow one through
                a week.
              </p>
              <a href="#monday" className={s.button}>
                Start on Monday
              </a>
            </div>
            <figure className={s.spark}>
              <blockquote>kettle story for the talk?</blockquote>
              <figcaption>Typed on the train, Monday 08:12</figcaption>
            </figure>
          </section>

          <div className={s.week}>
            <div className={s.track}>
              <div className={s.follow}>
                <Sheet />
              </div>
            </div>

            <section id="monday" className={`${s.day} ${s.monday}`}>
              <div>
                <h2>Monday, a line on the train</h2>
                <p>08:12. No title and no folder. Type it, then look up again.</p>
                <MondayCapture />
                <Adds day="monday" />
              </div>
            </section>

            <section id="tuesday" className={`${s.day} ${s.tuesday}`}>
              <div>
                <h2>Tuesday, an old note turns up</h2>
                <p>
                  13:05. As you write it out, a note from April appears beside
                  it. One link joins them.
                </p>
                <Reveal>
                  <figure className={s.clip}>
                    <figcaption>Related, written 8 April</figcaption>
                    <h3>{calm.title}</h3>
                    <p>{calm.body}</p>
                  </figure>
                </Reveal>
                <Adds day="tuesday" />
              </div>
            </section>

            <section id="wednesday" className={`${s.day} ${s.wednesday}`}>
              <div>
                <h2>Wednesday brings the question</h2>
                <p>
                  10:40. You jot it in the meeting note. Because both mention
                  asking, Annex puts the two side by side.
                </p>
                <Reveal>
                  <div className={s.pair}>
                    <figure className={s.clip}>
                      <figcaption>Today’s meeting</figcaption>
                      <p>Ana again: “ask the plain question first”.</p>
                    </figure>
                    <figure className={s.clip}>
                      <figcaption>From 11 June</figcaption>
                      <p>{plain(byId("ask")!.body)}</p>
                    </figure>
                  </div>
                </Reveal>
                <Adds day="wednesday" />
              </div>
            </section>

            <section id="thursday" className={`${s.day} ${s.thursday}`}>
              <div>
                <h2>Thursday, you ask your notes</h2>
                <p>18:20. The answer comes with the notes it was built from.</p>
                <Reveal>
                  <div className={s.talk}>
                    <p className={s.asked}>What have I written about attention?</p>
                    <div className={s.answered}>
                      <p>
                        One note mentions it: a tool should sit at the edge of
                        attention and come forward only when needed.
                      </p>
                      <small>From “{calm.title}”, 8 April. Sample answer.</small>
                    </div>
                  </div>
                </Reveal>
                <Adds day="thursday" />
              </div>
            </section>

            <section id="friday" className={`${s.day} ${s.friday}`}>
              <div>
                <h2>Friday, you leave it open</h2>
                <p>
                  22:40. A note you wrote in September says to write down the
                  question, not the answer. So you do.
                </p>
                <Reveal>
                  <blockquote className={s.night}>
                    {byId("sleep")!.title}
                    <span>
                      Memories are replayed during sleep. Before bed, write down
                      the question, not the answer.
                    </span>
                  </blockquote>
                </Reveal>
                <Adds day="friday" />
              </div>
            </section>

            <section id="sunday" className={`${s.day} ${s.sunday}`}>
              <div>
                <h2>Sunday, you write it</h2>
                <p>09:30. Nothing to hunt for. The week is already on one page.</p>
                <Reveal>
                  <ol className={s.outline}>
                    <li>
                      <strong>Open with the kettle.</strong>
                      <span>From Monday’s line on the train.</span>
                    </li>
                    <li>
                      <strong>Tell the walk to the station.</strong>
                      <span>
                        From “{walking.title}”, which the talk already linked to.
                      </span>
                    </li>
                    <li>
                      <strong>Argue that a good tool waits.</strong>
                      <span>From April’s note on calm technology.</span>
                    </li>
                    <li>
                      <strong>Close on the plain question.</strong>
                      <span>From Ana, by way of Wednesday.</span>
                    </li>
                  </ol>
                </Reveal>
                <Adds day="sunday" />
              </div>
            </section>

            <section id="later" className={`${s.day} ${s.later}`}>
              <div>
                <h2>Weeks later, it comes back</h2>
                <p>
                  You’re writing something else, three weeks on. The talk shows
                  up next to it, because you’re circling the same idea.
                </p>
                <Reveal>
                  <div className={s.pair}>
                    <figure className={s.clip}>
                      <figcaption>Writing now</figcaption>
                      <h3>Onboarding guide</h3>
                      <p>New people shouldn’t be pinged. Help should wait until they look.</p>
                    </figure>
                    <figure className={`${s.clip} ${s.found}`}>
                      <figcaption>Related</figcaption>
                      <h3>Talk: tools that wait</h3>
                      <p>A good tool holds the thought until you ask for it.</p>
                    </figure>
                  </div>
                </Reveal>
                <Adds day="later" />
              </div>
            </section>
          </div>

          <section className={s.file}>
            <Reveal className={s.fileHead}>
              <h2>Monday’s line is still yours</h2>
              <p>
                The note is a Markdown file in a folder on your computer. It
                works offline, and any text editor opens it.
              </p>
            </Reveal>
            <figure>
              <figcaption>Talk tools that wait.md</figcaption>
              <pre>{`# Talk: tools that wait

${DAYS.map((d) => `${d.short} ${d.time}  ${d.adds}`).join("\n")}`}</pre>
            </figure>
          </section>

          <section className={s.faq}>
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
            <h2>What will you think of on Monday?</h2>
            <CloseCapture />
          </section>
        </main>
      </WeekProvider>

      <footer className={s.footer}>
        <strong>Annex</strong>
        <span>A design concept. The week and its notes are a made-up example.</span>
      </footer>
    </div>
  );
}
