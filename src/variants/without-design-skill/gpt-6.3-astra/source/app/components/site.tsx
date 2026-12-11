"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Check,
  Menu,
  Plus,
  X,
  Network,
  Sparkles,
  Search,
  type LucideIcon,
} from "../lucide-icons";
import { Buddy, Sketch } from "./illustrations";
import { Editor, Library, NotebookProvider, Templates, useBook } from "./notebook";
import "@/generated/scoped-variant-css/without-design-skill/gpt-6.3-astra/source/app/components/site.css";

export type Style = "playroom" | "neural" | "stillness" | "scrapbook" | "daydream";

export function Logo({ theme }: { theme: Style }) {
  return (
    <a className="logo" href="#top" aria-label="Mimo home">
      {theme === "playroom" && <Buddy />}
      {theme === "neural" && (
        <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
          {[0, 30, 60, 90, 120, 150].map((angle) => (
            <ellipse key={angle} cx="20" cy="20" rx="8" ry="18" transform={`rotate(${angle} 20 20)`} />
          ))}
        </svg>
      )}
      {theme === "stillness" && (
        <svg viewBox="0 0 50 40" fill="currentColor" aria-hidden>
          <path d="M25 29C15 21 15 12 25 1C35 12 34 22 25 29M22 33Q2 32 2 10Q18 13 22 33M28 33Q48 32 48 10Q32 13 28 33M6 36H44Q25 42 6 36" />
        </svg>
      )}
      {theme === "scrapbook" && (
        <svg viewBox="0 0 40 40" stroke="currentColor" strokeWidth="6.8" aria-hidden>
          {[0, 36, 72, 108, 144].map((angle) => (
            <path key={angle} d="M20 1v38" transform={`rotate(${angle} 20 20)`} />
          ))}
        </svg>
      )}
      {theme === "daydream" && (
        <svg viewBox="0 0 44 44" fill="currentColor" aria-hidden>
          <path d="M1 23Q1 7 10 7Q16 7 16 18Q20 5 27 7Q33 9 30 20Q36 10 41 15Q48 22 36 35C32 39 25 38 26 29C22 39 14 40 13 30Q6 43 2 33Q1 30 1 23" />
        </svg>
      )}
      Mimo
    </a>
  );
}

