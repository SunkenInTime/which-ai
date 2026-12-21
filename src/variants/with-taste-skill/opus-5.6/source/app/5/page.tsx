import type { Metadata } from "next";
import Mind from "./Mind";

export const metadata: Metadata = { title: "Mull 5: A brain of words" };

export default function Page() {
  return (
    <div>
      <Mind />
    </div>
  );
}
