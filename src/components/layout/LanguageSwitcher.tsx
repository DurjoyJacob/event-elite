"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("lang");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div role="group" aria-label={t("label")} className={cn("inline-flex rounded-full border border-white/25 p-0.5 text-sm", className)}>
      {routing.locales.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={code === locale}
          onClick={() => router.replace(pathname, { locale: code })}
          className={cn("rounded-full px-3 py-1 font-medium transition-colors", code === locale ? "bg-marigold text-ink" : "hover:bg-white/10")}
        >
          {t(code)}
        </button>
      ))}
    </div>
  );
}
