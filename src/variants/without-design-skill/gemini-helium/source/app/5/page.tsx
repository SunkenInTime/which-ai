import type { Metadata } from "next";
import { Iteration5 } from "@/variants/without-design-skill/gemini-helium/source/components/iterations/Iteration5";

export const metadata: Metadata = {
  title: "Cairn — Terminal Monograph (5/5)",
  description:
    "Iteration 5: Architectural blueprint & live Markdown monograph landing page for Cairn.",
};

export default function Page5() {
  return <Iteration5 />;
}
