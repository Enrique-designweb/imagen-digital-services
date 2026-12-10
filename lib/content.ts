export const nav = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
] as const;

export const tagline = "Websites, AI, and automations engineered for growth.";

export const channels = {
  email: "hello@imagendigital.com",
  whatsappE164: null,
  bookingUrl: null,
} as const;

export const serviceLinks = [
  "Conversion-First Websites",
  "AI Assistants & Chatbots",
  "Business Automation",
  "E-Commerce & Stores",
  "Custom Web Applications",
  "Maintenance & Growth",
] as const;

export const hero = {
  status: "Available for new projects",
  h1: ["We engineer", "digital systems", "that actually work."] as const,
  subcopy:
    "Websites, AI, and automations built for measurable outcomes. No overhead. No guesswork. Just momentum.",
  primaryCta: { label: "Start a project", href: "#contact" } as const,
  secondaryCta: { label: "See our work", href: "#work" } as const,
  techLabel: "Built with",
  tech: ["Next.js", "React", "Vercel", "OpenAI", "n8n", "Tailwind", "Framer"] as const,
} as const;

export const marquee = {
  separator: "◆",
  rows: [
    [
      "Web Development", "AI Integration", "Business Automation", "E-Commerce",
      "Custom SaaS", "Lead Generation", "UX Design", "API Integrations", "Chatbot Dev",
    ],
    [
      "Performance SEO", "n8n Workflows", "OpenAI Integration", "Headless CMS",
      "Framer Motion", "Next.js Apps", "Vercel Deploy", "Supabase", "Analytics",
    ],
  ] as const,
} as const;

export type Service = {
  num: string;
  icon: "Target" | "Bot" | "Settings" | "ShoppingBag" | "Zap" | "Wrench";
  title: string;
  description: string;
  tags: readonly string[];
};

export const servicesSection = {
  label: "What we build",
  h2: ["Every layer of your", "digital presence"] as const,
  intro:
    "From the first page to the last automation, one team owns the stack. Design, engineering, and the systems in between.",
  cardLink: { label: "Learn more", href: "#contact" } as const,
} as const;

export const services: readonly Service[] = [
  {
    num: "01",
    icon: "Target",
    title: "Conversion-First Websites",
    description:
      "Precision-engineered for one goal: turning visitors into customers. Fast, beautiful, and built to rank.",
    tags: ["Next.js", "Tailwind", "Framer Motion", "Vercel"],
  },
  {
    num: "02",
    icon: "Bot",
    title: "AI Assistants & Chatbots",
    description:
      "Custom-trained on your business data. Answers 24/7, qualifies leads, books appointments automatically.",
    tags: ["OpenAI", "LangChain", "RAG", "Custom API"],
  },
  {
    num: "03",
    icon: "Settings",
    title: "Business Automation",
    description:
      "Connect your tools and eliminate manual work. If it's repetitive, we automate it.",
    tags: ["n8n", "Make", "Zapier", "Webhooks"],
  },
  {
    num: "04",
    icon: "ShoppingBag",
    title: "E-Commerce & Stores",
    description:
      "High-performing online stores with smart product recommendations and automated fulfillment.",
    tags: ["Shopify", "Stripe", "Headless", "Analytics"],
  },
  {
    num: "05",
    icon: "Zap",
    title: "Custom Web Applications",
    description:
      "SaaS platforms, internal tools, and dashboards built on modern, scalable architecture.",
    tags: ["React", "Supabase", "Prisma", "tRPC"],
  },
  {
    num: "06",
    icon: "Wrench",
    title: "Maintenance & Growth",
    description:
      "Ongoing performance monitoring, A/B testing, speed optimization, and feature development.",
    tags: ["Analytics", "Core Web Vitals", "SEO", "CI/CD"],
  },
];

// ── Gallery ──────────────────────────────────────────────────────────────────

export type Project = {
  slug: string;
  title: string;
  category: string;
  from: string;
  to: string;
  summary: string;
  results: readonly string[];
};

export const gallerySection = {
  label: "Selected work",
  h2: ["Problems solved,", "results delivered."] as const,
} as const;

