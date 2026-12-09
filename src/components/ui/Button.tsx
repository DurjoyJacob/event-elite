import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-marigold text-ink hover:bg-gold",
  outline: "border border-current hover:bg-white/10",
  ghost: "hover:bg-white/10",
};
const sizes: Record<Size, string> = { md: "h-11 px-5 text-sm", lg: "h-14 px-8 text-base" };

type ButtonProps = { variant?: Variant; size?: Size; href?: string } & Omit<React.ComponentProps<"button">, "ref">;

export function Button({ variant = "primary", size = "md", href, className, children, ...rest }: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200",
    variants[variant],
    sizes[size],
    className,
  );
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
