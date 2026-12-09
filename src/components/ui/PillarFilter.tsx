"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";
import { pillarTheme } from "@/lib/pillars";
import type { Pillar } from "@/types/content";

export type PillarFilterValue = "all" | Pillar;
const options: PillarFilterValue[] = ["all", "corporate", "social", "public"];

type Props = { value: PillarFilterValue; onChange: (v: PillarFilterValue) => void; label: string; allLabel: string; className?: string };

/** Toggle group for filtering any content by event type. The active choice takes the pillar colour. */
export function PillarFilter({ value, onChange, label, allLabel, className }: Props) {
  const tp = useTranslations("pillars");
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {options.map((o) => {
        const active = o === value;
        const theme = o === "all" ? { bg: "#14201B", ink: "#F7F4EC" } : pillarTheme[o];
        return (
          <button
            key={o}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o)}
            style={active ? { backgroundColor: theme.bg, color: theme.ink, borderColor: theme.bg } : undefined}
            className={cn("rounded-full border border-ink/25 px-5 py-2 text-sm font-semibold transition-colors", !active && "hover:border-ink/60")}
          >
            {o === "all" ? allLabel : tp(o)}
          </button>
        );
      })}
    </div>
  );
}
