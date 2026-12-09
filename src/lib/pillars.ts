import type { Pillar } from "@/types/content";

/** Hex values (not CSS vars) because Framer Motion animates the section colour between slides. */
export const pillarTheme = {
  corporate: { bg: "#0D3B2E", ink: "#F7F4EC" },
  social: { bg: "#3B1470", ink: "#F7F4EC" },
  public: { bg: "#E8931A", ink: "#14201B" },
} as const satisfies Record<Pillar, { bg: string; ink: string }>;
