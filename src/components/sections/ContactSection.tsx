"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { submitEnquiry } from "@/lib/api/enquiries";
import { enquirySchema, normalizeDigits } from "@/lib/enquiry";
import { pick } from "@/lib/localize";
import type { Locale } from "@/types/content";
import type { ContactContent } from "@/types/sections";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { Field, inputClass } from "../ui/Field";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const empty = { name: "", phone: "", email: "", eventType: "", eventDate: "", message: "", website: "" };
type Values = typeof empty;
type Status = "idle" | "submitting" | "success" | "error";

export function ContactSection({ content }: { content: ContactContent }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("form");
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const bind = (k: keyof Values) => ({
    id: `f-${k}`,
    name: k,
    value: values[k],
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `f-${k}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [k]: e.target.value })),
  });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (values.website) return setStatus("success"); // honeypot filled: pretend success, send nothing
    const parsed = enquirySchema.safeParse({ ...values, phone: normalizeDigits(values.phone) });
    if (!parsed.success) {
      const next: Partial<Record<keyof Values, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Values;
        next[key] ??= t(`errors.${issue.message}`);
      }
      setErrors(next);
      const first = Object.keys(next)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus("submitting");
    try {
      await submitEnquiry(parsed.data);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-forest-800 py-24 text-ivory sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <Reveal>
          <SectionHeading title={pick(content.title, locale)} subtitle={content.subtitle && pick(content.subtitle, locale)} />
          <ul className="mt-10 space-y-3 text-lg">
            {content.options.map((o, i) => (
              <li key={i} className="border-s-4 border-marigold ps-4">{pick(o, locale)}</li>
            ))}
          </ul>
        </Reveal>

        <div className="bg-ivory p-6 text-ink sm:p-10">
          {status === "success" ? (
            <div role="status" className="py-8">
              <h3 className="font-display text-3xl font-semibold">{pick(content.successTitle, locale)}</h3>
              <p className="mt-3 text-lg">{pick(content.successBody, locale)}</p>
              <Button className="mt-8 bg-forest-800 text-ivory hover:bg-forest-900" onClick={() => { setValues(empty); setStatus("idle"); }}>
                {t("again")}
              </Button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <Field id="f-name" label={t("name")} error={errors.name} className="sm:col-span-2">
                <input {...bind("name")} type="text" autoComplete="name" className={inputClass} />
              </Field>
              <Field id="f-phone" label={t("phone")} error={errors.phone}>
                <input {...bind("phone")} type="tel" autoComplete="tel" inputMode="tel" className={inputClass} />
              </Field>
              <Field id="f-email" label={t("email")} error={errors.email}>
                <input {...bind("email")} type="email" autoComplete="email" className={inputClass} />
              </Field>
              <Field id="f-eventType" label={t("eventType")} error={errors.eventType}>
                <select {...bind("eventType")} className={inputClass}>
                  <option value="">{t("choose")}</option>
                  {content.eventTypes.map((o) => <option key={o.value} value={o.value}>{pick(o.label, locale)}</option>)}
                </select>
              </Field>
              <Field id="f-eventDate" label={t("eventDate")} error={errors.eventDate}>
                <input {...bind("eventDate")} type="date" className={inputClass} />
              </Field>
              <Field id="f-message" label={t("message")} error={errors.message} className="sm:col-span-2">
                <textarea {...bind("message")} rows={4} className={inputClass} />
              </Field>

              {/* Honeypot: invisible to people, tempting to bots. */}
              <div aria-hidden className="absolute -start-[9999px]">
                <input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))} />
              </div>

              <div className="sm:col-span-2">
                {status === "error" && <p role="alert" className="mb-4 text-red-700">{t("failed")}</p>}
                <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full bg-forest-800 text-ivory hover:bg-forest-900 disabled:opacity-60 sm:w-auto">
                  {status === "submitting" ? t("sending") : t("submit")}
                </Button>
              </div>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
