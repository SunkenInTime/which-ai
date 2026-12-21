import type { Find } from "./layers";

/** Things found in the ground. Outline and one flat fill, like a field sketch. */
export function Buried({ object }: { object: Find["object"] }) {
  return (
    <svg
      viewBox="0 0 120 120"
      width="120"
      height="120"
      aria-hidden="true"
      fill="#fff"
      stroke="#000"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {drawings[object]}
    </svg>
  );
}

const drawings = {
  key: (
    <g transform="rotate(-32 60 60)">
      <path d="M50 53h58v14h-8v12h-11V67h-9v9H70v-9H50z" />
      <circle cx="33" cy="60" r="24" />
      <circle cx="27" cy="60" r="8" />
    </g>
  ),
  goggles: (
    <g transform="rotate(10 60 60)">
      <path
        d="M10 52C2 40 14 26 32 30M110 52c8-12-4-26-22-22"
        fill="none"
        strokeWidth="6"
      />
      <path d="M53 57c4-5 10-5 14 0v8c-4-5-10-5-14 0z" />
      <path d="M8 58c0-14 12-18 26-17s21 8 20 20-10 22-24 21S8 72 8 58z" />
      <path d="M112 58c0-14-12-18-26-17s-21 8-20 20 10 22 24 21 22-10 22-24z" />
      <path d="M20 56c2-5 7-6 12-5M78 57c2-5 7-6 12-5" fill="none" />
    </g>
  ),
  teaspoon: (
    <g transform="rotate(40 60 60)">
      <path d="M55 52h10l5 60c0 7-20 7-20 0z" />
      <path d="M60 2c15 0 22 15 22 29 0 15-9 24-22 24s-22-9-22-24C38 17 45 2 60 2z" />
      <path
        d="M60 11c9 0 13 10 13 20 0 9-5 15-13 15M50 26c3 1 6 4 6 8"
        fill="none"
      />
    </g>
  ),
  umbrella: (
    <g transform="rotate(-28 60 60)">
      <path
        d="M60 8v94c0 12-18 12-18 0"
        fill="none"
        strokeWidth="6"
      />
      <path d="M8 62C8 30 32 16 60 16s52 14 52 46c-8-8-20-8-26 0-6-8-20-8-26 0-6-8-20-8-26 0-6-8-18-8-26 0z" />
      <path d="M60 16C44 28 34 44 34 62M60 16c16 12 26 28 26 46M60 16v46" fill="none" />
    </g>
  ),
  shell: (
    <g transform="rotate(-8 60 60)">
      <path d="M48 96 38 110h44L72 96z" />
      <path d="M60 104C30 96 8 74 10 48 22 22 44 12 60 12s38 10 50 36c2 26-20 48-50 56z" />
      <path
        d="M60 100V14M54 99C44 72 36 44 36 20M66 99c10-27 18-55 18-79M50 97C32 76 20 54 17 36M70 97c18-21 30-43 33-61"
        fill="none"
      />
    </g>
  ),
  cup: (
    <g transform="rotate(14 60 60)">
      <path d="M86 46c22-6 28 24 2 32" fill="none" strokeWidth="9" />
      <path d="M86 46c22-6 28 24 2 32" fill="none" stroke="#fff" strokeWidth="2" />
      <path d="M16 34h74v30c0 20-12 34-37 34S16 84 16 64z" />
      <ellipse cx="53" cy="34" rx="37" ry="10" />
      <path d="M90 52 78 64l6 9-9 10" fill="none" />
    </g>
  ),
};
