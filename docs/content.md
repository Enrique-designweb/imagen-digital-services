# Content

Copy this into `lib/content.ts` when the phase that needs it says so. Do not rewrite wording, prices, names, or figures. Do not add items.

Icon fields are lucide names. There is no emoji in the UI.

## Brand

- Wordmark: `imagen.digital` (render `imagen` + `.digital` as `design.md` says)
- Tagline: `Websites, AI, and automations engineered for growth.`
- Email: `hello@imagendigital.com`
- `whatsappE164`: null
- `bookingUrl`: null

## Nav

Services `#services`, Work `#work`, Process `#process`, Pricing `#pricing`, Contact `#contact`.

CTA label: `Let's talk`

## Hero

- Status: `Available for new projects`
- h1 line 1: `We engineer`
- h1 line 2: `digital systems`
- h1 line 3: `that actually work.`
- The gradient is line 3 only.
- Subcopy: `Websites, AI, and automations built for measurable outcomes. No overhead. No guesswork. Just momentum.`
- Primary CTA: `Start a project` → `#contact`
- Secondary CTA: `See our work` → `#work`
- Tech label: `Built with`
- Tech items: `Next.js`, `React`, `Vercel`, `OpenAI`, `n8n`, `Tailwind`, `Framer`

## Marquee

Row 1, separator `◆`: Web Development, AI Integration, Business Automation, E-Commerce, Custom SaaS, Lead Generation, UX Design, API Integrations, Chatbot Dev

Row 2, separator `◆`: Performance SEO, n8n Workflows, OpenAI Integration, Headless CMS, Framer Motion, Next.js Apps, Vercel Deploy, Supabase, Analytics

## Services

Section label: `What we build`

h2, two lines: `Every layer of your` / `digital presence`

Intro: `From the first page to the last automation, one team owns the stack. Design, engineering, and the systems in between.`

1. `01` · Target · `Conversion-First Websites` · `Precision-engineered for one goal: turning visitors into customers. Fast, beautiful, and built to rank.` · Next.js, Tailwind, Framer Motion, Vercel
2. `02` · Bot · `AI Assistants & Chatbots` · `Custom-trained on your business data. Answers 24/7, qualifies leads, books appointments automatically.` · OpenAI, LangChain, RAG, Custom API
3. `03` · Settings · `Business Automation` · `Connect your tools and eliminate manual work. If it's repetitive, we automate it.` · n8n, Make, Zapier, Webhooks
4. `04` · ShoppingBag · `E-Commerce & Stores` · `High-performing online stores with smart product recommendations and automated fulfillment.` · Shopify, Stripe, Headless, Analytics
5. `05` · Zap · `Custom Web Applications` · `SaaS platforms, internal tools, and dashboards built on modern, scalable architecture.` · React, Supabase, Prisma, tRPC
6. `06` · Wrench · `Maintenance & Growth` · `Ongoing performance monitoring, A/B testing, speed optimization, and feature development.` · Analytics, Core Web Vitals, SEO, CI/CD

Card link label: `Learn more` → `#contact`

## Gallery

Section label: `Selected work`

h2, two lines: `Problems solved,` / `results delivered.`

Count label uses the real array length, rendered as `06 projects` only while there are six.

1. `apex-retail` · Apex Retail · E-Commerce · `#0d0d1a` → `#1a0a2e` · `A storefront rebuilt around the purchase, not the brochure.` · `+38% conversion`, `+$42K/mo`
2. `revive-clinic` · ReVive Clinic · Healthcare · `#0a1628` → `#0d1f35` · `Intake, reminders, and follow-up that patients actually see.` · `-62% no-shows`, `-15h/week`
3. `meridian-capital` · Meridian Capital · B2B SaaS · `#0a1a0a` → `#0d2210` · `A pipeline that scores, routes, and books without a coordinator.` · `+127% leads/mo`, `3.2× close`
4. `harbor-coffee` · Harbor Coffee · Brand + Auto · `#1a0a08` → `#2d1208` · `Brand site plus the reorder loop behind the counter.` · `2.4× repeat`, `+$18K/mo`
5. `flux-analytics` · Flux Analytics · SaaS Dash · `#080a1a` → `#0d1035` · `From zero to a product people pay for.` · `0→$8K MRR`, `60 days`
6. `summit-props` · Summit Props · Real Estate · `#0a0a0a` → `#161616` · `Listing inquiries without the extra headcount.` · `3× inquiries`, `-40% cost`

