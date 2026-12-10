---
paths:
  - "components/sections/Contact.tsx"
  - "lib/actions/**/*.ts"
  - "lib/contact-schema.ts"
---

# Contact form

Re-read the contact section of `security.md` before editing these files.

- Validate with zod on the server. Share one schema with the client.
- Do not send email. Do not claim a 24h reply.
- Success copy is exactly: `Received. We have not connected delivery yet.`
- No `innerHTML`. No logging of the message body. No new dependency.
- Honeypot field name: `companyWebsite`. If it is filled, return `{ ok: true }` without doing anything else, so bots are not told they were detected.
- WhatsApp and booking UI stay unrendered while those channel values are null.
