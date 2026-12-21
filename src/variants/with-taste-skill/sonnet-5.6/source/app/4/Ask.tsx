"use client";

import {
  createContext,
  useContext,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { ANSWERS, reply, sourcesOf, type Reply } from "../_shared/answers";
import {
  NOTES,
  byId,
  fileName,
  monthOf,
  plain,
  related,
  shortDate,
} from "../_shared/notes";
import s from "./page.module.css";

const Context = createContext<{ asked: string; ask: (q: string) => void }>({
  asked: ANSWERS[0].question,
  ask: () => {},
});

export function AskProvider({ children }: { children: ReactNode }) {
  const [asked, ask] = useState(ANSWERS[0].question);
  return <Context.Provider value={{ asked, ask }}>{children}</Context.Provider>;
}

/** An answer, a near miss, or an honest nothing. */
function Result({ result }: { result: Reply }) {
  if (result.kind === "answer") {
    const sources = sourcesOf(result.answer);
    return (
      <>
        <p className={s.said}>
          {result.answer.parts.map((p) => (
            <span key={p.text}>
              {p.text}
              <sup>{sources.indexOf(p.source) + 1}</sup>{" "}
            </span>
          ))}
        </p>
        <ol className={s.from}>
          {sources.map((id, i) => {
            const n = byId(id)!;
            return (
              <li key={id}>
                <b>{i + 1}</b>
                <span>
                  <strong>{n.title}</strong>, {shortDate(n.date)}
                </span>
              </li>
            );
          })}
        </ol>
      </>
    );
  }
  if (result.kind === "related") {
    return (
      <>
        <p className={s.said}>This demo has no written answer for that.</p>
        <p className={s.aside}>These sample notes share words with it. They are not an answer.</p>
        <ul className={s.from}>
          {result.ids.map((id) => (
            <li key={id}>
              <span>
                <strong>{byId(id)!.title}</strong>: {plain(byId(id)!.body)}
              </span>
            </li>
          ))}
        </ul>
      </>
    );
  }
  return <p className={s.said}>Nothing in these notes mentions that.</p>;
}

export function HeroAsk() {
  const { asked, ask } = useContext(Context);
  const [draft, setDraft] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = (draft ?? asked).trim();
    if (!q) return;
    ask(q);
    setDraft(null);
  };

  return (
    <div className={s.heroAsk}>
      <form onSubmit={submit} className={s.bar}>
        <input
          id="question"
          value={draft ?? asked}
          onChange={(e) => setDraft(e.target.value)}
          onFocus={(e) => e.target.select()}
          aria-label="Ask a question about the sample notes"
          autoComplete="off"
        />
        <button type="submit">Ask</button>
      </form>
      <div className={s.samples} role="group" aria-label="Sample questions">
        {ANSWERS.map((a) => (
          <button
            key={a.question}
            type="button"
            aria-pressed={a.question === asked}
            onClick={() => {
              ask(a.question);
              setDraft(null);
            }}
          >
            {a.question}
          </button>
        ))}
      </div>
      <div className={s.heroResult} aria-live="polite">
        <Result result={reply(asked)} />
        <small>Scripted demo over sample notes.</small>
      </div>
    </div>
  );
}

const WALL = [
  "What did I decide about pricing?",
  "Where do I solve problems?",
  "How should my talk open?",
  "What did we say about decisions?",
  "Why does my bread come out flat?",
  "What did Luhmann do with his cards?",
  "What should I do before bed?",
];

export function Wall() {
  const { ask } = useContext(Context);
  return (
    <ul className={s.wall}>
      {WALL.map((q) => (
        <li key={q}>
          <button
            type="button"
            onClick={(e) => {
              ask(q);
              document.getElementById("top")?.scrollIntoView();
              // Keyboard users follow the answer; a tap shouldn't open a keyboard.
              if (e.detail === 0) {
                document.getElementById("question")?.focus({ preventScroll: true });
              }
            }}
          >
            {q}
          </button>
        </li>
      ))}
    </ul>
  );
}

const PROOF = [
  { say: "The starter was past its peak.", from: "bread", quote: "The starter was past its peak." },
  {
    say: "Your fix was to feed it at 8 pm and bake in the morning.",
    from: "bread",
    quote: "Feed it at 8 pm, bake in the morning.",
  },
  {
    say: "A cold kitchen slows it by hours.",
    from: "kitchen",
    quote: "A cold kitchen slows everything by hours.",
  },
];

