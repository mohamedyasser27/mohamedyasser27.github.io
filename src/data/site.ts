import type * as SimpleIcons from "simple-icons";

// Single source of truth for everything on the home page.
// TODO markers mirror the [[FILL]] items in CONTENT.md.

export const site = {
  name: "Mohamed Yasser",
  role: "Full-Stack Engineer",
  tagline: "I start web products and own them.",
  description:
    "Full-stack engineer. Five products started from an empty repository, and still maintained. React and TypeScript on the front, Go and Postgres behind.",
  email: "mohamed.yasser2725@gmail.com",
  location: "Egypt",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/mohamedyasser27" }, // TODO verify handle
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mohamedyasser27/" }, // TODO
  { label: "Email", href: `mailto:${site.email}` },
];

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Selected work" },
  { id: "stack", label: "Stack" },
];

export const bio = [
  "I'm a full-stack engineer at Flash in Egypt, where I've spent two years building the company's web applications.",
  "Most of my work is ownership rather than ticket completion. Five of our applications began as empty repositories that I set up, chose the architecture for, and still maintain, and I'm the largest contributor to a sixth that started two years before I joined. The work runs the full depth of each one: the React and TypeScript people actually use, the GraphQL layer in the middle, and the Go and Postgres underneath.",
  "I'm drawn to the start of things — picking the stack, setting the conventions, writing the first architecture doc. What I've learned is that the interesting part comes after. Living with a project for two years is what tells you which of your early decisions were real and which were just taste.",
];

export interface Role {
  from: string;
  to: string;
  title: string;
  company: string;
  href?: string;
  summary: string;
  points: string[];
  stack: string[];
}

export const experience: Role[] = [
  {
    from: "2024",
    to: "Present",
    title: "Full-Stack Engineer", // TODO confirm title
    company: "Flash",
    href: "https://github.com/useflashapp",
    summary: "Flash builds digital payment products for merchants and consumers in Egypt.",
    points: [
      "Created five applications from the first commit and still own them, including the customer-facing checkout (735 of 794 commits) and the second-generation merchant dashboard (sole author).",
      "Largest contributor to an internal operations console with 19 contributors that predates my joining by two years — 830 of 1,864 commits.",
      "Ship backend Go in a shared 15,600-commit codebase: GraphQL resolvers, domain use cases, Postgres migrations, filtering and pagination, auth token domains.",
      "Built the team's GraphQL filtering and sorting conventions end to end, then packaged them as generators so other engineers ship the same pattern in minutes.",
      "Introduced developer-experience infrastructure across three codebases: architecture guides, automated quality gates, and agent skills encoding team workflows.",
    ],
    stack: ["TypeScript", "React", "Go", "PostgreSQL", "GraphQL", "Vite", "Tailwind"],
  },
  // TODO add anything before September 2024. Your history currently starts abruptly.
];

/** An icon export name from `simple-icons`, e.g. "siRedis". Typos fail type-checking. */
export type SimpleIconName = Extract<keyof typeof SimpleIcons, `si${string}`>;

export interface StackItem {
  name: string;
  /** Export name from `simple-icons`. Omit to render a text-only chip. */
  icon?: SimpleIconName;
  /**
   * Override the Simple Icons brand colour per theme. Needed for brands whose
   * official colour is black or near-black, which would be invisible on one side.
   */
  light?: string;
  dark?: string;
}

export const stack: { label: string; items: StackItem[] }[] = [
  {
    label: "Daily",
    items: [
      { name: "TypeScript", icon: "siTypescript" },
      { name: "React", icon: "siReact", light: "#1F9FBF" },
      { name: "Go", icon: "siGo", light: "#0092B8" },
      { name: "PostgreSQL", icon: "siPostgresql" },
      { name: "GraphQL", icon: "siGraphql" },
      { name: "Tailwind", icon: "siTailwindcss" },
      { name: "Vite", icon: "siVite" },
      { name: "TanStack Query", icon: "siReactquery" },
    ],
  },
  {
    label: "Regularly",
    items: [
      { name: "Node.js", icon: "siNodedotjs" },
      { name: "Bun", icon: "siBun", light: "#14151A", dark: "#FBF0DF" },
      { name: "gqlgen" },
      { name: "Docker", icon: "siDocker" },
      { name: "GitHub Actions", icon: "siGithubactions" },
      { name: "Vitest", icon: "siVitest", light: "#0FA958" },
      { name: "Testing Library", icon: "siTestinglibrary" },
      { name: "MSW", icon: "siMockserviceworker" },
      { name: "Zod", icon: "siZod" },
      { name: "Zustand" },
      { name: "i18next", icon: "siI18next" },
      { name: "Radix", icon: "siRadixui", dark: "#F5F5F5" },
      { name: "Sentry", icon: "siSentry", dark: "#9E86FF" },
      { name: "Ory Kratos", icon: "siOry" },
      { name: "Auth0", icon: "siAuth0" },
    ],
  },
  {
    label: "Worked with",
    items: [
      { name: "Python", icon: "siPython" },
      { name: "Odoo", icon: "siOdoo", dark: "#B98CAC" },
      { name: "Temporal", icon: "siTemporal", dark: "#E8E8EA" },
      { name: "Redis", icon: "siRedis" },
      { name: "OpenTelemetry", icon: "siOpentelemetry", light: "#4F62AD", dark: "#F5A800" },
      { name: "Next.js", icon: "siNextdotjs", dark: "#F5F5F5" },
      { name: "Astro", icon: "siAstro" },
      { name: "GSAP", icon: "siGreensock", light: "#6B9E02" },
      { name: "Flutter", icon: "siFlutter" },
      { name: "Kubernetes", icon: "siKubernetes" },
    ],
  },
];

/**
 * Technologies named in experience or case studies that aren't in the Stack section.
 * Only used to find their logo; a name listed in neither place renders as an initial.
 */
export const otherTech: StackItem[] = [
  { name: "shadcn/ui", icon: "siShadcnui", dark: "#F5F5F5" },
  { name: "GraphQL Codegen", icon: "siGraphql" },
  { name: "GSAP ScrollTrigger", icon: "siGreensock", light: "#6B9E02" },
  { name: "Docusaurus", icon: "siDocusaurus", light: "#2B9A45" },
  { name: "Cloudflare Pages", icon: "siCloudflarepages" },
];
