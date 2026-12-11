"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Feather, RefreshCw } from "../lucide-icons";
import { EndPage, Site, Header } from "../components/site";
import { useBook } from "../components/notebook";
import "@/generated/scoped-variant-css/without-design-skill/gpt-6.3-astra/source/app/3/stillness.css";

const prompts = [
  "What’s on your mind this morning?",
  "What do you want to make time for?",
  "What small detail made you smile today?",
  "Which idea keeps coming back to you?",
];

function Ambience() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  // Gallery adaptation: stop the shore loop when the gallery moves to another design or page.
  useEffect(() => {
    const element = audio.current;
    return () => element?.pause();
  }, []);
  return (
    <>
      <audio
        ref={audio}
        src="/variants/without-design-skill/gpt-6.3-astra/shore.mp3"
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        className="sound"
        aria-pressed={playing}
        onClick={() => {
          if (playing) {
            audio.current?.pause();
          } else {
            void audio.current?.play()?.catch(() => {});
          }
        }}
      >
        <span aria-hidden>
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        Sound {playing ? "on" : "off"}
      </button>
    </>
  );
}

function Stillness() {
  const { edit } = useBook();
  const [prompt, choose] = useState(0);
  const [entry, write] = useState("");
  return (
    <>
      <div className="landscape">
        <Image
          className="lake"
          width={1983}
          height={793}
          src="/variants/without-design-skill/gpt-6.3-astra/art/lake.webp"
          alt=""
          loading="eager"
          unoptimized
        />
        <Header theme="stillness" />
        <section className="journal-intro">
          <h1>
            A quiet place <em>to think.</em>
          </h1>
          <p>
            A second brain for your notes, ideas, and reflections.
            <br className="wide-break" /> Keep what matters. Let your mind wander.
          </p>
          <button className="primary" onClick={() => edit()}>
            <Feather size={19} />
            Start writing for free
          </button>
        </section>
        <Ambience />
        <a href="#features" className="down" aria-label="Explore the journal">
          <ArrowDown size={21} />
        </a>
      </div>
      <section id="features" className="journal">
        <div className="journal-copy">
          <Feather size={34} strokeWidth={1.2} />
          <h2>
            One page <em>at a time.</em>
          </h2>
          <p>
            Begin with a question. Write a line, a list, or a whole afternoon’s worth of thoughts. Your
            journal connects entries with shared tags so you can follow an idea as it grows.
          </p>
        </div>
        <div className="paper">
          <div>
            <span>Journal prompt</span>
            <button
              disabled={!!entry}
              aria-label="Change prompt"
              title={entry ? "Clear your writing to change the prompt" : "Change prompt"}
              onClick={() => choose((prompt + 1) % prompts.length)}
            >
              <RefreshCw size={18} />
            </button>
          </div>
          <h3>{prompts[prompt]}</h3>
          <textarea
            aria-label="Journal entry"
            placeholder="Begin writing here…"
            value={entry}
            onChange={(event) => write(event.target.value)}
          />
          <button
            className="continue"
            onClick={() => edit({ id: "", title: prompts[prompt], body: entry + "\n\n#journal" })}
          >
            Continue in Mimo <ArrowRight size={16} />
          </button>
        </div>
      </section>
      <EndPage theme="stillness" title="Make space for a thought." />
    </>
  );
}
export default function Page() {
  return (
    <Site theme="stillness">
      <Stillness />
    </Site>
  );
}
