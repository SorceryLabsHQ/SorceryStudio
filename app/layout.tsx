/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import type { Metadata } from "next";
import { Archivo, Geist_Mono, Poppins } from "next/font/google";
import { RootProvider } from "fumadocs-ui/provider/next";
import { ConsentBanner } from "@/components/consent-banner";
import { Telemetry } from "@/components/telemetry";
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
  title: {
    template: "%s | Sorcery Docs",
    default: "Sorcery Docs",
  },
  description:
    "Documentation for the Sorcery platform — Studio, Sorcery Bot, and the Sorcery Hub.",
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
