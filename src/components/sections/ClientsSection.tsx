import Image from "next/image";
import { useLocale } from "next-intl";
import { pick } from "@/lib/localize";
import type { Locale } from "@/types/content";
import type { ClientsContent } from "@/types/sections";
import { Container } from "../ui/Container";
import { Marquee } from "../ui/Marquee";
import { Reveal } from "../ui/Reveal";

export function ClientsSection({ content }: { content: ClientsContent }) {
  const locale = useLocale() as Locale;
  const items = content.clients.map((c) =>
    c.logo ? (
      <Image key={c.id} src={c.logo.src} alt={c.name} width={c.logo.width} height={c.logo.height}
        className="h-12 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
    ) : (
      <span key={c.id} className="font-display text-2xl font-semibold text-forest-800/70">{c.name}</span>
    ),
  );
  return (
    <section id="clients" className="bg-ivory py-16 text-ink">
      <Container>
        <Reveal>
          <h2 className="mb-10 font-display text-2xl font-semibold">{pick(content.title, locale)}</h2>
        </Reveal>
        <Marquee items={items} />
      </Container>
    </section>
  );
}
