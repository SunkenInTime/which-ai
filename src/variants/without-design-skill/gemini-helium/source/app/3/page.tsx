import type { Metadata } from "next";
import { Iteration3 } from "@/variants/without-design-skill/gemini-helium/source/components/iterations/Iteration3";

export const metadata: Metadata = {
  title: "Cairn — Swiss Signal (3/5)",
  description:
    "Iteration 3: High-contrast neo-modernist Swiss grid landing page for Cairn.",
};

export default function Page3() {
  return <Iteration3 />;
}
