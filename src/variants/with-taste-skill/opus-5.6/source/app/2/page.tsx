import type { Metadata } from "next";
import Open from "./Open";

export const metadata: Metadata = { title: "Mull 2: Open a sentence" };

export default function Page() {
  return (
    <div>
      <Open />
    </div>
  );
}
