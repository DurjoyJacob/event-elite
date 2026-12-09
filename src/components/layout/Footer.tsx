import { getTranslations } from "next-intl/server";
import { Container } from "../ui/Container";
import { Wordmark } from "../ui/Wordmark";

// Temporary: these move to the admin-managed site settings in the backend step.
const contact = { phone: "+880 140103 1722", email: "eliteexpertisebd@gmail.com", web: "www.eliteexpertisebd.com" };

export async function Footer() {
  const t = await getTranslations();
  return (
    <footer id="footer" className="bg-forest-900 py-16 text-ivory">
      <Container className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <Wordmark />
          <p className="mt-6 max-w-md leading-relaxed opacity-80">{t("footer.blurb")}</p>
        </div>
        <address className="not-italic">
          <h2 className="font-display text-xl font-semibold">{t("nav.contact")}</h2>
          <ul className="mt-4 space-y-2 opacity-90">
            <li><a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:text-marigold">{contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`} className="hover:text-marigold">{contact.email}</a></li>
            <li><a href={`https://${contact.web}`} className="hover:text-marigold">{contact.web}</a></li>
          </ul>
        </address>
      </Container>
      <Container className="mt-12 flex flex-wrap justify-between gap-2 border-t border-white/15 pt-6 text-sm opacity-70">
        <span>© {new Date().getFullYear()} Elite Expertise. {t("footer.rights")}</span>
        <span>{t("footer.tagline")}</span>
      </Container>
    </footer>
  );
}
