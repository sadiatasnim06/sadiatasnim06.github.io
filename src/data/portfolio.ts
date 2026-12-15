export type NavSection = {
  id: string;
  label: string;
};

export type ImpactStat = {
  value: string;
  label: string;
  detail: string;
};

export type ExperienceRole = {
  id: string;
  company: string;
  companyUrl?: string;
  title: string;
  period: string;
  location: string;
  domains: string[];
  highlights: string[];
  tech: string[];
  featured?: boolean;
};

export type SkillItem = {
  name: string;
  category: SkillCategory;
  usedIn: string[];
};

export type SkillCategory =
  | "Frontend"
  | "State & Data"
  | "UI & Testing"
  | "Backend & DB"
  | "Cloud, CI/CD & AI"
  | "Languages";

export type Project = {
  id: string;
  title: string;
  period: string;
  status?: "Live" | "In Development";
  description: string;
  longDescription: string;
  tech: string[];
  demoUrl?: string;
  repoUrl: string;
  features: string[];
  architecture: string[];
};

export const profile = {
  name: "Sadia Tasnim",
  title: "Frontend Engineer",
  headline:
    "Frontend Engineer with 6 years of commercial experience building production web apps with React, TypeScript, and Next.js, backed by full-stack delivery in Node.js and ASP.NET Core.",
  summary:
    "Frontend Engineer with 6+ years of commercial experience building production web apps with React, TypeScript, and Next.js, backed by full-stack delivery in Node.js and ASP.NET Core. Spent 3 years building regulated fintech products for ~50,000 investors across UK, EU, and US markets, after earlier production apps in emergency response and healthcare. Focused on frontend architecture, multi-step transactions, reusable UI, accessibility, and Cypress test automation.",
  location: "Málaga, Spain",
  timezone: "Europe/Madrid",
  availability:
    "Authorized to work in Spain, no sponsorship required · Remote EU/US · Hybrid Málaga",
  email: "s.sharna06@gmail.com",
  phone: "+34 637 902 034",
  portraitSrc: "/images/portfolio-picture.jpeg",
  cvPath: "/Sadia_Tasnim_CV.pdf",
  linkedin: "https://www.linkedin.com/in/ssadiatasnim/",
  github: "https://github.com/sadiatasnim06",
  focusPills: [
    "React",
    "Next.js",
    "TypeScript",
    "Redux",
    "Node.js",
    "ASP.NET Core",
  ],
} as const;

export const impactStats: ImpactStat[] = [
  {
    value: "6+",
    label: "Years",
    detail: "Commercial web development",
  },
  {
    value: "3",
    label: "Industries",
    detail: "Fintech, healthcare, emergency response",
  },
];