export const projects: readonly Project[] = [
  {
    slug: "apex-retail",
    title: "Apex Retail",
    category: "E-Commerce",
    from: "#0d0d1a",
    to: "#1a0a2e",
    summary: "A storefront rebuilt around the purchase, not the brochure.",
    results: ["+38% conversion", "+$42K/mo"],
  },
  {
    slug: "revive-clinic",
    title: "ReVive Clinic",
    category: "Healthcare",
    from: "#0a1628",
    to: "#0d1f35",
    summary: "Intake, reminders, and follow-up that patients actually see.",
    results: ["-62% no-shows", "-15h/week"],
  },
  {
    slug: "meridian-capital",
    title: "Meridian Capital",
    category: "B2B SaaS",
    from: "#0a1a0a",
    to: "#0d2210",
    summary: "A pipeline that scores, routes, and books without a coordinator.",
    results: ["+127% leads/mo", "3.2× close"],
  },
  {
    slug: "harbor-coffee",
    title: "Harbor Coffee",
    category: "Brand + Auto",
    from: "#1a0a08",
    to: "#2d1208",
    summary: "Brand site plus the reorder loop behind the counter.",
    results: ["2.4× repeat", "+$18K/mo"],
  },
  {
    slug: "flux-analytics",
    title: "Flux Analytics",
    category: "SaaS Dash",
    from: "#080a1a",
    to: "#0d1035",
    summary: "From zero to a product people pay for.",
    results: ["0→$8K MRR", "60 days"],
  },
  {
    slug: "summit-props",
    title: "Summit Props",
    category: "Real Estate",
    from: "#0a0a0a",
    to: "#161616",
    summary: "Listing inquiries without the extra headcount.",
    results: ["3× inquiries", "-40% cost"],
  },
];

// ── Process ───────────────────────────────────────────────────────────────────

export type ProcessStep = {
  num: string;
  timeframe: string;
  title: string;
  description: string;
  deliverables: readonly string[];
};

export const processSection = {
  label: "How it works",
  h2: ["Simple process,", "exceptional results."] as const,
  steps: [
    {
      num: "01",
      timeframe: "Day 1–2",
      title: "Discovery",
      description: "We learn your business, goals, and what success looks like.",
      deliverables: ["Stakeholder interview", "Success metric", "Constraint list"],
    },
    {
      num: "02",
      timeframe: "Day 3–5",
      title: "Strategy",
      description: "A detailed roadmap with deliverables, timeline, and pricing.",
      deliverables: ["Sitemap and scope", "Fixed quote", "Milestone dates"],
    },
    {
      num: "03",
      timeframe: "Week 2–4",
      title: "Build & Iterate",
      description: "Agile development with weekly check-ins and milestone approvals.",
      deliverables: ["Weekly build", "Review link", "Written decisions"],
    },
    {
      num: "04",
      timeframe: "Week 4+",
      title: "Launch & Grow",
      description: "Deploy, monitor, and 30-day post-launch support included.",
      deliverables: ["Production deploy", "Analytics check", "30-day support"],
    },
  ] as readonly ProcessStep[],
} as const;

// ── Automation ────────────────────────────────────────────────────────────────

export type AutomationFeature = {
  icon: "Bot" | "Waypoints" | "PenLine" | "ChartColumn";
  title: string;
  description: string;
};

export type AutomationNode = {
  icon: "ClipboardList" | "Bot" | "MessageCircle" | "FolderKanban" | "CalendarCheck";
  tone: "violet" | "cyan" | "green";
  label: string;
  sublabel: string;
  badge?: string;
  via?: string;
};

