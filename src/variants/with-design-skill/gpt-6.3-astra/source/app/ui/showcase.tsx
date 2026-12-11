"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  FileText,
  Link2,
  Menu,
  Plus,
  Search,
  X,
} from "../lucide-icons";
import { questions } from "./content";
import { Notebook } from "./notebook";
import "@/generated/scoped-variant-css/with-design-skill/gpt-6.3-astra/source/app/ui/showcase.css";

// Gallery adaptation: the model's design switcher moved to ./switcher.tsx and isn't rendered; the gallery has its own.
type Page = 1 | 2 | 3 | 4 | 5;
type Panel = "notebook" | "pricing" | "faq" | "tour";
type Selection = { panel: Panel; start?: string; step?: number };
type Controls = {
  page: Page;
  openNote: (id?: string) => void;
  open: (target: Panel, step?: number) => void;
};
const Site = createContext<Controls | null>(null);
export function usePonder() {
  const context = useContext(Site);
  if (!context) throw new Error("Missing Ponder controls");
  return context;
}

export function Mark({ style = 1 }: { style?: Page }) {
  return (
    <svg
      className="ponder-mark"
      width="36"
      height="36"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      {style === 1 &&
        Array.from({ length: 12 }, (_, i) => (
          <rect
            key={i}
            x="16.85"
            y=".5"
            width="6.3"
            height="16"
            rx="3.15"
            transform={`rotate(${30 * i} 20 20)`}
            fill="currentColor"
          />
        ))}
      {style === 2 &&
        Array.from({ length: 6 }, (_, i) => (
          <ellipse
            key={i}
            cx="20"
            cy="20"
            rx="8.2"
            ry="19"
            strokeWidth="1.6"
            transform={`rotate(${30 * i} 20 20)`}
            stroke="currentColor"
          />
        ))}
      {style === 3 && (
        <g fill="currentColor">
          {Array.from({ length: 8 }, (_, i) => (
            <ellipse key={i} cx="20" cy="10.8" rx="5.5" ry="10" transform={`rotate(${45 * i} 20 20)`} />
          ))}
          <circle cx="20" cy="20" r="6" fill="#ffe9a7" />
        </g>
      )}
      {style === 4 && (
        <path
          fill="currentColor"
          d="M0 16h10L3 9l6-6 7 7V0h8v10l7-7 6 6-7 7h10v8H30l7 7-6 6-7-7v10h-8V30l-7 7-6-6 7-7H0z"
        />
      )}
      {style === 5 && (
        <g stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
          <path d="M20 34C16 30 9 29 3 29V7q11 0 17 6 6-6 17-6v22q-11 0-17 5Zm0-21v21" />
          <path d="M9 8V3q7 1 11 6 4-5 11-6v5" />
        </g>
      )}
    </svg>
  );
}

export function Brand() {
  const { page } = usePonder();
  return (
    <a href="#top" aria-label="Ponder home" className="ponder-brand">
      <Mark style={page} />
      Ponder
    </a>
  );
}

type NavItem = [string, Panel | `#${string}` | "features"];
const common: NavItem[] = [
  ["Features", "features"],
  ["How it works", "tour"],
  ["Pricing", "pricing"],
  ["FAQ", "faq"],
];

