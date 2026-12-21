"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import { Signup } from "../_shared/signup";
import { layers, questions, seam, SEAM, type Layer } from "./layers";
import { Buried } from "./objects";
import styles from "./strata.module.css";

type Status =
  | { kind: "idle" }
  | { kind: "nothing" }
  | { kind: "digging" | "found" | "raising"; find: string; question?: number }
  | { kind: "raised"; find: string; question: number };

const allFinds = layers.flatMap((layer) => (layer.find ? [layer.find] : []));

function ease(t: number) {
  return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
}

export function Dig() {
  const page = useRef<HTMLDivElement>(null);
  const mouth = useRef<HTMLDivElement>(null);
  const shaft = useRef<HTMLDivElement>(null);
  const finds = useRef(new Map<string, HTMLElement>());
  const frame = useRef(0);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [text, setText] = useState("");
  const [here, setHere] = useState(-1);

  /** Scroll with the drill, so the bit stays in view the whole way. */
  const travel = useCallback(
    (toScroll: number, toDepth: number, done: () => void) => {
      cancelAnimationFrame(frame.current);
      const fromScroll = window.scrollY;
      const el = shaft.current!;
      const fromDepth = el.offsetHeight;
      const finish = () => {
        window.scrollTo({ top: toScroll, behavior: "instant" });
        el.style.height = `${toDepth}px`;
        done();
      };
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }
      const distance = Math.abs(toScroll - fromScroll);
      const duration = Math.min(3200, 900 + distance * 0.42);
      let start = 0;
      const tick = (now: number) => {
        start ||= now;
        const t = Math.min(1, (now - start) / duration);
        const k = ease(t);
        window.scrollTo({
          top: fromScroll + (toScroll - fromScroll) * k,
          behavior: "instant",
        });
        el.style.height = `${fromDepth + (toDepth - fromDepth) * k}px`;
        if (t < 1) frame.current = requestAnimationFrame(tick);
        else done();
      };
      frame.current = requestAnimationFrame(tick);
    },
    [],
  );

  // Anyone who grabs the wheel mid-dig wants to steer.
  useEffect(() => {
    const stop = () => cancelAnimationFrame(frame.current);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    return () => {
      stop();
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHere(Number((entry.target as HTMLElement).dataset.layer));
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    page.current!
      .querySelectorAll("[data-layer]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function dig(find: string, question?: number) {
    const target = finds.current.get(find);
    if (!target || !mouth.current) return;
    const box = target.getBoundingClientRect();
    const top = box.top + window.scrollY;
    const mouthTop = mouth.current.getBoundingClientRect().top + window.scrollY;
    setStatus({ kind: "digging", find, question });
    travel(
      Math.max(0, top + box.height / 2 - window.innerHeight / 2),
      // Leave room for the bit, which hangs below the shaft.
      top - mouthTop - 78,
      () => {
        setStatus({ kind: "found", find, question });
        target.focus({ preventScroll: true });
      },
    );
  }

  function raise(find: string, question?: number) {
    const answer =
      question ?? questions.findIndex((entry) => entry.find === find);
    setStatus({ kind: "raising", find, question: answer });
    travel(0, 0, () => setStatus({ kind: "raised", find, question: answer }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const index = questions.findIndex((entry) => entry.keys.test(text));
    if (index === -1) setStatus({ kind: "nothing" });
    else dig(questions[index].find, index);
  }

  const raised = status.kind === "raised" ? status : null;
  const raisedFind = raised && allFinds.find(({ id }) => id === raised.find);

  return (
    <div ref={page} className={styles.column}>
      <section className={styles.surface} data-layer={-1}>
        <header className={styles.header}>
          <span className={styles.logo}>Mull</span>
          <a href="#start">Start your first note</a>
        </header>
        <h1 className={styles.h1}>
          <span>Dig up anything</span> <span>you ever wrote down</span>
        </h1>
        <div className={styles.ask}>
          <div>
            <p className={styles.lede}>
              Mull is a notebook that works as a second brain. Notes settle in
              layers as the years go by, and a question brings any of them back
              up.
            </p>
            <form onSubmit={submit} className={styles.askForm}>
              <label htmlFor="dig" className={styles.srOnly}>
                Ask about something you wrote down
              </label>
              <input
                id="dig"
                value={text}
                autoComplete="off"
                placeholder="Which beach had the good clams?"
                onChange={(event) => setText(event.target.value)}
              />
              <button type="submit">Dig</button>
            </form>
          </div>
          <div className={styles.result} aria-live="polite">
            {raised ? (
              <div className={styles.raised}>
                <Buried object={raisedFind!.object} />
                <div>
                  <p className={styles.answer}>
                    {questions[raised.question].answer}
                  </p>
                  <p>
                    From a note you wrote {raisedFind!.when.toLowerCase()}.{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setText("");
                        setStatus({ kind: "idle" });
                      }}
                    >
                      Dig for something else
                    </button>
                  </p>
                </div>
              </div>
            ) : (
              <>
                <p>
                  {status.kind === "nothing"
                    ? "Nothing down there about that. There are six notes buried on this page, and these will find three of them:"
                    : "Or dig for one of these:"}
                </p>
                <ul>
                  {questions.slice(0, 3).map((entry, i) => (
                    <li key={entry.ask}>
                      <button
                        type="button"
                        onClick={() => {
                          setText(entry.ask);
                          dig(entry.find, i);
                        }}
                      >
                        {entry.ask}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Where the drill goes in. */}
      <div ref={mouth} className={styles.mouth} aria-hidden="true">
        <div ref={shaft} className={styles.shaft} style={{ height: 0 }}>
          <svg viewBox="0 0 60 70" className={styles.bit}>
            <path
              d="M4 0h52v16L30 68 4 16z"
              fill="#000"
            />
            <path
              d="m6 20 46-12M12 32l38-10M20 46l22-7"
              stroke="#fff"
              strokeWidth="5"
            />
          </svg>
        </div>
      </div>

      {layers.map((layer, i) => (
        <Stratum
          key={layer.id}
          layer={layer}
          index={i}
          status={status}
          onDig={dig}
          onRaise={raise}
          register={(id, el) => {
            if (el) finds.current.set(id, el);
            else finds.current.delete(id);
          }}
        />
      ))}

      <Core here={here} />
    </div>
  );
}

function Stratum({
  layer,
  index,
  status,
  onDig,
  onRaise,
  register,
}: {
  layer: Layer;
  index: number;
  status: Status;
  onDig: (find: string, question?: number) => void;
  onRaise: (find: string, question?: number) => void;
  register: (id: string, el: HTMLElement | null) => void;
}) {
  const points = seam(index);
  const clip = `polygon(${points
    .map(([x, y]) => `${x}% ${(SEAM + y).toFixed(1)}px`)
    .join(",")},100% 100%,0 100%)`;
  const { find } = layer;
  const found =
    find && status.kind === "found" && status.find === find.id ? status : null;
  const taken =
    find &&
    (status.kind === "raising" || status.kind === "raised") &&
    status.find === find.id;

  return (
    <section
      id={layer.id}
      data-layer={index}
      className={styles.layer}
      style={
        {
          "--fill": layer.color,
          "--ink": layer.ink,
          "--wdth": `${60 + index * 15}%`,
          "--ems": layer.ems,
        } as CSSProperties
      }
    >
      <div
        className={`${styles.rock} ${styles[layer.pattern]}`}
        style={{ clipPath: clip }}
      />
      <svg
        className={styles.seam}
        viewBox={`0 0 100 ${SEAM * 2}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polyline
          points={points
            .map(([x, y]) => `${x},${(SEAM + y).toFixed(1)}`)
            .join(" ")}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className={styles.layerText}>
        <h2 className={styles.h2}>
          <span>{layer.title[0]}</span> <span>{layer.title[1]}</span>
        </h2>
        <p>{layer.text}</p>
        {!find && (
          <Signup
            className={styles.form}
            fieldClassName={styles.field}
            buttonClassName={styles.submit}
            messageClassName={styles.message}
          />
        )}
      </div>

      {find && (
        <div
          ref={(el) => register(find.id, el)}
          tabIndex={-1}
          className={styles.find}
          data-found={found ? true : undefined}
          data-taken={taken || undefined}
        >
          <Buried object={find.object} />
          <div className={styles.slip}>
            <p>{find.note}</p>
            <p className={styles.when}>{find.when}</p>
            {found ? (
              <button
                type="button"
                onClick={() => onRaise(find.id, found.question)}
              >
                Bring it up
              </button>
            ) : (
              find.link && (
                <button type="button" onClick={() => onDig(find.link!.to)}>
                  {find.link.label}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </section>
  );
}

/** The core sample: how far down you are, and a way to jump. */
function Core({ here }: { here: number }) {
  return (
    <nav className={styles.core} aria-label="Depth">
      <ol>
        {layers.map((layer, i) => (
          <li key={layer.id}>
            <a
              href={`#${layer.id}`}
              aria-current={here === i ? "location" : undefined}
              style={{ background: layer.color }}
            >
              <span>{layer.depth}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
