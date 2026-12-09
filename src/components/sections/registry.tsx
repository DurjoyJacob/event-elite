import type { ComponentType } from "react";
import type { Section } from "@/types/sections";
import { AboutSection } from "./AboutSection";
import { ClientsSection } from "./ClientsSection";
import { ContactSection } from "./ContactSection";
import { EngagementSection } from "./EngagementSection";
import { HeroSection } from "./HeroSection";
import { PortfolioSection } from "./PortfolioSection";
import { ServicesSection } from "./ServicesSection";
import { WhyUsSection } from "./WhyUsSection";

/** One entry per section type. Leave one out and TypeScript fails the build. */
type Registry = { [S in Section as S["type"]]: ComponentType<{ content: S["content"] }> };

export const registry: Registry = {
  hero: HeroSection,
  clients: ClientsSection,
  services: ServicesSection,
  whyUs: WhyUsSection,
  portfolio: PortfolioSection,
  engagement: EngagementSection,
  about: AboutSection,
  contact: ContactSection,
};
