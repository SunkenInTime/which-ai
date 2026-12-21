import type { Metadata } from "next";
import Table from "./Table";

export const metadata: Metadata = { title: "Mull 3: Slips on a table" };

export default function Page() {
  return (
    <div>
      <Table />
    </div>
  );
}
