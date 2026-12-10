/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import Link from "next/link";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { baseOptions } from "@/lib/layout.shared";
import { LABS_URL } from "@/lib/config";
import { OG_IMAGE, SITE_URL, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Sorcery Docs — The Agentic Bioinformatics Harness",
  description:
    "Everything you need for the agentic bioinformatics harness — Sorcery Studio desktop app, Sorcery Bot mobile client, Sorcery Hub, and your Labs account.",
  path: "/",
  keywords: ["sorcery studio docs", "bioinformatics documentation", "getting started"],
});

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Sorcery Docs",
      url: SITE_URL,
      publisher: { "@type": "Organization", name: "Sorcery Labs" },
    },
    {
      "@type": "SoftwareApplication",
      name: "Sorcery Studio",
      applicationCategory: "ScientificApplication",
      operatingSystem: "macOS, Windows, Linux",
      description:
        "The agentic bioinformatics harness — AI builds the pipeline, you own every parameter.",
      url: "https://sorcery-labs.com/studio",
      image: `${SITE_URL}${OG_IMAGE.url}`,
    },
  ],
};

const PRODUCTS = [
  {
    index: "01",
    name: "Sorcery Studio",
    description:
      "The desktop IDE — pipelines, notebooks, and visualization on one canvas, running entirely on your machine.",
    href: "/docs/sorcery-studio",
    logo: "/logos/sorcery-studio-logo.svg",
    logoDark: "/logos/sorcery-studio-logo-dark.svg",
  },
  {
    index: "02",
    name: "Sorcery Bot",
    description:
      "The mobile client — monitor and steer long-running analyses from your phone over the relay.",
    href: "/docs/sorcery-bot",
    logo: "/logos/ss-bot-light.svg",
    logoDark: "/logos/ss-bot.svg",
  },
  {
    index: "03",
    name: "Sorcery Hub",
    description:
      "The package registry — community node packs, tools, and published runbooks that extend the studio.",
    href: "/docs/sorcery-hub",
    logo: "/logos/ss-hub-light.svg",
    logoDark: "/logos/ss-hub.svg",
  },
];

export default function HomePage() {
  return (
    <HomeLayout {...baseOptions()}>
      <main className="mx-auto w-full max-w-7xl flex-1 px-6 sm:px-8">
        <section className="relative overflow-hidden border-x border-b border-fd-border">
          {/* eslint-disable @next/next/no-img-element */}
          <img
            src="/assets/notebook-share.png"
            alt=""
            className="absolute inset-0 h-full w-full translate-x-[5%] object-cover object-bottom"
          />
          {/* eslint-enable @next/next/no-img-element */}
          {/* theme-aware veil — lets the screenshot show through */}
          <div className="absolute inset-0 bg-fd-background/30" />
          {/* grain texture — inline SVG turbulence noise */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-15 mix-blend-soft-light"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E\")",
            }}
          />
          {/* legibility scrim — near-solid on the left, fades to nothing
           * toward the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-fd-background from-25% via-fd-background/70 via-55% to-transparent" />
          <div className="relative px-6 pb-16 pt-14 sm:px-10 sm:pt-20">
            <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.22em] text-fd-muted-foreground">
              <span>Sorcery Labs</span>
              <span className="hidden sm:inline">Documentation</span>
            </div>
            <h1 className="mt-10 max-w-4xl font-serif text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.03em]">
              The agentic harness
              <br />
              for computational biology.
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-7 text-fd-muted-foreground">
              Docs for Sorcery Studio, Sorcery Bot, Sorcery Hub, and Labs —
              AI builds the pipeline, you own every parameter.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/docs"
              className="bg-fd-primary px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fd-primary-foreground transition-colors hover:bg-fd-primary/80"
            >
              Get started
            </Link>
            <a
              href={`${LABS_URL}/login`}
              target="_blank"
              rel="noreferrer"
              className="border border-fd-border bg-fd-background/50 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] backdrop-blur-sm transition-colors hover:bg-fd-accent"
            >
              Create Sorcery account
            </a>
          </div>
          </div>
        </section>

        <section className="border-x border-b border-fd-border">
          <header className="flex items-baseline justify-between border-b border-fd-border px-6 py-5 sm:px-10">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-[12px] text-fd-muted-foreground">
                01
              </span>
              <h2 className="font-serif text-[clamp(1.6rem,3.4vw,2.6rem)] font-semibold tracking-tight">
                The products
              </h2>
            </div>
            <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.2em] text-fd-muted-foreground sm:inline">
              Pick a product to explore
            </span>
          </header>
          <div className="grid divide-y divide-fd-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {PRODUCTS.map((p) => (
              <Link
                key={p.name}
                href={p.href}
                className="group flex flex-col px-6 py-8 transition-colors hover:bg-fd-accent/50 sm:px-10 sm:py-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-fd-muted-foreground">
                    {p.index}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.logo}
                    alt=""
                    className="h-7 w-auto max-w-36 object-contain opacity-80 dark:hidden"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.logoDark}
                    alt=""
                    className="hidden h-7 w-auto max-w-36 object-contain opacity-80 dark:block"
                  />
                </div>
                <span className="mt-4 font-serif text-[22px] font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4">
                  {p.name}
                </span>
                <span className="mt-2 text-[13.5px] leading-6 text-fd-muted-foreground">
                  {p.description}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/sorcery-studio.png"
            alt="Sorcery Studio"
            className="h-[50vh] w-screen max-w-none object-cover object-top"
            style={{
              position: "relative",
              left: "50%",
              transform: "translateX(-50%)",
            }}
          />
        </section>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-x border-b border-fd-border px-6 py-5 sm:px-10">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fd-muted-foreground">
          © 2026 Sorcery Labs, Inc.
        </span>
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {[
            { label: "Terms", href: `${LABS_URL}/terms` },
            { label: "Privacy", href: `${LABS_URL}/privacy` },
            { label: "Contact", href: "mailto:hello@sorcery-labs.com" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-fd-muted-foreground transition-colors hover:text-fd-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
    </HomeLayout>
  );
}
