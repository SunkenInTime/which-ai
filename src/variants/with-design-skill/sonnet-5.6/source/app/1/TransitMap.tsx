"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  findRoute,
  lines,
  linesAt,
  stations,
  type LineId,
  type Point,
  type Station,
  type StationId,
} from "./map-data";
import styles from "./page.module.css";

const ids = Object.keys(stations) as StationId[];
const byName = [...ids].sort((a, b) => stations[a].name.localeCompare(stations[b].name));
const lineById = Object.fromEntries(lines.map((l) => [l.id, l]));

const d = (points: Point[]) => points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");

function labelProps({ x, y, side }: Station) {
  const at = {
    above: [0, -20, "middle"],
    below: [0, 32, "middle"],
    right: [18, 5, "start"],
    upperLeft: [-14, -18, "end"],
    upperRight: [14, -18, "start"],
    lowerLeft: [-14, 30, "end"],
    lowerRight: [14, 30, "start"],
  } as const;
  const [dx, dy, anchor] = at[side];
  return { x: x + dx, y: y + dy, textAnchor: anchor };
}

export function TransitMap() {
  const [from, setFrom] = useState<StationId>("deepwork");
  const [to, setTo] = useState<StationId>("naps");
  const [only, setOnly] = useState<LineId | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  const route = useMemo(() => findRoute(from, to), [from, to]);
  const onRoute = useMemo(() => new Set<StationId>([from, ...route.map((leg) => leg.to)]), [from, route]);

  // On narrow screens the map scrolls sideways; keep the route in view.
  useEffect(() => {
    const el = scroller.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const xs = [...onRoute].map((id) => stations[id].x);
    const middle = (Math.min(...xs) + Math.max(...xs)) / 2;
    el.scrollLeft = (middle / 1200) * el.scrollWidth - el.clientWidth / 2;
  }, [onRoute]);

  function goTo(id: StationId) {
    setOnly(null);
    if (id === to) return;
    if (id === from) setFrom(to);
    setTo(id);
  }

  const changes = route.filter((leg, i) => i > 0 && route[i - 1].line !== leg.line).length;

  return (
    <div className={styles.planner}>
      <div className={styles.key} role="group" aria-label="Show one line">
        {lines.map((line) => (
          <button
            key={line.id}
            type="button"
            className={styles.keyItem}
            aria-pressed={only === line.id}
            onClick={() => setOnly(only === line.id ? null : line.id)}
          >
            <span className={styles.swatch} style={{ background: line.color }} />
            {line.name}
          </button>
        ))}
        <p className={styles.keyHint}>
          Select any stop on the map to travel there.
          <span className={styles.swipe}> Swipe to see the whole map.</span>
        </p>
      </div>

      <div className={styles.mapScroll} ref={scroller}>
        <svg className={styles.map} viewBox="0 26 1200 532" role="group" aria-label="Map of linked notes">
          {lines.map((line) => (
            <path
              key={line.id}
              d={d(line.path.map((p) => (typeof p === "string" ? [stations[p].x, stations[p].y] : p)))}
              fill="none"
              stroke={line.color}
              strokeWidth={9}
              strokeLinejoin="round"
              strokeLinecap="round"
              opacity={only ? (only === line.id ? 1 : 0.12) : 0.22}
              className={styles.track}
            />
          ))}

          {!only && (
            <g key={`${from}-${to}`}>
              {route.map((leg, i) => (
                <path
                  key={i}
                  d={d(leg.points)}
                  pathLength={1}
                  fill="none"
                  stroke={lineById[leg.line].color}
                  strokeWidth={11}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  className={styles.leg}
                  style={{ animationDelay: `${i * 0.22}s` }}
                />
              ))}
            </g>
          )}

          {ids.map((id) => {
            const station: Station = stations[id];
            const here = linesAt(id);
            const lit = only ? here.some((l) => l.id === only) : onRoute.has(id);
            const interchange = here.length > 1;
            const end = !only && (id === from || id === to);
            return (
              <g
                key={id}
                className={styles.station}
                data-lit={lit}
                role="button"
                tabIndex={0}
                aria-label={`Route to ${station.name}`}
                aria-pressed={id === to}
                onClick={() => goTo(id)}
                onKeyDown={(event) => {
                  if (event.key !== "Enter" && event.key !== " ") return;
                  event.preventDefault();
                  goTo(id);
                }}
              >
                <circle cx={station.x} cy={station.y} r={22} fill="transparent" />
                <circle
                  className={styles.dot}
                  cx={station.x}
                  cy={station.y}
                  r={interchange || end ? 11 : 7}
                  stroke={interchange || end ? "#0a1a4f" : here[0].color}
                  strokeWidth={end ? 7 : 4}
                />
                <text className={styles.label} {...labelProps(station)}>
                  {station.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className={styles.journey}>
        <div className={styles.pickers}>
          <label>
            <span>From</span>
            <select value={from} onChange={(e) => { setOnly(null); setFrom(e.target.value as StationId); }}>
              {byName.map((id) => (
                <option key={id} value={id}>{stations[id].name}</option>
              ))}
            </select>
          </label>
          <label>
            <span>To</span>
            <select value={to} onChange={(e) => { setOnly(null); setTo(e.target.value as StationId); }}>
              {byName.map((id) => (
                <option key={id} value={id}>{stations[id].name}</option>
              ))}
            </select>
          </label>
          <p className={styles.summary} aria-live="polite">
            {route.length === 0
              ? "You’re already there."
              : `${route.length} ${route.length === 1 ? "stop" : "stops"}, ${
                  changes === 0 ? "no changes" : changes === 1 ? "1 change" : `${changes} changes`
                }`}
          </p>
        </div>

        <ol className={styles.stops}>
          <li style={{ "--line": route[0] ? lineById[route[0].line].color : "#0a1a4f" } as React.CSSProperties}>
            {stations[from].name}
          </li>
          {route.map((leg, i) => {
            const next = route[i + 1];
            const color = lineById[(next ?? leg).line].color;
            return (
              <li key={leg.to} style={{ "--line": color } as React.CSSProperties}>
                {stations[leg.to].name}
                {next && next.line !== leg.line && <small>Change to the {lineById[next.line].name} line</small>}
              </li>
            );
          })}
        </ol>

        <article className={styles.note}>
          <h2>{stations[to].name}</h2>
          <p>{stations[to].note}</p>
        </article>
      </div>
    </div>
  );
}
