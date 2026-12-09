import type { LocalizedText, Pillar, SectionBase } from "./content";

export interface Cta {
  label: LocalizedText;
  href: string;
}

export interface HeroSlide {
  pillar: Pillar;
  label: LocalizedText;
  headline: LocalizedText;
  body: LocalizedText;
  /** Optional photo from the admin media library. Without one, the slide shows the stage-ring motif only. */
  image?: { src: string; alt: LocalizedText };
}

export interface HeroContent {
  slides: HeroSlide[];
  primaryCta: Cta;
  secondaryCta?: Cta;
  autoplaySeconds: number;
}

export type HeroSectionData = SectionBase<"hero", HeroContent>;

export interface ServiceDivision {
  id: string;
  title: LocalizedText;
  summary?: LocalizedText;
  items: LocalizedText[];
  /** Which kinds of event this division serves; drives the filter. */
  pillars: Pillar[];
  flagship?: boolean;
}

export interface ServicesContent {
  title: LocalizedText;
  subtitle?: LocalizedText;
  divisions: ServiceDivision[];
}

export type ServicesSectionData = SectionBase<"services", ServicesContent>;

export interface WhyUsPair {
  id: string;
  challenge: LocalizedText;
  advantage: LocalizedText;
}

export interface WhyUsContent {
  title: LocalizedText;
  subtitle?: LocalizedText;
  pairs: WhyUsPair[];
}

export type WhyUsSectionData = SectionBase<"whyUs", WhyUsContent>;

export interface PortfolioItem {
  id: string;
  caption: LocalizedText;
  pillar: Pillar;
  /** Photo from the media library. Without one, the tile shows the pillar colour and caption. */
  image?: { src: string; alt: LocalizedText };
  featured?: boolean;
}

export interface PortfolioContent {
  title: LocalizedText;
  subtitle?: LocalizedText;
  items: PortfolioItem[];
}

export type PortfolioSectionData = SectionBase<"portfolio", PortfolioContent>;

export interface EngagementModel {
  id: string;
  name: LocalizedText;
  bestFor: LocalizedText[];
  deliverables: LocalizedText[];
}

export interface EngagementContent {
  title: LocalizedText;
  subtitle?: LocalizedText;
  models: EngagementModel[];
  cta: Cta;
}

export type EngagementSectionData = SectionBase<"engagement", EngagementContent>;

export interface OrgGroup {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
}

export interface AboutContent {
  title: LocalizedText;
  philosophy: LocalizedText;
  paragraphs: LocalizedText[];
  vision: LocalizedText;
  mission: LocalizedText;
  organization: { title: LocalizedText; groups: OrgGroup[] };
}

export type AboutSectionData = SectionBase<"about", AboutContent>;

export interface ClientLogo {
  id: string;
  name: string;
  /** Logo from the media library; without one the organisation name is shown as text. */
  logo?: { src: string; width: number; height: number };
}

export interface ClientsContent {
  title: LocalizedText;
  clients: ClientLogo[];
}
export type ClientsSectionData = SectionBase<"clients", ClientsContent>;

export interface EventTypeOption {
  value: string;
  label: LocalizedText;
}

export interface ContactContent {
  title: LocalizedText;
  subtitle?: LocalizedText;
  options: LocalizedText[];
  eventTypes: EventTypeOption[];
  successTitle: LocalizedText;
  successBody: LocalizedText;
}
export type ContactSectionData = SectionBase<"contact", ContactContent>;

/** Every section type the site can render. Adding a type here forces a registry entry (see registry.tsx). */
export type Section =
  | HeroSectionData
  | ClientsSectionData
  | ServicesSectionData
  | WhyUsSectionData
  | PortfolioSectionData
  | EngagementSectionData
  | AboutSectionData
  | ContactSectionData;
export type SectionType = Section["type"];

/** A page as the API will return it: SEO plus an ordered list of sections. */
export interface PageData {
  slug: string;
  seo: { title: LocalizedText; description: LocalizedText };
  sections: Section[];
}
