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
  {
    from: "2023",
    to: "2024",
    title: "Software Engineer",
    company: "United Grocers",
    summary: "United Grocers, based in Egypt, is the parent company of Seoudi Supermarket.",
    points: [
      "Shipped a React Native grocery app on Magento, including sign-in, cart, Google Maps address detection, and Paymob checkout.",
      "Built a call-center order dashboard with role-based views, helping agents with different permissions enter customer orders faster and with fewer mistakes.",
    ],
    stack: ["React Native", "Magento", "Google Maps"],
  },
];

/** An icon export name from `simple-icons`, e.g. "siRedis". Typos fail type-checking. */
export type SimpleIconName = Extract<keyof typeof SimpleIcons, `si${string}`>;

export interface StackItem {
  name: string;
  /** One plain line saying what it is, shown in the tooltip. */
  description: string;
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
      { name: "TypeScript", description: "JavaScript with static types", icon: "siTypescript" },
      {
        name: "React",
        description: "Library for building user interfaces from components",
        icon: "siReact",
        light: "#1F9FBF",
      },
      {
        name: "Go",
        description: "Compiled language for fast, simple backend services",
        icon: "siGo",
        light: "#0092B8",
      },
      { name: "PostgreSQL", description: "Open-source relational database", icon: "siPostgresql" },
      {
        name: "GraphQL",
        description: "Query language that lets clients ask for exactly the data they need",
        icon: "siGraphql",
      },
      {
        name: "Tailwind",
        description: "CSS framework built from small utility classes",
        icon: "siTailwindcss",
      },
      { name: "Vite", description: "Fast dev server and build tool for web apps", icon: "siVite" },
      {
        name: "TanStack Query",
        description: "Fetches, caches and syncs server data in the UI",
        icon: "siReactquery",
      },
    ],
  },
  {
    label: "Regularly",
    items: [
      {
        name: "Node.js",
        description: "Runtime for running JavaScript on the server",
        icon: "siNodedotjs",
      },
      {
        name: "Bun",
        description: "All-in-one JavaScript runtime, bundler and package manager",
        icon: "siBun",
        light: "#14151A",
        dark: "#FBF0DF",
      },
      { name: "gqlgen", description: "Generates type-safe GraphQL servers in Go" },
      { name: "Docker", description: "Packages apps into portable containers", icon: "siDocker" },
      {
        name: "GitHub Actions",
        description: "Automates builds, tests and deploys from a GitHub repo",
        icon: "siGithubactions",
      },
      {
        name: "Vitest",
        description: "Test runner built on Vite",
        icon: "siVitest",
        light: "#0FA958",
      },
      {
        name: "Testing Library",
        description: "Tests interfaces the way people use them",
        icon: "siTestinglibrary",
      },
      {
        name: "MSW",
        description: "Mocks APIs by intercepting network requests",
        icon: "siMockserviceworker",
      },
      {
        name: "Zod",
        description: "Validates data against TypeScript-first schemas",
        icon: "siZod",
      },
      { name: "Zustand", description: "Small state management library for React" },
      { name: "i18next", description: "Translation and localisation framework", icon: "siI18next" },
      {
        name: "Radix",
        description: "Accessible, unstyled React components",
        icon: "siRadixui",
        dark: "#F5F5F5",
      },
      {
        name: "Sentry",
        description: "Error tracking and performance monitoring",
        icon: "siSentry",
        dark: "#9E86FF",
      },
      { name: "Ory Kratos", description: "Self-hosted login and user management", icon: "siOry" },
      { name: "Auth0", description: "Hosted login and authorisation service", icon: "siAuth0" },
    ],
  },
  {
    label: "Worked with",
    items: [
      {
        name: "Python",
        description: "General-purpose language for scripts, services and data",
        icon: "siPython",
      },
      {
        name: "Odoo",
        description: "Open-source suite of business apps, including ERP",
        icon: "siOdoo",
        dark: "#B98CAC",
      },
      {
        name: "Temporal",
        description: "Runs long workflows that survive crashes and retries",
        icon: "siTemporal",
        dark: "#E8E8EA",
      },
      {
        name: "Redis",
        description: "In-memory data store for caching and queues",
        icon: "siRedis",
      },
      {
        name: "OpenTelemetry",
        description: "Open standard for traces, metrics and logs",
        icon: "siOpentelemetry",
        light: "#4F62AD",
        dark: "#F5A800",
      },
      {
        name: "Next.js",
        description: "React framework with routing and server rendering",
        icon: "siNextdotjs",
        dark: "#F5F5F5",
      },
      {
        name: "Astro",
        description: "Framework for fast, content-focused sites, including this one",
        icon: "siAstro",
      },
      {
        name: "GSAP",
        description: "JavaScript animation library",
        icon: "siGreensock",
        light: "#6B9E02",
      },
      {
        name: "Flutter",
        description: "Toolkit for building mobile, web and desktop apps from one codebase",
        icon: "siFlutter",
      },
      {
        name: "Kubernetes",
        description: "Runs and scales containers across many machines",
        icon: "siKubernetes",
      },
    ],
  },
];

/**
 * Technologies named in experience or case studies that aren't in the Stack section.
 * Only used to find their logo and description; a name listed in neither place renders as
 * an initial with no tooltip.
 */
export const otherTech: StackItem[] = [
  {
    name: "React Native",
    description: "Builds native mobile apps with React",
    icon: "siReact",
    light: "#1F9FBF",
  },
  { name: "Magento", description: "E-commerce platform for online stores" },
  {
    name: "Google Maps",
    description: "Maps, places and address lookup",
    icon: "siGooglemaps",
  },
  {
    name: "shadcn/ui",
    description: "Copy-in React components built with Tailwind",
    icon: "siShadcnui",
    dark: "#F5F5F5",
  },
  {
    name: "GraphQL Codegen",
    description: "Generates typed code from GraphQL schemas and queries",
    icon: "siGraphql",
  },
  {
    name: "GSAP ScrollTrigger",
    description: "GSAP plugin that ties animations to scrolling",
    icon: "siGreensock",
    light: "#6B9E02",
  },
  {
    name: "Docusaurus",
    description: "Static site generator for documentation",
    icon: "siDocusaurus",
    light: "#2B9A45",
  },
  {
    name: "Cloudflare Pages",
    description: "Hosting for static sites on Cloudflare's network",
    icon: "siCloudflarepages",
  },
  { name: "next-intl", description: "Translations for Next.js apps" },
  { name: "Octokit", description: "GitHub's official API client" },
];
