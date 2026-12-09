import { cn } from "@/lib/cn";

type Props = { items: React.ReactNode[]; seconds?: number; className?: string };

/** Endless horizontal strip (client logos, names). Pauses on hover; static and scrollable for reduced motion. */
export function Marquee({ items, seconds = 40, className }: Props) {
  const copy = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-14 pr-14" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li key={i} className="shrink-0">
          {item}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cn("marquee overflow-hidden", className)} style={{ ["--marquee-duration" as string]: `${seconds}s` }}>
      <div className="marquee-track">
        {copy(false)}
        {copy(true)}
      </div>
    </div>
  );
}
