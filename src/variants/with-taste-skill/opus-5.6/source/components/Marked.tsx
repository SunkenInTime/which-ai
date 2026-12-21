import { Fragment } from "react";
import { pieces } from "@/variants/with-taste-skill/opus-5.6/source/lib/engine";

/** Renders a note with its shared ideas wrapped in <mark>. */
export default function Marked({ text, only, className }: { text: string; only?: string[]; className?: string }) {
  return (
    <>
      {pieces(text, only).map((p, i) =>
        p.key ? <mark key={i} className={className}>{p.text}</mark> : <Fragment key={i}>{p.text}</Fragment>,
      )}
    </>
  );
}
