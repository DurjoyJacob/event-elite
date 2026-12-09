"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { pick } from "@/lib/localize";
import type { Locale } from "@/types/content";
import type { EngagementContent } from "@/types/sections";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function EngagementSection({ content }: { content: EngagementContent }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("engagement");
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  return (
    <section id="models" className="scroll-mt-20 bg-sand py-24 text-ink sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading title={pick(content.title, locale)} subtitle={content.subtitle && pick(content.subtitle, locale)} />
        </Reveal>

        {/* One panel is always open. On desktop the open one widens beside its siblings; on mobile it stacks. */}
        <ul className="mt-12 flex flex-col gap-3 lg:min-h-[28rem] lg:flex-row">
          {content.models.map((m, i) => {
            const open = i === active;
            return (
              <li key={m.id} className={cn("overflow-hidden transition-[flex] duration-500", open ? "bg-forest-800 text-ivory lg:flex-[3]" : "border border-ink/25 lg:flex-1")}>
                <h3>
                  <button
                    type="button"
                    id={`model-tab-${m.id}`}
                    aria-expanded={open}
                    aria-controls={`model-panel-${m.id}`}
                    onClick={() => setActive(i)}
                    className="flex w-full items-start justify-between gap-4 p-6 text-start font-display text-2xl font-semibold"
                  >
                    {pick(m.name, locale)}
                    <svg aria-hidden viewBox="0 0 24 24" className="mt-1.5 size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d={open ? "M5 12h14" : "M12 5v14M5 12h14"} />
                    </svg>
                  </button>
                </h3>
                {open && (
                  <motion.div
                    id={`model-panel-${m.id}`}
                    role="region"
                    aria-labelledby={`model-tab-${m.id}`}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.15 }}
                    className="px-6 pb-8"
                  >
                    <div className="grid gap-8 sm:grid-cols-2">
                      <div>
                        <h4 className="text-sm opacity-70">{t("bestFor")}</h4>
                        <ul className="mt-3 space-y-1.5 text-lg">
                          {m.bestFor.map((b, j) => <li key={j}>{pick(b, locale)}</li>)}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm opacity-70">{t("deliverables")}</h4>
                        <ul className="mt-3 space-y-1.5 text-lg">
                          {m.deliverables.map((d, j) => <li key={j}>{pick(d, locale)}</li>)}
                        </ul>
                      </div>
                    </div>
                    <Button href={content.cta.href} className="mt-8">{pick(content.cta.label, locale)}</Button>
                  </motion.div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
