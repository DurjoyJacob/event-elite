import type { EnquiryInput } from "../enquiry";

/** Placeholder. The .NET integration step replaces this body with an Axios POST; the signature stays. */
export async function submitEnquiry(_input: EnquiryInput): Promise<{ ok: true }> {
  await new Promise((r) => setTimeout(r, 800));
  return { ok: true };
}
