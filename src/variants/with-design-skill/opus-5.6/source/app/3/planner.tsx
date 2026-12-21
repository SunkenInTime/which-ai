"use client";

import { useId, useMemo, useState } from "react";
import {
  findRoute,
  lines,
  roundedPath,
  station,
  stations,
  titleOf,
  type LineId,
  type Station,
} from "./network";
import styles from "./map.module.css";

const lineIds = Object.keys(lines) as LineId[];

export function Planner() {
  const [from, setFrom] = useState("sourdough");
  const [to, setTo] = useState("pitch");
  const route = useMemo(() => findRoute(from, to), [from, to]);
  const onRoute = new Set(route.flatMap((leg) => leg.stops));
  const routeKey = `${from}-${to}`;

  return (
    <section className={styles.hero}>
      <div className={styles.heroText}>
        <h1 className={styles.h1}>Every note is on the way to another one.</h1>
        <p className={styles.lede}>
          Mull is a note-taking app that works as a second brain. It reads what
          you save and draws the lines between, so one thought can take you to
          the next. Pick two and see.
        </p>

        <div className={styles.planner}>
          <NoteSelect label="From" value={from} onChange={setFrom} />
          <NoteSelect label="To" value={to} onChange={setTo} />
          <button
            type="button"
            className={styles.swap}
            aria-label="Swap start and end"
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M8 20V5M3.5 9.5 8 5l4.5 4.5M16 4v15m-4.5-4.5L16 19l4.5-4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
              />
            </svg>
          </button>
        </div>

        <div aria-live="polite" className={styles.itinerary}>
          {route.length === 0 ? (
            <p>You’re already there. Pick a different note to travel to.</p>
          ) : (
            <ol key={routeKey}>
              {route.map((leg, i) => {
                const stops = leg.stops.length - 1;
                const start = station(leg.stops[0]);
                return (
                  <li
                    key={leg.stops[0]}
                    style={{ "--line": lines[leg.line].color } as React.CSSProperties}
                  >
                    <p className={styles.stopName}>{titleOf(start.id)}</p>
                    {i > 0 && <p>{start.why}</p>}
                    <p className={styles.legName}>
                      {lines[leg.line].name} line, {stops}{" "}
                      {stops === 1 ? "stop" : "stops"}
                    </p>
                  </li>
                );
              })}
              <li className={styles.arrival}>
                <p className={styles.stopName}>{titleOf(to)}</p>
              </li>
            </ol>
          )}
        </div>
      </div>

      <svg
        className={styles.map}
        viewBox="-60 0 1120 900"
        aria-hidden="true"
      >
        <g className={styles.lines}>
          {lineIds.map((id) => (
            <path
              key={id}
              d={roundedPath(lines[id].path)}
              stroke={lines[id].color}
            />
          ))}
        </g>
        <g key={routeKey} className={styles.route}>
          {route.map((leg, i) => (
            <path
              key={leg.line + leg.stops[0]}
              d={roundedPath(leg.path)}
              stroke={lines[leg.line].color}
              pathLength={1}
              style={{ animationDelay: `${0.25 + i * 0.55}s` }}
            />
          ))}
        </g>
        {stations.map((s) => (
          <StationMark
            key={s.id}
            station={s}
            active={onRoute.has(s.id)}
            end={s.id === from || s.id === to}
            onPick={() => setTo(s.id)}
          />
        ))}
      </svg>
    </section>
  );
}

function NoteSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (id: string) => void;
}) {
  const id = useId();
  return (
    <div className={styles.pick}>
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {lineIds.map((line) => (
          <optgroup key={line} label={`${lines[line].name} line`}>
            {stations
              .filter((s) => s.on[0] === line)
              .map((s) => (
                <option key={s.id} value={s.id}>
                  {titleOf(s.id)}
                </option>
              ))}
          </optgroup>
        ))}
      </select>
    </div>
  );
}

const LEADING = 21;

function StationMark({
  station: s,
  active,
  end,
  onPick,
}: {
  station: Station;
  active: boolean;
  end: boolean;
  onPick: () => void;
}) {
  const [x, y] = s.at;
  const [nx, ny] = s.nudge ?? [0, 0];
  const interchange = s.on.length > 1;
  const gap = interchange ? 24 : 18;
  const block = (s.title.length - 1) * LEADING;
  const anchor = {
    right: { x: gap, y: 6 - block / 2, align: "start" as const },
    left: { x: -gap, y: 6 - block / 2, align: "end" as const },
    above: { x: 0, y: -gap - block, align: "middle" as const },
    below: { x: 0, y: gap + 14, align: "middle" as const },
  }[s.label];

  return (
    <g
      className={styles.station}
      data-active={active || undefined}
      data-end={end || undefined}
      data-label={s.label}
      transform={`translate(${x} ${y})`}
      onClick={onPick}
    >
      <circle r="30" className={styles.hit} />
      {interchange ? (
        <circle r="13" className={styles.interchange} />
      ) : (
        <circle r="5.5" className={styles.stop} />
      )}
      <text x={anchor.x + nx} y={anchor.y + ny} textAnchor={anchor.align}>
        {s.title.map((row, i) => (
          <tspan key={row} x={anchor.x + nx} dy={i ? LEADING : 0}>
            {row}
          </tspan>
        ))}
      </text>
    </g>
  );
}
