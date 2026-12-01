"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const designs = [
  { href: "/1", label: "1", name: "Field notes" },
  { href: "/2", label: "2", name: "Memory atlas" },
  { href: "/3", label: "3", name: "Sidekick" },
  { href: "/4", label: "4", name: "Quiet pages" },
  { href: "/5", label: "5", name: "Thought pop" },
];

export default function DesignSwitcher() {
  const pathname = usePathname();

  return (
    <nav className="design-switcher" aria-label="Switch landing page design">
      <span className="design-switcher__label">Design</span>
      <ol className="design-switcher__list">
        {designs.map((design) => {
          const active = pathname === design.href;
          return (
            <li key={design.href}>
              <Link
                href={design.href}
                className="design-switcher__link"
                aria-label={`Design ${design.label}: ${design.name}`}
                aria-current={active ? "page" : undefined}
                title={design.name}
              >
                {design.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}