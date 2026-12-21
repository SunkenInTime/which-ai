"use client";

import { useState, type FormEvent } from "react";
import { ANSWERS, sourcesOf } from "../_shared/answers";
import { NOTES, byId, fileName, plain, related, shortDate, toMarkdown } from "../_shared/notes";
import s from "./page.module.css";

const STEPS = ["Type two brackets", "Pick the note", "It is linked"];

export function LinkSteps() {
  const [step, setStep] = useState(1);
  return (
    <div className={s.steps}>
      <div className={s.stepTabs} role="group" aria-label="Steps to make a link">
        {STEPS.map((label, i) => (
          <button key={label} type="button" aria-pressed={step === i} onClick={() => setStep(i)}>
            {label}
          </button>
        ))}
      </div>
      <div className={s.stepStage} aria-live="polite">
        <p>
          Before bed, write down the question. Same idea as{" "}
          {step === 2 ? (
            <span className={s.madeLink}>Sleep and memory</span>
          ) : (
            <span className={s.typed}>
              [[{step === 1 ? "slee" : ""}
              <i aria-hidden="true" />
            </span>
          )}
        </p>
        {step === 1 && (
          <ul className={s.stepMenu}>
            <li data-on="true">Sleep and memory</li>
            <li>Keep the question open</li>
          </ul>
        )}
        {step === 2 && (
          <p className={s.stepNote}>
            “Sleep and memory” now lists this line under <strong>Linked from</strong>.
          </p>
        )}
      </div>
    </div>
  );
}

export function AskDemo() {
  const [at, setAt] = useState(0);
  const answer = ANSWERS[at];
  const sources = sourcesOf(answer);
  return (
    <div className={s.ask}>
      <div className={s.askList} role="group" aria-label="Sample questions">
        {ANSWERS.map((a, i) => (
          <button key={a.question} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
            {a.question}
          </button>
        ))}
      </div>
      <div className={s.askReply} aria-live="polite">
        <p className={s.answer}>
          {answer.parts.map((p) => (
            <span key={p.text}>
              {p.text}
              <sup>{sources.indexOf(p.source) + 1}</sup>{" "}
            </span>
          ))}
        </p>
        <ol className={s.sources}>
          {sources.map((id, i) => {
            const note = byId(id)!;
            return (
              <li key={id}>
                <b>{i + 1}</b>
                <div>
                  <strong>{note.title}</strong>
                  <span>
                    {shortDate(note.date)}. {plain(note.body)}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
        <p className={s.fine}>Scripted demo with sample answers.</p>
      </div>
    </div>
  );
}

export function Resurface() {
  const [text, setText] = useState(
    "Stuck on the opening of the talk. Maybe go for a walk before writing it.",
  );
  const found = related(text, NOTES, 3);
  return (
    <div className={s.resurface}>
      <label>
        <span>Today’s page</span>
        <textarea value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <div aria-live="polite">
        <h3>Related from your notes</h3>
        {found.length ? (
          <ul>
            {found.map(({ note }) => (
              <li key={note.id}>
                <strong>{note.title}</strong>
                <span>{plain(note.body)}</span>
                <small>Written {shortDate(note.date)}</small>
              </li>
            ))}
          </ul>
        ) : (
          <p>Nothing related yet. Try “bread”, “sleep” or “decision”.</p>
        )}
      </div>
    </div>
  );
}

const FILES = ["walking", "talk", "sleep", "slipbox", "bread", "decision"];

export function Files() {
  const [id, setId] = useState("talk");
  return (
    <div className={s.files}>
      <ul aria-label="Files in the notes folder">
        <li className={s.folder}>Annex</li>
        {FILES.map((f) => (
          <li key={f}>
            <button type="button" aria-pressed={f === id} onClick={() => setId(f)}>
              {fileName(byId(f)!.title)}
            </button>
          </li>
        ))}
      </ul>
      <pre tabIndex={0} aria-label="File contents">
        {toMarkdown(byId(id)!)}
      </pre>
    </div>
  );
}

export function Capture() {
  const [text, setText] = useState("");
  const [lines, setLines] = useState([
    { time: "08:12", text: "kettle story for the talk?" },
    { time: "11:40", text: "ask Ana where the decisions went" },
  ]);

  const add = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const time = new Date().toTimeString().slice(0, 5);
    setLines((all) => [...all, { time, text: text.trim() }]);
    setText("");
  };

  return (
    <div className={s.capture}>
      <form onSubmit={add}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What’s on your mind?"
          aria-label="A thought to add to today’s note"
        />
        <button type="submit" className={s.button}>
          Add to today
        </button>
      </form>
      <ul aria-live="polite" aria-label="Today’s note">
        {lines.map((l, i) => (
          <li key={i}>
            <time>{l.time}</time>
            {l.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
