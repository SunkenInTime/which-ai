export interface IterationMeta {
  id: number;
  path: string;
  code: string;
  name: string;
  direction: string;
  swatch: string;
  bgPreview: string;
  isDark: boolean;
}

export const ITERATIONS: readonly IterationMeta[] = [
  {
    id: 1,
    path: "/1",
    code: "01",
    name: "Archival Paper",
    direction: "Literary commonplace & slip-box",
    swatch: "#B84A32",
    bgPreview: "#F6F2EA",
    isDark: false,
  },
  {
    id: 2,
    path: "/2",
    code: "02",
    name: "Nocturnal Graph",
    direction: "Dark-mode constellation & ⌘K",
    swatch: "#E2A857",
    bgPreview: "#0B0C0E",
    isDark: true,
  },
  {
    id: 3,
    path: "/3",
    code: "03",
    name: "Swiss Signal",
    direction: "High-contrast modular poster grid",
    swatch: "#E8431A",
    bgPreview: "#FAFAF8",
    isDark: false,
  },
  {
    id: 4,
    path: "/4",
    code: "04",
    name: "Botanical Studio",
    direction: "Calm draggable spatial garden",
    swatch: "#2E593F",
    bgPreview: "#F7F9F5",
    isDark: false,
  },
  {
    id: 5,
    path: "/5",
    code: "05",
    name: "Terminal Monograph",
    direction: "Drafting blueprint & live Markdown",
    swatch: "#1B4FD6",
    bgPreview: "#F4F5F2",
    isDark: false,
  },
] as const;

export function getIterationByPath(pathname: string): IterationMeta {
  const match = ITERATIONS.find(
    (item) => pathname === item.path || pathname.startsWith(`${item.path}/`)
  );
  return match ?? ITERATIONS[0];
}
