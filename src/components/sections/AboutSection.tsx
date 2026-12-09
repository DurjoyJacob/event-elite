import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/cn";
import { pick } from "@/lib/localize";
import type { Locale } from "@/types/content";
import type { AboutContent } from "@/types/sections";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function AboutSection({ content }: { content: AboutContent }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("about");

  return (
    <section id="about" className="scroll-mt-20 bg-ivory py-24 text-ink sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading title={pick(content.title, locale)} />
            <blockquote className="mt-8 border-s-4 border-marigold ps-6 font-display text-2xl font-medium leading-snug sm:text-3xl">
              {pick(content.philosophy, locale)}
            </blockquote>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed">
            {content.paragraphs.map((p, i) => <p key={i}>{pick(p, locale)}</p>)}
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          <div className="bg-forest-800 p-8 text-ivory sm:p-10">
            <h3 className="font-display text-2xl font-semibold">{t("vision")}</h3>
            <p className="mt-4 text-lg leading-relaxed opacity-90">{pick(content.vision, locale)}</p>
          </div>
          <div className="bg-marigold p-8 text-ink sm:p-10">
            <h3 className="font-display text-2xl font-semibold">{t("mission")}</h3>
            <p className="mt-4 text-lg leading-relaxed">{pick(content.mission, locale)}</p>
          </div>
        </div>

        <Reveal className="mt-20">
          <h3 className="font-display text-3xl font-semibold">{pick(content.organization.title, locale)}</h3>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {content.organization.groups.map((g, i) => (
              <li key={g.id} className={cn("border-t-4 pt-5", i === 1 ? "border-marigold" : "border-forest-800")}>
                <h4 className="font-display text-xl font-semibold">{pick(g.name, locale)}</h4>
                <p className="mt-2 leading-relaxed opacity-85">{pick(g.description, locale)}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
