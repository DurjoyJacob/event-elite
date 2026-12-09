"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { pick } from "@/lib/localize";
import { ease } from "@/lib/motion";
import { pillarTheme } from "@/lib/pillars";
import { cn } from "@/lib/cn";
import type { Locale } from "@/types/content";
import type { HeroContent } from "@/types/sections";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";

export function HeroSection({ content }: { content: HeroContent }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("hero");
  const reduce = useReducedMotion();
  const { slides, autoplaySeconds, primaryCta, secondaryCta } = content;

  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [engaged, setEngaged] = useState(false); // pointer or keyboard focus inside the hero
  const playing = !userPaused && !engaged && !reduce && slides.length > 1;

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % slides.length), autoplaySeconds * 1000);
    return () => clearTimeout(id);
  }, [playing, index, slides.length, autoplaySeconds]);

  const slide = slides[index];
  if (!slide) return null;
  const theme = pillarTheme[slide.pillar];

  return (
    <motion.section
      id="top"
      data-pillar={slide.pillar}
      className="relative flex min-h-svh flex-col overflow-hidden"
      animate={{ backgroundColor: theme.bg, color: theme.ink }}
      initial={false}
      transition={{ duration: reduce ? 0 : 0.9, ease }}
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
    >
      {/* Stage rings echo the thin circles on the company profile cover. */}
      <svg aria-hidden viewBox="0 0 600 600" fill="none" stroke="currentColor" strokeWidth="1"
        className="pointer-events-none absolute -right-48 top-1/2 size-[46rem] -translate-y-1/2 text-gold opacity-50">
        <circle cx="300" cy="300" r="290" /><circle cx="300" cy="300" r="210" /><circle cx="300" cy="300" r="130" />
      </svg>

      {slide.image && (
        <div className="absolute inset-y-0 right-0 hidden w-2/5 lg:block">
          <Image src={slide.image.src} alt={pick(slide.image.alt, locale)} fill sizes="40vw" priority={index === 0} className="object-cover" />
        </div>
      )}

      <Container className="relative flex flex-1 items-center pb-12 pt-32">
        <div role="tabpanel" id="hero-panel" aria-live={playing ? "off" : "polite"} className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -20 }}
              transition={{ duration: 0.55, ease }}
            >
              <h1 className="font-display text-4xl font-semibold leading-[1.15] sm:text-6xl lg:text-7xl">{pick(slide.headline, locale)}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed opacity-85 sm:text-xl">{pick(slide.body, locale)}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button
              href={primaryCta.href}
              size="lg"
              className={cn(slide.pillar === "public" && "bg-forest-800 text-ivory hover:bg-forest-900")}
            >
              {pick(primaryCta.label, locale)}
            </Button>
            {secondaryCta && (
              <Button href={secondaryCta.href} size="lg" variant="outline">
                {pick(secondaryCta.label, locale)}
              </Button>
            )}
          </div>
        </div>
      </Container>

      <div className="relative border-t border-current/20">
        <Container className="flex items-stretch">
          <div role="tablist" aria-label={t("tabs")} className="flex flex-1">
            {slides.map((s, i) => {
              const active = i === index;
              return (
                <button
                  key={s.pillar}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-controls="hero-panel"
                  onClick={() => setIndex(i)}
                  className={cn("relative flex-1 py-5 text-start font-display text-lg font-semibold transition-opacity sm:text-xl", active ? "opacity-100" : "opacity-55 hover:opacity-90")}
                >
                  {pick(s.label, locale)}
                  {active && (
                    <motion.span
                      key={`${index}-${playing}`}
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-0.5 origin-left bg-current"
                      initial={{ scaleX: playing ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: playing ? autoplaySeconds : 0, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          {slides.length > 1 && !reduce && (
            <button
              type="button"
              onClick={() => setUserPaused((v) => !v)}
              aria-label={userPaused ? t("play") : t("pause")}
              className="grid w-14 place-items-center hover:opacity-80"
            >
              <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor">
                {userPaused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
              </svg>
            </button>
          )}
        </Container>
      </div>
    </motion.section>
  );
}
