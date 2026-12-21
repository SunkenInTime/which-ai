import type { Metadata } from "next";
import App from "./App";

export const metadata: Metadata = { title: "Mull 1: The app is the page" };

export default function Page() {
  return (
    <div>
      <App />
    </div>
  );
}
