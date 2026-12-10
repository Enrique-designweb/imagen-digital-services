"use server";

import { contactSchema } from "@/lib/contact-schema";

export type ContactResult =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };

export async function submitContact(
  _prevState: ContactResult | null,
  formData: FormData
): Promise<ContactResult | null> {
  const honeypot = formData.get("companyWebsite");
  if (typeof honeypot === "string" && honeypot.length > 0) {
    return { ok: true };
  }

  const raw = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    company: formData.get("company") ?? undefined,
    service: formData.get("service"),
    budget: formData.get("budget"),
    message: formData.get("message"),
  };

  const result = contactSchema.safeParse(raw);

  if (!result.success) {
    const fieldErrors: Record<string, string> = {};
    for (const [field, messages] of Object.entries(
      result.error.flatten().fieldErrors
    )) {
      if (messages && messages.length > 0) {
        fieldErrors[field] = messages[0];
      }
    }
    return { ok: false, message: "Something went wrong. Try again.", fieldErrors };
  }

  return { ok: true };
}
