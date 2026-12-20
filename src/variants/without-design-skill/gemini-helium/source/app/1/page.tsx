import type { Metadata } from "next";
import { Iteration1 } from "@/variants/without-design-skill/gemini-helium/source/components/iterations/Iteration1";

export const metadata: Metadata = {
  title: "Cairn — Archival Paper (1/5)",
  description:
    "Iteration 1: Warm editorial commonplace book landing page for Cairn.",
};

export default function Page1() {
  return <Iteration1 />;
}
