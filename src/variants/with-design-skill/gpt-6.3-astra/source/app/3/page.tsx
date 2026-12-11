"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Feather, PenLine, Volume2, VolumeOff } from "../lucide-icons";
import Image from "next/image";
import Showcase, { Footer, Header, usePonder } from "../ui/showcase";
import "@/generated/scoped-variant-css/with-design-skill/gpt-6.3-astra/source/app/3/meadow.css";

function playMeadow() {
  const audio = new AudioContext();
  const wind = audio.createBuffer(1, audio.sampleRate * 5, audio.sampleRate);
  const data = wind.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const noise = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  filter.frequency.value = 520;
  const volume = audio.createGain();
  volume.gain.value = 0.13;
  noise.buffer = wind;
  noise.loop = true;
  noise.connect(filter).connect(volume).connect(audio.destination);
  noise.start();
  function birds() {
    const pitch = 1500 + Math.random() * 850;
    const repeats = 2 + Math.floor(Math.random() * 4);
    for (let i = 0; i < repeats; i++) {
      const bird = audio.createOscillator();
      const gain = audio.createGain();
      const start = audio.currentTime + i * 0.195;
      bird.frequency.setValueAtTime(pitch, start);
      bird.frequency.exponentialRampToValueAtTime(pitch * 1.45, start + 0.073);
      bird.frequency.exponentialRampToValueAtTime(pitch * 0.9, start + 0.14);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.016, start + 0.04);
      gain.gain.linearRampToValueAtTime(0, start + 0.14);
      bird.connect(gain).connect(audio.destination);
      bird.start(start);
      bird.stop(start + 0.15);
    }
    filter.frequency.linearRampToValueAtTime(380 + Math.random() * 530, audio.currentTime + 3);
  }
  birds();
  const timer = setInterval(birds, 5500);
  return () => {
    clearInterval(timer);
    if (audio.state !== "closed") void audio.close();
  };
}

function Soundscape() {
  const [on, setOn] = useState(false);
  const stop = useRef<() => void>(null);
  useEffect(() => () => stop.current?.(), []);
  function toggle() {
    if (on) {
      stop.current?.();
      stop.current = null;
    } else stop.current = playMeadow();
    setOn(!on);
  }
  return (
    <button className="soundscape" aria-pressed={on} onClick={toggle}>
      {on ? <Volume2 size={17} /> : <VolumeOff size={17} />}Sound {on ? "on" : "off"}
    </button>
  );
}

const prompts = [
  ["What caught your attention today?", "notice"],
  ["Where did your mind wander on your last walk?", "walks"],
  ["Which small moment would you like to remember?", "journal"],
  ["What would you make if you had a free afternoon?", "studio"],
] as const;

function Prompts() {
  const { openNote } = usePonder();
  const [index, setIndex] = useState(0);
  return (
    <section className="meadow-prompts" id="prompts">
      <div>
        <Feather size={19} />
        Writing prompts
      </div>
      <h2 aria-live="polite">{prompts[index][0]}</h2>
      <div>
        <button
          title="Previous prompt"
          onClick={() => setIndex((index + prompts.length - 1) % prompts.length)}
        >
          <ArrowLeft size={21} />
        </button>
        <button className="hero-button" onClick={() => openNote(prompts[index][1])}>
          Read a sample note
        </button>
        <button title="Next prompt" onClick={() => setIndex((index + 1) % prompts.length)}>
          <ArrowRight size={21} />
        </button>
      </div>
    </section>
  );
}

function Meadow() {
  const { openNote } = usePonder();
  return (
    <main>
      <section className="countryside">
        <Image
          src="/variants/with-design-skill/gpt-6.3-astra/images/meadow.webp"
          alt="A writer under a tree overlooking a meadow of wildflowers"
          fill
          priority
          unoptimized
        />
        <Header
          links={[
            ["How it works", "tour"],
            ["Writing prompts", "#prompts"],
            ["FAQ", "faq"],
          ]}
        />
        <div className="meadow-writing">
          <h1>
            A quiet place
            <br />
            to think.
          </h1>
          <p>
            Ponder is a second brain for your notes, thoughts, and the little things worth remembering.
          </p>
          <button className="hero-button" onClick={() => openNote("new")}>
            <PenLine size={19} />
            Start writing for free
          </button>
        </div>
        <Soundscape />
      </section>
      <Prompts />
    </main>
  );
}

export default function Journal() {
  return (
    <Showcase page={3}>
      <Meadow />
      <Footer />
    </Showcase>
  );
}
