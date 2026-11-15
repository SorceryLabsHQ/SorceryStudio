import type { Metadata } from "next";
import { Geist_Mono, Poppins, Young_Serif } from "next/font/google";
import { RootProvider } from "fumadocs-ui/provider/next";
import { TopBanner } from "@/components/top-banner";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const youngSerif = Young_Serif({
  variable: "--font-young-serif",
  subsets: ["latin"],
  weight: "400",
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
    "Documentation for the Sorcery platform — Studio, Bio Bot, and the Extension Hub.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${youngSerif.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <TopBanner />
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