export const automationSection = {
  label: "AI & Automation",
  h2: ["Replace busywork", "with intelligence."] as const,
  intro:
    "The repetitive path from a new lead to a meeting on the calendar, run without a person copying between tabs.",
  features: [
    {
      icon: "Bot" as const,
      title: "AI Assistants",
      description:
        "Trained on your data. Handles the repetitive questions without a human in the loop.",
    },
    {
      icon: "Waypoints" as const,
      title: "Lead Automation",
      description:
        "Form, score, email or WhatsApp, CRM, booking. One path, no copy-paste.",
    },
    {
      icon: "PenLine" as const,
      title: "Content Engine",
      description:
        "Posts, descriptions, and captions generated on a schedule you approve.",
    },
    {
      icon: "ChartColumn" as const,
      title: "Smart Reports",
      description:
        "A weekly KPI note, delivered to the inbox, with the numbers already compared.",
    },
  ] as readonly AutomationFeature[],
  cta: { label: "See how it works", href: "#contact" } as const,
  flowTitle: "Lead lifecycle",
  nodes: [
    {
      icon: "ClipboardList" as const,
      tone: "violet" as const,
      label: "Contact form submitted",
      sublabel: "Website, landing page, or ad",
      via: "Instant",
    },
    {
      icon: "Bot" as const,
      tone: "cyan" as const,
      label: "AI qualifies the lead",
      sublabel: "Scores by budget, fit, and urgency",
      badge: "AI",
      via: "About 2 seconds",
    },
    {
      icon: "MessageCircle" as const,
      tone: "green" as const,
      label: "WhatsApp and email triggered",
      sublabel: "Personalized, no copy-paste",
      badge: "Auto",
      via: "Same minute",
    },
    {
      icon: "FolderKanban" as const,
      tone: "violet" as const,
      label: "CRM updated, task created",
      sublabel: "HubSpot, Notion, Airtable — your stack",
      badge: "Auto",
      via: "Same minute",
    },
    {
      icon: "CalendarCheck" as const,
      tone: "cyan" as const,
      label: "Meeting booked automatically",
      sublabel: "Cal.com linked to your calendar",
      badge: "Auto",
    },
  ] as readonly AutomationNode[],
  replayLabel: "Replay",
} as const;

// ── Stats ─────────────────────────────────────────────────────────────────────

export type Stat = {
  prefix: string;
  value: number;
  suffix: string;
  label: string;
  sub: string;
};

export const stats: readonly Stat[] = [
  { prefix: "", value: 20, suffix: "+", label: "Projects delivered", sub: "Across 8 industries" },
  { prefix: "", value: 3, suffix: "×", label: "Average ROI boost", sub: "Measured at 90 days" },
  { prefix: "$", value: 2, suffix: "M+", label: "Revenue generated", sub: "For our clients" },
  { prefix: "", value: 100, suffix: "%", label: "Client satisfaction", sub: "NPS score: 72" },
];

// ── Testimonials ──────────────────────────────────────────────────────────────

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  tag: string;
};

export const testimonialsSection = {
  label: "Client stories",
  h2: "What clients say",
} as const;

export const testimonials: readonly Testimonial[] = [
  {
    quote:
      "Imagen Digital completely transformed how we handle leads. The AI automation they built saves our team 20+ hours every week. Best digital investment we've made.",
    name: "James Mitchell",
    role: "CEO",
    company: "Mitchell & Partners Consulting",
    initials: "JM",
    tag: "Lead Automation",
  },
  {
    quote:
      "Our new site went live in 3 weeks and immediately started generating quality leads. The AI chatbot handles 80% of inquiries on its own. The team is fast and communicative.",
    name: "Sarah Reynolds",
    role: "Founder",
    company: "ReVive Wellness Clinic",
    initials: "SR",
    tag: "AI Chatbot + Web",
  },
  {
    quote:
      "Conversion rate up 38%, revenue up 40% — in the first 60 days. They understood our business and built something that actually works. We're now on a retainer.",
    name: "David Kim",
    role: "Director of E-Commerce",
    company: "Apex Retail Group",
    initials: "DK",
    tag: "E-Commerce Rebuild",
  },
  {
    quote:
      "The automation pipeline they set up connects our CRM, email, WhatsApp, and calendar. What used to take 2 hours a day is now completely hands-free.",
    name: "Maria Torres",
    role: "Operations Director",
    company: "Meridian Capital",
    initials: "MT",
    tag: "Full Automation",
  },
];

// ── Pricing ───────────────────────────────────────────────────────────────────

export type PricingPlan = {
  name: string;
  featured?: boolean;
  badge?: string;
  text: string;
  prices: { oneTime: string; monthly: string };
  included: readonly string[];
  notIncluded: readonly string[];
  cta: { label: string; href: string };
};

export const pricingSection = {
  label: "Pricing",
  h2: ["Transparent pricing,", "no hidden fees."] as const,
  toggleLabels: ["One-time", "Monthly retainer"] as const,
} as const;

