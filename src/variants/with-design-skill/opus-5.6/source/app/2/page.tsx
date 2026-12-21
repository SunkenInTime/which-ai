import type { Metadata } from "next";
import { Sentence } from "./sentence";
import styles from "./sentence.module.css";

export const metadata: Metadata = { title: "Sentence" };

export default function Page() {
  return (
    <div className={styles.page}>
      <Sentence />
    </div>
  );
}
