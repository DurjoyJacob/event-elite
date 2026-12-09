import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { getPage } from "@/lib/api/pages";
import { pick } from "@/lib/localize";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const page = await getPage("home");
  if (!page) return {};
  return { title: pick(page.seo.title, locale as Locale), description: pick(page.seo.description, locale as Locale) };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = await getPage("home");
  if (!page) notFound();
  return (
    <main>
      <SectionRenderer sections={page.sections} />
    </main>
  );
}