export const navSections: NavSection[] = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const experience: ExperienceRole[] = [
  {
    id: "republic-europe",
    company: "Republic Europe",
    companyUrl: "https://www.linkedin.com/company/republiceurope/",
    title: "Software Engineer (Full-Time & Return Contract)",
    period: "Jun 2022 – Apr 2025 & Jan 2026 – Feb 2026",
    location: "Remote, UK",
    domains: ["Fintech", "Investor platform", "Payments"],
    featured: true,
    highlights: [
      "Owned end-to-end frontend features using React, Next.js, and TypeScript in a 7-person cross-functional squad for a platform serving ~50,000 investors across UK, EU, and US markets.",
      "Designed reusable checkout architecture across investment, subscription, deposit, and withdrawal flows with Redux for multi-step transaction state.",
      "Built centralized payment-redirection workflows integrating Stripe, Mangopay, and Banked with provider-specific async callbacks.",
      "Rebuilt investor onboarding from Figma into reusable Chakra UI components while preserving region-specific KYC and compliance logic.",
      "Authored 60+ Cypress E2E specs; maintained CI/CD (GitHub Actions, Buildkite, AWS) with feature-flagged releases.",
      "Re-engaged Jan–Feb 2026 on a short contract to help meet a pending delivery deadline.",
    ],
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "Redux",
      "Chakra UI",
      "Cypress",
      "Node.js",
      "GitHub Actions",
      "AWS",
    ],
  },
  {
    id: "kaz-software",
    company: "Kaz Software",
    companyUrl: "https://www.linkedin.com/company/kaz-software-limited/",
    title: "Associate Software Engineer",
    period: "Feb 2021 – May 2022",
    location: "Dhaka, Bangladesh",
    domains: ["Emergency Response", "Real-time"],
    highlights: [
      "Built and deployed a real-time Fire Service Alarm app serving 5,000+ users with zone-based station selection, live alarms, and Twilio audio/video via WebSockets.",
      "Implemented location-based station mapping, response-time tracking, and incident coordination across mobile and fire-station services.",
      "Delivered full-stack features across React, Angular, ASP.NET Core, and MySQL; mentored 3–4 junior developers.",
    ],
    tech: [
      "React",
      "Angular",
      "ASP.NET Core",
      "WebSockets",
      "Twilio",
      "MySQL",
    ],
  },
  {
    id: "nirupon",
    company: "Nirupon Limited",
    companyUrl: "https://www.linkedin.com/company/niruponlimited/",
    title: "Associate Software Engineer",
    period: "Oct 2019 – Jan 2021",
    location: "Dhaka, Bangladesh",
    domains: ["Healthcare", "Desktop & web"],
    highlights: [
      "Built dynamic online/offline prescription modules for an Electron + Vue.js desktop app used by 3 hospitals.",
      "Implemented prescription workflows with automated documents and invoices backed by RESTful APIs.",
      "Developed a B2B/B2C healthcare portal with calendar scheduling, billing, and digital prescriptions.",
    ],
    tech: [
      "Vue.js",
      "Electron",
      "Angular",
      "ASP.NET Core",
      "Express.js",
      "SQL",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "spanish-made-easy",
    title: "Spanish Made Easy",
    period: "2026 – Present",
    status: "Live",
    description:
      "Spanish learning platform with vocabulary, grammar, spaced-repetition exercises, assessments, and interactive real-life conversations.",
    longDescription:
      "A production Spanish learning web app for everyday Spain-focused Spanish. Learners sign in with Supabase Auth and Cloudflare Turnstile, then study across six modules: Progress tracking, categorized Vocabulary with flashcards and text-to-speech, Sentence Builder grammar lessons, spaced-repetition Revision, Exams, and Real-Life Spanish situational dialogues. Content and per-learner scores live in PostgreSQL with Row Level Security so each account only sees its own progress.",
    tech: [
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Supabase",
      "PostgreSQL",
      "Cloudflare Workers",
      "Vitest",
    ],
    demoUrl: "https://spanish-made-easy.s-sharna06.workers.dev/",
    repoUrl: "https://github.com/sadiatasnim06/spanish-made-easy",
    features: [
      "Six study sections with auth-gated learner progress",
      "Spaced-repetition scheduling for vocabulary reviews",
      "Real-life dialogue scenarios with scoring",
      "Exam assembly and grammar validation",
      "Static deploy on Cloudflare Pages / Workers",
    ],
    architecture: [
      "React SPA with feature folders per learning domain",
      "Supabase for auth, profiles, and RLS-protected learner data",
      "Content seed scripts and SQL migrations for word banks and scenarios",
      "Vitest + Testing Library for username rules, sections, and flows",
    ],
  },
  {
    id: "saas-analytics-dashboard",
    title: "SaaS Analytics Dashboard",
    period: "2026 – Present",
    status: "In Development",
    description:
      "Read-only SaaS analytics dashboard that calculates revenue, retention, and billing metrics from subscription history, with charts, customer views, and admin vs analyst roles.",
    longDescription:
      "A self-contained Next.js analytics console with its own Postgres database and REST API. Seeded demo data spans ~18 months of subscriptions, trials, upgrades, churn, failed charges, and refunds. A single server-side metric layer computes eight overview KPIs, five operational insights, and eight chart series from shared URL filters (date range, period, plan). TanStack Query loads every number in the browser; admins see customers and billing tables while analysts get overview and analytics only.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Chakra UI",
      "TanStack Query",
      "TanStack Table",
      "Recharts",
      "Prisma",
      "PostgreSQL",
      "Vitest",
      "Playwright",
      "Docker",
    ],
    repoUrl: "https://github.com/sadiatasnim06/saas-analytics-dashboard",
    features: [
      "8 KPI cards: MRR, ARR, active users, churn, NRR, ARPU, and more",
      "8 analytics charts including cohort retention and MRR movement",
      "5 operational insight cards: failed payments, renewals, at-risk customers",
      "URL-synced filters for shareable dashboard views",
      "Admin vs analyst roles with API-enforced 403 on sensitive routes",
    ],
    architecture: [
      "App Router with client dashboard screens and route handlers under src/app/api",
      "Prisma schema for customers, subscriptions, events, and transactions",
      "Pure metric functions in src/server/metrics — single source of business numbers",
      "Session auth with httpOnly cookies; Vitest on metrics, Playwright for E2E",
    ],
  },
];

