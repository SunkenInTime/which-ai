import type { Metadata } from "next";
import Fog from "./Fog";

export const metadata: Metadata = { title: "Mull 4: Notes in fog" };

export default function Page() {
  return (
    <div>
      <Fog />
    </div>
  );
}
