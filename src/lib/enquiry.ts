import { z } from "zod";

/** Error messages are translation codes under form.errors, so one schema serves both languages. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "required"),
  phone: z.string().trim().regex(/^\+?[0-9][0-9\s-]{6,17}$/, "phone"),
  email: z.string().trim().email("email").or(z.literal("")),
  eventType: z.string().min(1, "required"),
  eventDate: z.string().optional(),
  message: z.string().trim().max(2000, "tooLong").optional(),
});
export type EnquiryInput = z.infer<typeof enquirySchema>;

/** Visitors may type Bangla digits; the API and validator expect ASCII digits. */
export const normalizeDigits = (s: string) => s.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