export function Proof() {
  const [at, setAt] = useState(0);
  const current = PROOF[at];
  return (
    <div className={s.proof}>
      <div>
        <p className={s.q}>Why does my bread come out flat?</p>
        <div role="group" aria-label="Sentences in the answer">
          {PROOF.map((p, i) => (
            <button
              key={p.say}
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setAt(i)}
            >
              {p.say}
            </button>
          ))}
        </div>
      </div>
      <div className={s.evidence} aria-live="polite">
        {["bread", "kitchen"].map((id) => {
          const n = byId(id)!;
          const text = plain(n.body);
          const on = current.from === id;
          const start = on ? text.indexOf(current.quote) : -1;
          return (
            <article key={id} data-on={on}>
              <h3>{n.title}</h3>
              <p>
                {start < 0 ? (
                  text
                ) : (
                  <>
                    {text.slice(0, start)}
                    <mark>{current.quote}</mark>
                    {text.slice(start + current.quote.length)}
                  </>
                )}
              </p>
              <small>Written {shortDate(n.date)}</small>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function TryAnything() {
  const [draft, setDraft] = useState("What did the doctor say?");
  const [asked, setAsked] = useState("What did the doctor say?");
  return (
    <div className={s.try}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setAsked(draft.trim());
        }}
        className={s.bar}
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-label="Try another question"
          autoComplete="off"
        />
        <button type="submit">Ask</button>
      </form>
      <div aria-live="polite">{asked && <Result result={reply(asked)} />}</div>
    </div>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function Months() {
  const [month, setMonth] = useState(3);
  const notes = NOTES.filter((n) => monthOf(n.date) === month);
  return (
    <div className={s.months}>
      <div className={s.strip} role="group" aria-label="Months">
        {MONTHS.map((m, i) => {
          const count = NOTES.filter((n) => monthOf(n.date) === i + 1).length;
          return (
            <button
              key={m}
              type="button"
              aria-pressed={month === i + 1}
              aria-label={`${LONG[i]}, ${count} ${count === 1 ? "note" : "notes"}`}
              onClick={() => setMonth(i + 1)}
            >
              <span aria-hidden="true">
                {Array.from({ length: count }, (_, d) => (
                  <i key={d} />
                ))}
              </span>
              {m}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        <p className={s.q}>What was I working on in {LONG[month - 1]}?</p>
        {notes.length ? (
          <ul className={s.monthNotes}>
            {notes.map((n) => (
              <li key={n.id}>
                <h3>{n.title}</h3>
                <p>{plain(n.body)}</p>
                <time dateTime={n.date}>{shortDate(n.date)}</time>
              </li>
            ))}
          </ul>
        ) : (
          <p className={s.blankMonth}>You wrote nothing in {LONG[month - 1]}.</p>
        )}
      </div>
    </div>
  );
}

export function KeepIt() {
  const [kept, setKept] = useState(false);
  const answer = ANSWERS[1];
  const title = answer.question.replace("?", "");
  return (
    <div className={s.keep}>
      <div>
        <p className={s.q}>{answer.question}</p>
        <p className={s.said}>{answer.parts.map((p) => p.text).join(" ")}</p>
        <button type="button" className={s.cta} onClick={() => setKept(!kept)}>
          {kept ? "Undo" : "Save as a note"}
        </button>
      </div>
      <figure data-kept={kept} aria-live="polite">
        {kept ? (
          <>
            <figcaption>{fileName(title)}</figcaption>
            <pre>
              {`# ${title}\n\n${answer.parts.map((p) => p.text).join(" ")}\n\nFrom ${sourcesOf(answer)
                .map((id) => `[[${byId(id)!.title}]]`)
                .join(" and ")}`}
            </pre>
          </>
        ) : (
          <p>The new note will appear here, linked to its sources.</p>
        )}
      </figure>
    </div>
  );
}

const ROUGH = ["kettle story for talk??", "flat loaf AGAIN", "ask ana abt decisions"];

export function Rough() {
  const [text, setText] = useState(ROUGH[0]);
  const near = related(text, NOTES, 2);
  return (
    <div className={s.rough}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="A rough note"
        rows={2}
      />
      <div className={s.samples} role="group" aria-label="Rough note examples">
        {ROUGH.map((r) => (
          <button key={r} type="button" aria-pressed={r === text} onClick={() => setText(r)}>
            {r}
          </button>
        ))}
      </div>
      <p className={s.near} aria-live="polite">
        {near.length ? (
          <>
            Sits close to{" "}
            {near.map(({ note }, i) => (
              <span key={note.id}>
                {i > 0 && " and "}
                <strong>{note.title}</strong>
              </span>
            ))}
            .
          </>
        ) : (
          "Nothing close to it yet. It will keep."
        )}
      </p>
    </div>
  );
}
