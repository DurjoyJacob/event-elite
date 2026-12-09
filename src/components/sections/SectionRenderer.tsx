import type { ComponentType } from "react";
import type { Section } from "@/types/sections";
import { registry } from "./registry";

/** Renders visible sections in sortOrder. Unknown types (a newer API than this build) are skipped, not fatal. */
export function SectionRenderer({ sections }: { sections: Section[] }) {
  return (
    <>
      {[...sections]
        .filter((s) => s.isVisible)
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((s) => {
          // TypeScript cannot correlate a union's `type` with its `content` here; the Registry type guarantees it.
          const Component = registry[s.type] as ComponentType<{ content: unknown }> | undefined;
          if (!Component) {
            if (process.env.NODE_ENV !== "production") console.warn(`No component registered for section type "${s.type}"`);
            return null;
          }
          return <Component key={s.id} content={s.content} />;
        })}
    </>
  );
}
