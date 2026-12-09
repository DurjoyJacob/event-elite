"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { pick } from "@/lib/localize";
import type { Locale } from "@/types/content";
import type { WhyUsContent } from "@/types/sections";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function WhyUsSection({ content }: { content: WhyUsContent }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("why");
  const reduce = useReducedMotion();
  const { pairs } = content;
  const [index, setIndex] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  const active = pairs[index];
  if (!active) return null;

  // Roving tabindex: arrows, Home and End move between challenges, as the tabs pattern expects.
  const onKeyDown = (e: React.KeyboardEvent) => {
    const n = pairs.length;
    let next = index;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (index + 1) % n;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (index - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="why" className="scroll-mt-20 bg-forest-800 py-24 text-ivory sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading title={pick(content.title, locale)} subtitle={content.subtitle && pick(content.subtitle, locale)} />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div role="tablist" aria-label={t("listLabel")} aria-orientation="vertical" onKeyDown={onKeyDown}>
            <p className="mb-4 text-sm opacity-70">{t("problem")}</p>
            {pairs.map((p, i) => {
              const selected = i === index;
              return (
                <button
                  key={p.id}
                  ref={(el) => { tabs.current[i] = el; }}
                  id={`why-tab-${p.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="why-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "block w-full border-t border-ivory/20 border-s-4 py-5 ps-5 text-start text-lg leading-relaxed transition-all sm:text-xl",
                    selected ? "border-s-marigold opacity-100" : "border-s-transparent opacity-55 hover:opacity-90",
                  )}
                >
                  {pick(p.challenge, locale)}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id="why-panel"
            aria-labelledby={`why-tab-${active.id}`}
            className="relative flex min-h-72 flex-col justify-center overflow-hidden border border-gold/50 bg-forest-900 p-8 sm:p-12"
          >
            <svg aria-hidden viewBox="0 0 600 600" fill="none" stroke="currentColor" strokeWidth="1" className="pointer-events-none absolute -bottom-40 -end-40 size-96 text-gold opacity-40">
              <circle cx="300" cy="300" r="290" /><circle cx="300" cy="300" r="200" /><circle cx="300" cy="300" r="110" />
            </svg>
            <p className="relative text-sm text-marigold">{t("advantage")}</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={active.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative mt-4 font-display text-3xl font-semibold leading-snug sm:text-4xl"
              >
                {pick(active.advantage, locale)}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
