import { cn } from "@/lib/cn";

/** Text wordmark until the final logo SVG is supplied. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span className="font-display text-2xl font-extrabold tracking-tight">ELITE</span>
      <span className="text-[0.6rem] tracking-[0.42em] opacity-80">EXPERTISE</span>
    </span>
  );
}