## Process

Section label: `How it works`

h2, two lines: `Simple process,` / `exceptional results.`

1. `01` · `Day 1–2` · Discovery · `We learn your business, goals, and what success looks like.` · `Stakeholder interview`, `Success metric`, `Constraint list`
2. `02` · `Day 3–5` · Strategy · `A detailed roadmap with deliverables, timeline, and pricing.` · `Sitemap and scope`, `Fixed quote`, `Milestone dates`
3. `03` · `Week 2–4` · Build & Iterate · `Agile development with weekly check-ins and milestone approvals.` · `Weekly build`, `Review link`, `Written decisions`
4. `04` · `Week 4+` · Launch & Grow · `Deploy, monitor, and 30-day post-launch support included.` · `Production deploy`, `Analytics check`, `30-day support`

## Automation

Section label: `AI & Automation`

h2, two lines: `Replace busywork` / `with intelligence.`

Intro: `The repetitive path from a new lead to a meeting on the calendar, run without a person copying between tabs.`

Features:

1. Bot · `AI Assistants` · `Trained on your data. Handles the repetitive questions without a human in the loop.`
2. `Waypoints` · `Lead Automation` · `Form, score, email or WhatsApp, CRM, booking. One path, no copy-paste.`
3. `PenLine` · `Content Engine` · `Posts, descriptions, and captions generated on a schedule you approve.`
4. `ChartColumn` · `Smart Reports` · `A weekly KPI note, delivered to the inbox, with the numbers already compared.`

CTA: `See how it works` → `#contact`

Flow title: `Lead lifecycle`

Nodes, in order. `tone` is the badge color. `via` is the connector caption under the node, omitted on the last.

1. `ClipboardList` · violet · `Contact form submitted` · `Website, landing page, or ad` · via `Instant`
2. Bot · cyan · `AI qualifies the lead` · `Scores by budget, fit, and urgency` · badge `AI` · via `About 2 seconds`
3. `MessageCircle` · green · `WhatsApp and email triggered` · `Personalized, no copy-paste` · badge `Auto` · via `Same minute`
4. `FolderKanban` · violet · `CRM updated, task created` · `HubSpot, Notion, Airtable — your stack` · badge `Auto` · via `Same minute`
5. `CalendarCheck` · cyan · `Meeting booked automatically` · `Cal.com linked to your calendar` · badge `Auto`

Replay label: `Replay`

## Stats

1. prefix empty, value `20`, suffix `+` · `Projects delivered` · `Across 8 industries`
2. prefix empty, value `3`, suffix `×` · `Average ROI boost` · `Measured at 90 days`
3. prefix `$`, value `2`, suffix `M+` · `Revenue generated` · `For our clients`
4. prefix empty, value `100`, suffix `%` · `Client satisfaction` · `NPS score: 72`

These figures are the approved sample copy. Do not change them and do not add a source line.

## Testimonials

Section label: `Client stories`

h2: `What clients say`

1. `Imagen Digital completely transformed how we handle leads. The AI automation they built saves our team 20+ hours every week. Best digital investment we've made.` · James Mitchell · CEO · Mitchell & Partners Consulting · initials `JM` · tag `Lead Automation`
2. `Our new site went live in 3 weeks and immediately started generating quality leads. The AI chatbot handles 80% of inquiries on its own. The team is fast and communicative.` · Sarah Reynolds · Founder · ReVive Wellness Clinic · initials `SR` · tag `AI Chatbot + Web`
3. `Conversion rate up 38%, revenue up 40% — in the first 60 days. They understood our business and built something that actually works. We're now on a retainer.` · David Kim · Director of E-Commerce · Apex Retail Group · initials `DK` · tag `E-Commerce Rebuild`
4. `The automation pipeline they set up connects our CRM, email, WhatsApp, and calendar. What used to take 2 hours a day is now completely hands-free.` · Maria Torres · Operations Director · Meridian Capital · initials `MT` · tag `Full Automation`

Five stars on each, as text `5 out of 5` available to assistive tech, and a visual star row.