export function Header({ theme }: { theme: Style }) {
  const [menu, toggle] = useState(false);
  const { open } = useBook();
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <Logo theme={theme} />
      <nav
        className={menu ? "header-nav expanded" : "header-nav"}
        aria-label="Main navigation"
        onClick={() => toggle(false)}
      >
        <a href="#features">
          {theme === "stillness" ? "The journal" : theme === "scrapbook" ? "How it works" : "Features"}
        </a>
        <button onClick={() => open("templates")}>Templates</button>
        <button onClick={() => open("pricing")}>Pricing</button>
        <a href="#faq">FAQ</a>
      </nav>
      <div className="header-actions">
        <button
          className="header-app"
          onClick={() => {
            toggle(false);
            open("notes");
          }}
        >
          Open Mimo <ArrowUpRight size={17} />
        </button>
        <button
          className="mobile-nav"
          onClick={() => toggle(!menu)}
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

const faqs = [
  [
    "What makes Mimo a second brain?",
    "Mimo keeps your thoughts together and connects the ones that share a tag. Save an idea today, then follow the links back to it from a related note months later.",
  ],
  [
    "How do I link my notes?",
    "Add the same #tag anywhere in two notes. Open Graph in your notebook to see those connections, or follow the related notes below your writing.",
  ],
  [
    "Is Mimo free to use?",
    "Yes. Start writing right away, with free notes, search, templates, and a graph of your connections.",
  ],
  [
    "Where do my notes live?",
    "Your notes stay in local storage in this browser. You can return to them on this device. Clearing site data will remove them.",
  ],
];

export function EndPage({ theme, title }: { theme: Style; title: string }) {
  const { edit } = useBook();
  return (
    <div className="end-page">
      <section id="faq">
        <h2>Frequently asked questions</h2>
        <div>
          {faqs.map(([question, answer]) => (
            <details name="questions" key={question}>
              <summary>
                {question} <Plus size={20} />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="closing">
        <h2>{title}</h2>
        <button className="primary" onClick={() => edit()}>
          Start writing for free <ArrowRight size={19} />
        </button>
      </section>
      <footer>
        <Logo theme={theme} />
        <span>© 2026 Mimo</span>
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </div>
  );
}

export const tools: [LucideIcon, string, string, "editor" | "graph" | "search"][] = [
  [
    Sparkles,
    "Capture",
    "Jot down a thought the moment it arrives. Pin your favorites for later.",
    "editor",
  ],
  [Network, "Connect", "Give notes a shared #tag to see links form on your personal map.", "graph"],
  [Search, "Recall", "Find the right note with a few words, even if you forget its title.", "search"],
];

export function ToolRow() {
  const { open } = useBook();
  return (
    <div className="tool-row">
      {tools.map(([Icon, label, body, action]) => (
        <button key={label} onClick={() => open(action)}>
          <Icon size={28} />
          <strong>{label}</strong>
          <p>{body}</p>
          <ArrowUpRight size={18} />
        </button>
      ))}
    </div>
  );
}

function Pricing() {
  const { edit } = useBook();
  return (
    <>
      <h2>Free to start. Free to keep.</h2>
      <p>One personal notebook, with everything included.</p>
      <div className="personal">
        <strong>$0</strong> / month
        {[
          "Notes and templates",
          "Search and pinned notes",
          "Tags and a personal graph",
          "Local storage in this browser",
        ].map((text) => (
          <p key={text}>
            <Check size={16} />
            {text}
          </p>
        ))}
      </div>
      <button className="solid" onClick={() => edit()}>
        Write your first note <ArrowRight size={16} />
      </button>
    </>
  );
}

function Tour() {
  const [step, next] = useState(0);
  const { edit } = useBook();
  return (
    <>
      <div className="tour-art" key={step}>
        {step === 0 ? (
          <div>
            <Sketch kind="ideas" />
            <strong>Brain dump</strong>
            <p>Design a postcard for every city.</p>
            <span>#ideas</span>
          </div>
        ) : step === 1 ? (
          <>
            <div>
              <Sketch kind="books" />
              Reading list
            </div>
            <span>#ideas</span>
            <div>
              <Sketch kind="ideas" />
              Brain dump
            </div>
          </>
        ) : (
          <div>
            <p>
              <Search size={16} /> postcard
            </p>
            <strong>Brain dump</strong>
            <p>
              Design a <mark>postcard</mark> for every city.
            </p>
          </div>
        )}
      </div>
      <h2>{["Save a thought", "Link your ideas", "Find it again"][step]}</h2>
      <p>{tools[step][2]}</p>
      <div className="book-tools save-row">
        {tools.map(([, label], i) => (
          <button
            key={label}
            aria-label={label}
            className="tour-step"
            aria-pressed={step === i}
            onClick={() => next(i)}
          />
        ))}
        <button className="solid" onClick={() => (step === 2 ? edit() : next(step + 1))}>
          {step === 2 ? "Try Mimo" : "Next"}
          <ArrowRight size={16} />
        </button>
      </div>
    </>
  );
}

function Popup() {
  const { screen, open, selected } = useBook();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const modal = ref.current!;
    modal.showModal();
    return () => modal.close();
  }, []);
  return (
    <dialog
      className="popup"
      ref={ref}
      onCancel={() => open(null)}
      aria-label={`Mimo ${screen}`}
      onClick={(e) => {
        if (e.target === ref.current) open(null);
      }}
    >
      <div className="popup-inner">
        <button onClick={() => open(null)} className="close-popup" aria-label="Close dialog">
          <X size={20} />
        </button>
        {screen === "pricing" ? (
          <Pricing />
        ) : screen === "templates" ? (
          <Templates />
        ) : screen === "tour" ? (
          <Tour />
        ) : screen === "editor" ? (
          <Editor key={selected.id} />
        ) : (
          <Library />
        )}
      </div>
    </dialog>
  );
}

function Layer() {
  const { screen } = useBook();
  return screen && <Popup />;
}

export function Site({ theme, children }: { theme: Style; children: ReactNode }) {
  return (
    <NotebookProvider>
      <main className={`site ${theme}`} id="top">
        {children}
      </main>
      <Layer />
    </NotebookProvider>
  );
}