export function Header({
  links = common,
  action = "Open app",
  children,
}: {
  links?: NavItem[];
  action?: string;
  children?: ReactNode;
}) {
  const { open, openNote } = usePonder();
  const [expanded, setExpanded] = useState(false);
  const [features, setFeatures] = useState(false);
  const ref = useRef<HTMLElement>(null);
  function close() {
    setExpanded(false);
    setFeatures(false);
  }
  useEffect(() => {
    const away = (event: Event) => {
      if (!ref.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <header className="site-header" ref={ref}>
      <Brand />
      <nav className={expanded ? "site-links is-open" : "site-links"} aria-label="Primary">
        {links.map(([name, target]) => {
          if (target.startsWith("#"))
            return (
              <a href={target} key={name} onClick={close}>
                {name}
              </a>
            );
          if (target === "features")
            return (
              <div key={name} className="feature-menu">
                <button aria-expanded={features} onClick={() => setFeatures(!features)}>
                  {name}
                  {features ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {features && (
                  <div>
                    {steps.map(({ name, Icon }, i) => (
                      <button
                        key={name}
                        onClick={() => {
                          open("tour", i);
                          close();
                        }}
                      >
                        <Icon size={17} />
                        {name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          return (
            <button
              key={name}
              onClick={() => {
                open(target as Panel);
                close();
              }}
            >
              {name}
            </button>
          );
        })}
      </nav>
      <div className="header-end">
        {children}
        <button
          className="open-app"
          onClick={() => {
            openNote();
            close();
          }}
        >
          {action}
          <ArrowUpRight size={17} strokeWidth={2} />
        </button>
        <button
          className="menu-button"
          aria-label={expanded ? "Close menu" : "Open menu"}
          aria-expanded={expanded}
          onClick={() => {
            setExpanded(!expanded);
            setFeatures(false);
          }}
        >
          {expanded ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  const { open } = usePonder();
  return (
    <footer className="site-footer">
      <Brand />
      <button onClick={() => open("tour")}>How it works</button>
      <button onClick={() => open("pricing")}>Pricing</button>
      <button onClick={() => open("faq")}>FAQ</button>
      <a href="#top">
        Back to top <ChevronUp size={15} />
      </a>
    </footer>
  );
}

const steps = [
  {
    name: "Capture ideas",
    Icon: FileText,
    text: "Start a note while the thought is fresh. Give it a name or go straight to writing. Ponder saves each change in your browser.",
  },
  {
    name: "Connect notes",
    Icon: Link2,
    text: "Choose Link note to pair two ideas. When you revisit one, you’ll find a shortcut to the other at the bottom of the page.",
  },
  {
    name: "Find anything",
    Icon: Search,
    text: "Search for any word in a title or note. Star the ones you come back to often to keep them at the top of your list.",
  },
];

export function Questions() {
  return (
    <div className="ponder-questions">
      {questions.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <Plus size={18} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

function Info({ panel, step = 0 }: Selection) {
  const { openNote, open } = usePonder();
  const { Icon, name, text } = steps[step];
  return (
    <div className="ponder-info">
      {panel === "tour" && (
        <>
          <div className={"tour-visual step-" + step}>
            {step === 2 && (
              <span>
                <Search size={16} />
                morning
              </span>
            )}
            <div>
              <FileText size={18} />
              {step === 0 ? "A photo a day" : "Morning walks"}
              {step === 0 && (
                <p>
                  One photograph on every walk.
                  <br />
                  What will I notice tomorrow?
                </p>
              )}
            </div>
            {step === 1 && (
              <>
                <Link2 size={25} />
                <div>
                  <FileText size={18} />
                  Project ideas
                </div>
              </>
            )}
          </div>
          <h2>
            <Icon size={27} />
            {name}
          </h2>
          <p>{text}</p>
          <div className="tour-nav">
            {steps.map((s, i) => (
              <button key={i} title={s.name} aria-current={i === step} onClick={() => open("tour", i)} />
            ))}
            <button
              className="info-action"
              onClick={() => (step < 2 ? open("tour", step + 1) : openNote("new"))}
            >
              {step < 2 ? "Next" : "Write a note"}
              <ArrowRight size={16} />
            </button>
          </div>
        </>
      )}
      {panel === "pricing" && (
        <>
          <h2>Free to use</h2>
          <p>Your personal notebook, with no subscription or sign-up.</p>
          <ul>
            {[
              "Unlimited notes within your browser’s storage",
              "Search, favorites and two-way links",
              "Text downloads for your notes",
            ].map((item) => (
              <li key={item}>
                <Check size={17} />
                {item}
              </li>
            ))}
          </ul>
          <button className="info-action" onClick={() => openNote("new")}>
            Start for free <ArrowRight size={16} />
          </button>
        </>
      )}
      {panel === "faq" && (
        <>
          <h2>Common questions</h2>
          <Questions />
        </>
      )}
    </div>
  );
}

function Modal({ selection, close }: { selection: Selection; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector<HTMLInputElement>("[data-autofocus]")?.focus();
    return () => dialog.close();
  }, []);
  const isBook = selection.panel === "notebook";
  return (
    <dialog
      ref={ref}
      className={"ponder-modal" + (isBook ? " full" : "")}
      aria-label={isBook ? "Ponder notebook" : "About Ponder"}
      onCancel={close}
      onClick={(event) => {
        if (event.target === ref.current) close();
      }}
    >
      <button onClick={close} className="close-modal" aria-label="Close">
        <X size={18} />
      </button>
      {isBook ? <Notebook start={selection.start} /> : <Info {...selection} />}
    </dialog>
  );
}

export default function Showcase({ page, children }: { page: Page; children: ReactNode }) {
  const [selection, setSelection] = useState<Selection | null>(null);
  const open = (panel: Panel, step = 0) => setSelection({ panel, step });
  const openNote = (start?: string) => setSelection({ panel: "notebook", start });
  return (
    <Site.Provider value={{ page, open, openNote }}>
      <div id="top" className={"design design-" + page}>
        {children}
      </div>
      {selection && (
        <Modal key={selection.panel} selection={selection} close={() => setSelection(null)} />
      )}
    </Site.Provider>
  );
}
