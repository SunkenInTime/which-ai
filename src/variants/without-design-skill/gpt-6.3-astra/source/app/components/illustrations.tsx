export function Buddy({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 44 44" aria-hidden>
      <path
        fill="currentColor"
        d="M9.6 8.3C11.4 1.1 19.7-.6 24 5.1 29.5-.4 38.1 3.8 36.1 12 44.7 12.2 46 23.4 38.6 26.6 44.4 33 36.8 41.8 29.8 37.7 27.1 45.4 16.4 44.2 15.5 37.1 9 42.6 0 35.8 5.4 28.4-2.4 26.7-1 15.9 5.8 15.7 3.9 12.6 6.5 8.9 9.6 8.3Z"
      />
      <g fill="white" transform="rotate(-8 22 22)">
        <ellipse cx="18" cy="21" rx="2.35" ry="5.2" />
        <ellipse cx="26.4" cy="21" rx="2.35" ry="5.2" />
      </g>
    </svg>
  );
}

export function Sun() {
  return (
    <svg className="sun" viewBox="0 0 50 50" fill="none" aria-hidden>
      <g stroke="#191715" strokeWidth="2.2" strokeLinecap="round">
        <path d="M25 2v4M14 5l2 4M34 9l2-4M42 15l3-2M45 25l3 .4M42 35l3 2M35 42l2 3M25 44v4M16 42l-2 3M9 35l-4 2M6 25H2M9 15l-4-2" />
        <path fill="#ffcf3f" d="M40 25c0 8.4-7 15-15 15s-15-6.2-15-15 6.5-15 15-15 15 6.5 15 15Z" />
        <path d="M20 27q4 7 10 0M22 20v3M28 20v3" />
      </g>
    </svg>
  );
}

export function Sketch({ kind }: { kind?: string }) {
  return (
    <svg
      className="sketch"
      viewBox="0 0 64 64"
      stroke="#20201d"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      aria-hidden
    >
      {kind === "ideas" ? (
        <>
          <path fill="#ffda53" d="M23 45c2-13-11-13-8-28C19 1 44 1 48 17c3 14-10 17-9 28z" />
          <path d="M23 46q9-2 16 0l-1 8-12 1z" fill="white" />
          <path d="M26 50l12-1M29 56q4 6 7-1" fill="#20201d" />
          <path d="M29 44c-1-9-2-19-6-18-5 2 5 11 11 3s-1-5-1 15M4 29l4-2M5 10l5 3M52 6l-3 4M54 20l6-1M51 34l5 4" />
        </>
      ) : kind === "books" ? (
        <>
          <path d="M30 22Q18 10 3 12l3 35q16-1 26 7 14-10 28-9l-1-33q-18 0-29 10Z" fill="#bfa7fa" />
          <path d="M31 50Q19 39 8 41L6 8q13-1 24 10Q47 5 55 8l1 32Q42 40 31 50Z" fill="#fffdf5" />
          <path d="m30 18 1 31M13 17l10 4M13 23l8 3M37 21l10-5M37 27l8-4" />
          <path d="m40 12 1 17 4-5 4 1-1-16Z" fill="#ff8a68" />
        </>
      ) : kind === "trip" ? (
        <>
          <path fill="#fffdf5" d="M4 25 60 6 41 55l-13-17-11 10 2-15Z" />
          <path d="M19 33 60 6 28 38M19 33l-2 15 11-10Z" fill="#9acaf4" />
          <path strokeDasharray="3 6" d="M2 58q13 0 16-8" />
        </>
      ) : (
        <>
          <rect x="10" y="8" width="44" height="50" rx="5" fill="white" />
          <path d="M22 7v7M42 7v7M19 25h24M19 34h21M19 43h12" />
        </>
      )}
    </svg>
  );
}
