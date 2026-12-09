import { cn } from "@/lib/cn";

export const inputClass =
  "w-full border border-ink/30 bg-white px-4 py-3 text-base text-ink placeholder:text-ink/40 aria-[invalid=true]:border-red-700";

type Props = { id: string; label: string; error?: string; className?: string; children: React.ReactNode };

/** Label, control and error message wired together. The control must set id, aria-invalid and aria-describedby={`${id}-error`}. */
export function Field({ id, label, error, className, children }: Props) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="text-sm text-red-700">{error}</p>}
    </div>
  );
}
