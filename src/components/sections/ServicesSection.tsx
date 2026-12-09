"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { pick } from "@/lib/localize";
import { pillarTheme } from "@/lib/pillars";
import type { Locale } from "@/types/content";
import type { ServicesContent } from "@/types/sections";
import { Container } from "../ui/Container";
import { PillarFilter, type PillarFilterValue } from "../ui/PillarFilter";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function ServicesSection({ content }: { content: ServicesContent }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("services");
  const tp = useTranslations("pillars");
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<PillarFilterValue>("all");

  const visible = filter === "all" ? content.divisions : content.divisions.filter((d) => d.pillars.includes(filter));

  return (
    <section id="services" className="scroll-mt-20 bg-ivory py-24 text-ink sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHeading title={pick(content.title, locale)} subtitle={content.subtitle && pick(content.subtitle, locale)} />
          </Reveal>
          <PillarFilter value={filter} onChange={setFilter} label={t("filterLabel")} allLabel={t("all")} className="mt-10" />
        </div>

        <ul>
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((d) => (
              <motion.li
                key={d.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.35 }}
                className={cn("border-t border-ink/15 border-s-4 py-8 ps-5", d.flagship ? "border-s-marigold" : "border-s-transparent")}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h3 className="font-display text-2xl font-semibold sm:text-3xl">{pick(d.title, locale)}</h3>
                  <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    {d.flagship && <li className="font-semibold">{t("flagship")}</li>}
                    {d.pillars.map((p) => (
                      <li key={p} className="flex items-center gap-1.5 opacity-80">
                        <span aria-hidden className="size-2.5 rounded-full" style={{ backgroundColor: pillarTheme[p].bg }} />
                        {tp(p)}
                      </li>
                    ))}
                  </ul>
                </div>
                {d.summary && <p className="mt-2 opacity-80">{pick(d.summary, locale)}</p>}
                <ul className="mt-5 gap-x-10 sm:columns-2">
                  {d.items.map((item, i) => (
                    <li key={i} className="break-inside-avoid py-1 opacity-85">
                      {pick(item, locale)}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </Container>
    </section>
  );
}
