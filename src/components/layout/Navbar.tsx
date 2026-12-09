"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { Wordmark } from "../ui/Wordmark";
import { LanguageSwitcher } from "./LanguageSwitcher";

const items = [
  { key: "services", href: "/#services" },
  { key: "work", href: "/#work" },
  { key: "about", href: "/#about" },
  { key: "contact", href: "/#contact" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 text-ivory transition-colors duration-300", solid || open ? "bg-forest-900/95 backdrop-blur" : "bg-transparent")}>
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" aria-label="Elite Expertise">
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {items.map(({ key, href }) => (
            <Link key={key} href={href} className="text-sm font-medium opacity-85 transition-opacity hover:opacity-100">
              {t(key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher />
          <Button href="/#contact">{t("quote")}</Button>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full hover:bg-white/10 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t("close") : t("open")}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-6">
            <span className={cn("absolute inset-x-0 h-0.5 bg-current transition-all", open ? "top-1.5 rotate-45" : "top-0")} />
            <span className={cn("absolute inset-x-0 h-0.5 bg-current transition-all", open ? "top-1.5 -rotate-45" : "bottom-0")} />
          </span>
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden lg:hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Container className="flex flex-col gap-1 pb-6">
              {items.map(({ key, href }) => (
                <Link key={key} href={href} onClick={() => setOpen(false)} className="py-3 text-lg font-medium">
                  {t(key)}
                </Link>
              ))}
              <div className="mt-4 flex items-center justify-between gap-4">
                <LanguageSwitcher />
                <Button href="/#contact" onClick={() => setOpen(false)}>
                  {t("quote")}
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
