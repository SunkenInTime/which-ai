import type { Metadata } from "next";
import { Dig } from "./dig";
import styles from "./strata.module.css";

export const metadata: Metadata = { title: "Strata" };

export default function Page() {
  return (
    <main className={styles.page}>
      <Dig />
    </main>
  );
}