const skillDefs: Omit<SkillItem, "usedIn">[] = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "HTML5", category: "Frontend" },
  { name: "CSS3", category: "Frontend" },
  { name: "Chakra UI", category: "Frontend" },
  { name: "Storybook", category: "Frontend" },
  { name: "Vue.js", category: "Frontend" },
  { name: "Angular", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Redux", category: "State & Data" },
  { name: "TanStack Query", category: "State & Data" },
  { name: "Context API", category: "State & Data" },
  { name: "REST APIs", category: "State & Data" },
  { name: "WebSockets", category: "State & Data" },
  { name: "Zod", category: "State & Data" },
  { name: "Design systems", category: "UI & Testing" },
  { name: "Figma", category: "UI & Testing" },
  { name: "Responsive design", category: "UI & Testing" },
  { name: "Accessibility", category: "UI & Testing" },
  { name: "i18n", category: "UI & Testing" },
  { name: "Cypress", category: "UI & Testing" },
  { name: "Jest", category: "UI & Testing" },
  { name: "Vitest", category: "UI & Testing" },
  { name: "Feature flags", category: "UI & Testing" },
  { name: "Node.js", category: "Backend & DB" },
  { name: "Express", category: "Backend & DB" },
  { name: "C#", category: "Backend & DB" },
  { name: "ASP.NET Core", category: "Backend & DB" },
  { name: "PostgreSQL", category: "Backend & DB" },
  { name: "MySQL", category: "Backend & DB" },
  { name: "MongoDB", category: "Backend & DB" },
  { name: "SQLite", category: "Backend & DB" },
  { name: "Prisma", category: "Backend & DB" },
  { name: "AWS", category: "Cloud, CI/CD & AI" },
  { name: "Docker", category: "Cloud, CI/CD & AI" },
  { name: "GitHub Actions", category: "Cloud, CI/CD & AI" },
  { name: "Buildkite", category: "Cloud, CI/CD & AI" },
  { name: "Git", category: "Cloud, CI/CD & AI" },
  { name: "Agile/Scrum", category: "Cloud, CI/CD & AI" },
  { name: "English (C1)", category: "Languages" },
  { name: "Spanish (A1)", category: "Languages" },
  { name: "Bangla (native)", category: "Languages" },
];

const skillUsage: Record<string, string[]> = {
  React: ["republic-europe", "kaz-software", "spanish-made-easy", "saas-analytics-dashboard"],
  "Next.js": ["republic-europe", "saas-analytics-dashboard"],
  TypeScript: ["republic-europe", "spanish-made-easy", "saas-analytics-dashboard"],
  JavaScript: ["republic-europe", "kaz-software", "nirupon"],
  "Chakra UI": ["republic-europe", "saas-analytics-dashboard"],
  Redux: ["republic-europe"],
  Cypress: ["republic-europe"],
  "Vue.js": ["nirupon"],
  Angular: ["kaz-software", "nirupon"],
  "ASP.NET Core": ["kaz-software", "nirupon"],
  WebSockets: ["kaz-software"],
  PostgreSQL: ["spanish-made-easy", "saas-analytics-dashboard"],
  MySQL: ["kaz-software"],
  Prisma: ["saas-analytics-dashboard"],
  "TanStack Query": ["saas-analytics-dashboard"],
  Vitest: ["spanish-made-easy", "saas-analytics-dashboard"],
  "Tailwind CSS": ["spanish-made-easy"],
  "GitHub Actions": ["republic-europe"],
  AWS: ["republic-europe"],
  Docker: ["saas-analytics-dashboard"],
};

export const skills: SkillItem[] = skillDefs.map((s) => ({
  ...s,
  usedIn: skillUsage[s.name] ?? [],
}));

export const skillCategories: Array<SkillCategory | "All"> = [
  "All",
  "Frontend",
  "State & Data",
  "UI & Testing",
  "Backend & DB",
  "Cloud, CI/CD & AI",
  "Languages",
];

export const education = {
  degree: "B.Sc. in Computer Science and Engineering",
  school: "Ahsanullah University of Science & Technology",
  schoolUrl: "https://aust.edu/",
  period: "2015 – 2019",
};

export const spanishFlashcards = [
  {
    spanish: "Buenos días",
    english: "Good morning",
    tip: "Use before midday in Spain — formal and friendly.",
  },
  {
    spanish: "¿Dónde está la estación?",
    english: "Where is the station?",
    tip: "Estación is feminine: la estación.",
  },
  {
    spanish: "Me gustaría un café, por favor",
    english: "I would like a coffee, please",
    tip: "Me gustaría is politer than quiero in cafés.",
  },
  {
    spanish: "¿Cuánto cuesta?",
    english: "How much does it cost?",
    tip: "Handy in markets; combine with numbers practice.",
  },
];

export type SaasPlan = "all" | "starter" | "growth" | "scale";

export const saasPreviewData: Record<
  SaasPlan,
  { mrr: number; arr: number; churn: number; nrr: number; trend: number[] }
> = {
  all: { mrr: 42800, arr: 513600, churn: 2.4, nrr: 108, trend: [38, 40, 41, 42, 43, 44, 43] },
  starter: { mrr: 12400, arr: 148800, churn: 3.1, nrr: 102, trend: [10, 11, 11, 12, 12, 12, 12] },
  growth: { mrr: 18600, arr: 223200, churn: 2.2, nrr: 111, trend: [15, 16, 17, 17, 18, 19, 19] },
  scale: { mrr: 11800, arr: 141600, churn: 1.8, nrr: 115, trend: [13, 13, 13, 13, 13, 13, 12] },
};

export function resolveUsedInLabel(id: string): string {
  const exp = experience.find((e) => e.id === id);
  if (exp) return exp.company;
  const proj = projects.find((p) => p.id === id);
  if (proj) return proj.title;
  return id;
}