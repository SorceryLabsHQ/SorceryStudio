/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://docs.sorcery-studio.com"
).replace(/\/+$/, "");
export const SITE_NAME = "Sorcery Docs";
export const OG_IMAGE = {
  url: "/assets/sorcery-studio.png",
  width: 3088,
  height: 1962,
  alt: "Sorcery Studio — the agentic bioinformatics harness",
};

export const BASE_KEYWORDS = [
  "Sorcery Studio",
  "bioinformatics documentation",
  "bioinformatics workflow",
  "computational biology",
  "genomics analysis",
  "AI bioinformatics",
  "agentic bioinformatics",
  "node-based pipeline",
  "scientific workflow",
  "runbook",
];

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noindex?: boolean;
};

/** Shared per-page metadata: canonical URL, Open Graph, Twitter card. */
export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
  noindex = false,
}: PageMetadataOptions): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords: [...BASE_KEYWORDS, ...keywords],
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
