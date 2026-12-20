import type { Metadata } from "next";
import { Iteration2 } from "@/variants/without-design-skill/gemini-helium/source/components/iterations/Iteration2";

export const metadata: Metadata = {
  title: "Cairn — Nocturnal Graph (2/5)",
  description:
    "Iteration 2: Obsidian dark-mode knowledge graph instrument with live ⌘K command palette.",
};

export default function Page2() {
  return <Iteration2 />;
}
