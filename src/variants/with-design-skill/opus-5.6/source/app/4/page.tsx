import type { Metadata } from "next";
import styles from "./house.module.css";
import { Walk } from "./walk";

export const metadata: Metadata = { title: "House" };

export default function Page() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.logo}>Mull</span>
        <a href="#start" className={styles.headerCta}>
          Start your first note
        </a>
      </header>
      <main>
        <Walk />
      </main>
    </div>
  );
}
