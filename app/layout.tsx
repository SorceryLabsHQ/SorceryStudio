/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import type { Metadata } from "next";
import { Archivo, Geist_Mono, Poppins } from "next/font/google";
import { RootProvider } from "fumadocs-ui/provider/next";
import { ConsentBanner } from "@/components/consent-banner";
import { Telemetry } from "@/components/telemetry";
import { BASE_KEYWORDS, OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  /* static family, not variable — the display + text weights */
  weight: ["400", "500", "600", "700"],
});

/* display face — Archivo is Sorcery Studio's heading/UI grotesque */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Sorcery Docs",
    default: "Sorcery Docs — The Agentic Bioinformatics Harness",
  },
  description:
    "Documentation for the agentic bioinformatics harness — Sorcery Studio desktop app, Sorcery Bot mobile client, Sorcery Hub, and Sorcery Labs account.",
  keywords: BASE_KEYWORDS,
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${archivo.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <RootProvider>{children}</RootProvider>
        <Telemetry />
        <ConsentBanner />
      </body>
    </html>
  );
}
