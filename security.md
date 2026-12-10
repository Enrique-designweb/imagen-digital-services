# Security — imagen.digital

This is a public marketing site. Treat every visitor as untrusted. Treat every string in the repo as something that will be copied into HTML.

## Secrets

- No `.env` file in git. No API keys, webhook URLs, or inbox passwords in source, in `NEXT_PUBLIC_*`, or in comments.
- `NEXT_PUBLIC_` is visible in the browser. Do not put a mail provider secret there.
- If a phase needs a secret later (mail), read it only inside a Server Action from the process environment. Until that provider exists, do not pretend mail was sent.
- Do not print env values, request bodies, or validation payloads to `console.log`.

## Dependencies

Install only what `architecture.md` lists. Do not add a package "to be safe" (no DOMPurify until HTML input exists, and HTML input is forbidden; no helmet clone; no analytics SDK in these phases).

Do not run `npm audit fix --force`. Do not upgrade Next, React, or Tailwind past the ranges the scaffold installed unless the user asks.

## XSS and injection

- No `innerHTML`, `insertAdjacentHTML`, `dangerouslySetInnerHTML`, `eval`, `new Function`, or `document.write`.
- Text reveal splits a string into React text nodes. It does not build HTML.
- Content from `lib/content.ts` and from the contact form renders as text. Never pass it through a HTML parser.
- External links that open a new tab use `rel="noopener noreferrer"` and an explicit `target="_blank"`.
- Do not build a URL from form input. WhatsApp and booking links come from `lib/content.ts`. If the value is `null`, do not render the control. Do not invent a number.

## Contact form

- Validate on the server with zod, even if the client validates too. The client schema and the server schema share one module.
- The Server Action returns a small result: `{ ok: true }` or `{ ok: false, fieldErrors }`. No stack traces, no Zod internals dumped to the client.
- Generic failure copy. Do not echo the raw exception.
- Success copy must not promise a human reply, a 24h SLA, or that an email was delivered, until a mail provider is actually called. Allowed copy while delivery is unwired: "Received. We have not connected delivery yet."
- Do not store submissions in a database, a file, `localStorage`, or a third-party form SaaS in these phases.
- Do not log the message body.
- Honeypot field: a visually hidden input (`companyWebsite`) rejected when non-empty. That is the only bot control for now. No captcha vendor.
- Inputs have a real `<label htmlFor>`. Errors use `aria-invalid` and `aria-describedby`.

## Headers, CSP, and active content

- Do not add a Content-Security-Policy in these phases. A wrong policy breaks Next.js inline scripts and hydration. Ask the user before adding one.
- Do not add `middleware.ts`. Next.js 16 uses `proxy.ts`, and this site does not need one. Do not add `proxy.ts` unless a later phase has a real request-time rule.
- No third-party scripts: no analytics, chat widgets, tag managers, or font CDNs.

## Redirects and files

- No open redirect (`?next=`, user-supplied callback URLs).
- No file upload in the contact form.
- Images live in `public/` or are static imports. No remote image hosts, no `images.remotePatterns`, no hotlinked Unsplash.

## Privacy copy

Do not add Privacy Policy or Terms links until those routes exist and have real text. A link to a 404 is a defect, not a footer.

## If you are unsure

Leave the feature out and say what you refused. Do not ship a mocked secret, a mocked inbox, or a "it worked" state that did not happen on the server.
