"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { pick } from "@/lib/localize";
import { pillarTheme } from "@/lib/pillars";
import type { Locale } from "@/types/content";
import type { PortfolioContent } from "@/types/sections";
import { Container } from "../ui/Container";
import { Lightbox } from "../ui/Lightbox";
import { PillarFilter, type PillarFilterValue } from "../ui/PillarFilter";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function PortfolioSection({ content }: { content: PortfolioContent }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("portfolio");
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<PillarFilterValue>("all");
  const [open, setOpen] = useState<number | null>(null);

  const visible = filter === "all" ? content.items : content.items.filter((i) => i.pillar === filter);
  const viewerItems = visible.map((i) => ({
    id: i.id,
    caption: pick(i.caption, locale),
    src: i.image?.src,
    alt: i.image ? pick(i.image.alt, locale) : pick(i.caption, locale),
    bg: pillarTheme[i.pillar].bg,
    ink: pillarTheme[i.pillar].ink,
  }));

  return (
    <section id="work" className="scroll-mt-20 bg-ivory py-24 text-ink sm:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <SectionHeading title={pick(content.title, locale)} subtitle={content.subtitle && pick(content.subtitle, locale)} />
          </Reveal>
          <PillarFilter value={filter} onChange={(v) => { setFilter(v); setOpen(null); }} label={t("filterLabel")} allLabel={t("all")} />
        </div>

        <ul className="mt-12 grid auto-rows-[14rem] grid-cols-1 gap-3 sm:auto-rows-[16rem] sm:grid-cols-2 lg:grid-cols-3 [grid-auto-flow:dense]">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((item, i) => {
              const theme = pillarTheme[item.pillar];
              const caption = pick(item.caption, locale);
              return (
                <motion.li
                  key={item.id}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className={cn(item.featured && "sm:col-span-2 sm:row-span-2")}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label={t("open", { caption })}
                    className="group relative block size-full overflow-hidden text-start"
                    style={{ backgroundColor: theme.bg, color: theme.ink }}
                  >
                    {item.image ? (
                      <Image src={item.image.src} alt="" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                      <svg aria-hidden viewBox="0 0 600 600" fill="none" stroke="currentColor" strokeWidth="1" className="absolute -end-24 -top-24 size-80 opacity-25">
                        <circle cx="300" cy="300" r="290" /><circle cx="300" cy="300" r="200" /><circle cx="300" cy="300" r="110" />
                      </svg>
                    )}
                    <span className={cn("absolute inset-x-0 bottom-0 p-5 font-display text-xl font-semibold", item.image && "bg-black/55 text-ivory")}>{caption}</span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </Container>

      <Lightbox
        items={viewerItems}
        index={open}
        onIndexChange={setOpen}
        onClose={() => setOpen(null)}
        labels={{ close: t("close"), prev: t("prev"), next: t("next") }}
      />
    </section>
  );
}