export const pricingPlans: readonly PricingPlan[] = [
  {
    name: "Starter",
    text: "Perfect for businesses that need a professional, converting online presence.",
    prices: { oneTime: "$1,500", monthly: "$500/mo" },
    included: [
      "Landing page",
      "Mobile-first design",
      "On-page SEO",
      "Contact form",
      "Google Analytics",
      "30-day support",
    ],
    notIncluded: ["AI chatbot", "Automations"],
    cta: { label: "Talk to us", href: "#contact" },
  },
  {
    name: "Growth",
    featured: true,
    badge: "Most popular",
    text: "The complete package for businesses ready to automate and scale.",
    prices: { oneTime: "$3,500", monthly: "$1,200/mo" },
    included: [
      "Everything in Starter",
      "Multi-page website",
      "AI chatbot",
      "Lead automations",
      "CRM integration",
      "Email and WhatsApp flows",
      "Performance dashboard",
      "60-day support",
    ],
    notIncluded: [],
    cta: { label: "Start a project", href: "#contact" },
  },
  {
    name: "Enterprise",
    text: "Complex platforms, SaaS products, or large-scale automation ecosystems.",
    prices: { oneTime: "Custom", monthly: "Custom" },
    included: [
      "Everything in Growth",
      "Custom web app or SaaS",
      "Advanced AI pipeline",
      "Multi-channel automation",
      "API integrations",
      "Dedicated project manager",
      "Priority support",
    ],
    notIncluded: [],
    cta: { label: "Talk to us", href: "#contact" },
  },
];

// ── Contact ───────────────────────────────────────────────────────────────

export const contactSection = {
  label: "Get in touch",
  h2: ["Let's build", "something great."] as const,
  intro:
    "Tell us what you sell and what the site has to do. We reply when delivery is connected. Until then the form only validates.",
  serviceOptions: [
    { value: "website" as const, label: "Landing page or website" },
    { value: "ai-chatbot" as const, label: "AI chatbot" },
    { value: "automation" as const, label: "Business automation" },
    { value: "ecommerce" as const, label: "E-commerce" },
    { value: "saas" as const, label: "Custom SaaS" },
    { value: "other" as const, label: "Not sure — let's talk" },
  ],
  budgetOptions: [
    { value: "under-5k" as const, label: "Under $5K" },
    { value: "5k-15k" as const, label: "$5K–$15K" },
    { value: "15k-50k" as const, label: "$15K–$50K" },
    { value: "50k-plus" as const, label: "$50K+" },
    { value: "not-sure" as const, label: "Not sure yet" },
  ],
  deliveryNote: "Delivery is not connected yet.",
  submitLabel: "Send message",
  pendingLabel: "Sending…",
  successMessage: "Received. We have not connected delivery yet.",
  failureMessage: "Something went wrong. Try again.",
} as const;

// ── FAQ ───────────────────────────────────────────────────────────────────────

export type FAQItem = {
  q: string;
  a: string;
};

export const faqSection = {
  label: "FAQ",
  h2: "Common questions",
} as const;

export const faqItems: readonly FAQItem[] = [
  {
    q: "How long does a typical project take?",
    a: "Most projects deliver in 2–4 weeks. Landing pages can go live in 7 days. Complex web apps or full automation pipelines typically take 4–8 weeks.",
  },
  {
    q: "Do I own the code and all assets?",
    a: "Yes. Full ownership on final payment. No lock-in, no licensing, no dependency on us.",
  },
  {
    q: "What's your payment structure?",
    a: "50% upfront, 50% on delivery. Larger projects use milestone payments.",
  },
  {
    q: "Can you integrate with our existing tools?",
    a: "Yes. HubSpot, Salesforce, Notion, Airtable, Zapier, Make, Slack, WhatsApp Business, and most modern APIs.",
  },
  {
    q: "Do you work with businesses outside the US?",
    a: "Yes. We work with clients globally. Communication is in English.",
  },
  {
    q: "What happens after launch?",
    a: "30–60 days of post-launch support are included. After that, a retainer covers maintenance, optimization, and new work.",
  },
  {
    q: "Can you redesign our existing website?",
    a: "Yes. We do full redesigns, keep the SEO equity worth keeping, and improve the performance metrics we agreed on.",
  },
  {
    q: "What makes you different from other agencies?",
    a: "We build with AI from day one, not as a later add-on. Every project includes the automation we can defend. The team stays small and senior.",
  },
];