## Pricing

Section label: `Pricing`

h2, two lines: `Transparent pricing,` / `no hidden fees.`

Toggle labels: `One-time`, `Monthly retainer`

Starter

- one-time: `$1,500`
- monthly: `$500/mo`
- text: `Perfect for businesses that need a professional, converting online presence.`
- included: Landing page, Mobile-first design, On-page SEO, Contact form, Google Analytics, 30-day support
- not included: AI chatbot, Automations

Growth, featured, badge `Most popular`

- one-time: `$3,500`
- monthly: `$1,200/mo`
- text: `The complete package for businesses ready to automate and scale.`
- included: Everything in Starter, Multi-page website, AI chatbot, Lead automations, CRM integration, Email and WhatsApp flows, Performance dashboard, 60-day support
- not included: none

Enterprise

- one-time: `Custom`
- monthly: `Custom`
- text: `Complex platforms, SaaS products, or large-scale automation ecosystems.`
- included: Everything in Growth, Custom web app or SaaS, Advanced AI pipeline, Multi-channel automation, API integrations, Dedicated project manager, Priority support
- not included: none

CTA labels: Starter and Enterprise `Talk to us`, Growth `Start a project`. All href `#contact`.

## FAQ

Section label: `FAQ`

h2: `Common questions`

1. `How long does a typical project take?` — `Most projects deliver in 2–4 weeks. Landing pages can go live in 7 days. Complex web apps or full automation pipelines typically take 4–8 weeks.`
2. `Do I own the code and all assets?` — `Yes. Full ownership on final payment. No lock-in, no licensing, no dependency on us.`
3. `What's your payment structure?` — `50% upfront, 50% on delivery. Larger projects use milestone payments.`
4. `Can you integrate with our existing tools?` — `Yes. HubSpot, Salesforce, Notion, Airtable, Zapier, Make, Slack, WhatsApp Business, and most modern APIs.`
5. `Do you work with businesses outside the US?` — `Yes. We work with clients globally. Communication is in English.`
6. `What happens after launch?` — `30–60 days of post-launch support are included. After that, a retainer covers maintenance, optimization, and new work.`
7. `Can you redesign our existing website?` — `Yes. We do full redesigns, keep the SEO equity worth keeping, and improve the performance metrics we agreed on.`
8. `What makes you different from other agencies?` — `We build with AI from day one, not as a later add-on. Every project includes the automation we can defend. The team stays small and senior.`

## Contact

Section label: `Get in touch`

h2, two lines: `Let's build` / `something great.`

Intro: `Tell us what you sell and what the site has to do. We reply when delivery is connected. Until then the form only validates.`

Channel cards:

- Mail · `Email us` · `hello@imagendigital.com` · `mailto:hello@imagendigital.com`
- Do not render booking or WhatsApp while their values are null

Fields:

- firstName, required, min 2
- lastName, required, min 2
- email, required, email
- company, optional
- companyWebsite, honeypot, hidden
- service, required enum: `website`, `ai-chatbot`, `automation`, `ecommerce`, `saas`, `other`
  labels: `Landing page or website`, `AI chatbot`, `Business automation`, `E-commerce`, `Custom SaaS`, `Not sure — let's talk`
- budget, required enum: `under-5k`, `5k-15k`, `15k-50k`, `50k-plus`, `not-sure`
  labels: `Under $5K`, `$5K–$15K`, `$15K–$50K`, `$50K+`, `Not sure yet`
- message, required, min 20, textarea

Note beside the button: `Delivery is not connected yet.`

Submit label: `Send message`

Pending label: `Sending…`

Success: `Received. We have not connected delivery yet.`

Failure: `Something went wrong. Try again.`

## Footer

Column Services: the six service titles, each `#contact` until a service page exists. Do not create service pages.

Column Company: Process `#process`, Work `#work`, Reviews `#testimonials` (add this id on the testimonials section), Pricing `#pricing`, Contact `#contact`

Column Resources: omit. The guide listed Blog, Free Audit, Case Studies, Privacy, and Terms. Those pages do not exist.

Bottom: `© {year} Imagen Digital. All rights reserved.` Year is the current year at render, `new Date().getFullYear()`, not a hardcoded 2024.
