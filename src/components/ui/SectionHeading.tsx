import { cn } from "@/lib/cn";

type Props = { title: string; subtitle?: string; align?: "left" | "center"; className?: string; as?: "h1" | "h2" };

export function SectionHeading({ title, subtitle, align = "left", className, as: Tag = "h2" }: Props) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <Tag className="font-display text-4xl font-semibold leading-tight sm:text-5xl">{title}</Tag>
      {subtitle && <p className="mt-4 text-lg leading-relaxed opacity-80">{subtitle}</p>}
    </div>
  );
}
