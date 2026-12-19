import { experience, site, socials } from "../data/site";

/*
  Everything that ends up in <head>: titles, canonical/OG/Twitter values and
  JSON-LD. Functions are pure and take the site's base URL explicitly so they
  can be unit-tested without Astro.
*/

export type JsonLdValue = string | number | boolean | null | JsonLdRecord | JsonLdValue[];
export type JsonLdRecord = { [key: string]: JsonLdValue };

export interface PageMeta {
  /** Omit for the home title, "Name — Role in Location". */
  title?: string;
  description: string;
  path: string;
  noindex?: boolean;
}

export const pageMeta = {
  home: { description: site.description, path: "/" },
  notFound: {
    title: "Page not found",
    description: "This page doesn't exist or has moved.",
    path: "/404/",
    noindex: true,
  },
} as const satisfies Record<string, PageMeta>;

/**
 * Default share image, served from public/. Social sites cache images by URL, so rename the
 * file when the picture changes.
 */
export const shareImage = {
  path: "/og/mohamed-yasser.png",
  width: 1200,
  height: 630,
  alt: `Pixel-art character of ${site.name}, ${site.role}, waving under a night sky`,
} as const;

export function pageTitle(title?: string): string {
  return title ? `${title} — ${site.name}` : `${site.name} — ${site.role} in ${site.location}`;
}

/** Resolves a site-relative path (or passes through an absolute URL). */
export function absoluteUrl(path: string, base: URL | string): string {
  return new URL(path, base).href;
}

export interface PageHeadInput {
  title?: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
  ogType?: "website" | "article" | "profile";
}

export interface PageHead {
  title: string;
  description: string;
  /** Absent when noindex, or when no public URL is configured (dev). */
  canonical?: string;
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  noindex: boolean;
  ogType: NonNullable<PageHeadInput["ogType"]>;
}

/**
 * @param site The configured public URL (Astro.site). Undefined in dev.
 * @param fallback Base for asset URLs when `site` is unset (the dev origin).
 */
export function pageHead(input: PageHeadInput, site: URL | undefined, fallback: URL): PageHead {
  const noindex = input.noindex ?? false;
  const base = site ?? fallback;
  const customImage = input.image !== undefined;

  return {
    title: pageTitle(input.title),
    description: input.description,
    canonical: site && !noindex ? absoluteUrl(input.path, site) : undefined,
    image: absoluteUrl(input.image ?? shareImage.path, base),
    imageAlt: input.imageAlt ?? shareImage.alt,
    imageWidth: customImage ? undefined : shareImage.width,
    imageHeight: customImage ? undefined : shareImage.height,
    noindex,
    ogType: input.ogType ?? "website",
  };
}

/** JSON for a <script type="application/ld+json">; escapes "<" so content can't close the tag. */
export function serializeJsonLd(data: JsonLdRecord): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function jsonLdGraph(nodes: JsonLdRecord[]): JsonLdRecord {
  return { "@context": "https://schema.org", "@graph": nodes };
}

const personId = (base: URL | string) => absoluteUrl("/#person", base);
const websiteId = (base: URL | string) => absoluteUrl("/#website", base);

export function personJsonLd(base: URL | string): JsonLdRecord {
  const current = experience[0];
  const person: JsonLdRecord = {
    "@type": "Person",
    "@id": personId(base),
    name: site.name,
    jobTitle: site.role,
    description: site.description,
    url: absoluteUrl("/", base),
    image: absoluteUrl(shareImage.path, base),
    homeLocation: { "@type": "Place", name: site.location },
    sameAs: socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
  };

  if (current) {
    person.worksFor = { "@type": "Organization", name: current.company };
  }

  return person;
}

export function websiteJsonLd(base: URL | string): JsonLdRecord {
  return {
    "@type": "WebSite",
    "@id": websiteId(base),
    url: absoluteUrl("/", base),
    name: site.name,
    inLanguage: "en",
    author: { "@id": personId(base) },
  };
}

export function homeJsonLd(base: URL | string): JsonLdRecord {
  return jsonLdGraph([
    {
      "@type": "ProfilePage",
      url: absoluteUrl("/", base),
      name: pageTitle(),
      inLanguage: "en",
      mainEntity: { "@id": personId(base) },
      isPartOf: { "@id": websiteId(base) },
    },
    personJsonLd(base),
    websiteJsonLd(base),
  ]);
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
  base: URL | string
): JsonLdRecord {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path, base),
    })),
  };
}

export interface CaseStudyInput {
  title: string;
  summary: string;
  path: string;
  stack: string[];
}

export function caseStudyJsonLd(input: CaseStudyInput, base: URL | string): JsonLdRecord {
  return jsonLdGraph([
    {
      "@type": "Article",
      headline: input.title,
      description: input.summary,
      url: absoluteUrl(input.path, base),
      mainEntityOfPage: absoluteUrl(input.path, base),
      image: absoluteUrl(shareImage.path, base),
      inLanguage: "en",
      keywords: input.stack.join(", "),
      // Spelled out because the full Person node only exists on the home page.
      author: {
        "@type": "Person",
        "@id": personId(base),
        name: site.name,
        url: absoluteUrl("/", base),
      },
      isPartOf: { "@id": websiteId(base) },
    },
    breadcrumbJsonLd(
      [
        { name: site.name, path: "/" },
        { name: input.title, path: input.path },
      ],
      base
    ),
  ]);
}
