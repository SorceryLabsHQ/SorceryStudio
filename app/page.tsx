import Link from "next/link";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { baseOptions } from "@/lib/layout.shared";

const products = [
  {
    title: "Sorcery Studio",
    href: "/docs/sorcery-studio",
    logo: "/logos/studio.svg",
    description:
      "The desktop workbench — node-based bioinformatics pipelines, an agent copilot, and remote access.",
  },
  {
    title: "Bio Bot",
    href: "/docs/bio-bot",
    logo: "/logos/bio-bot.svg",
    description:
      "The mobile companion — chat with your agent, inspect runs, and pair to your Studio over QR.",
  },
  {
    title: "Extension Hub",
    href: "/docs/extension-hub",
    logo: "/logos/hub.svg",
    description:
      "The package registry — publish, browse, and install node packs that extend Studio.",
  },
  {
    title: "Sorcery Labs",
    href: "/docs/sorcery-labs",
    logo: "/logo.svg",
    description:
      "Your account — profile, plan, and billing that follow you across every surface.",
  },
];

export default function HomePage() {
  return (
    <HomeLayout {...baseOptions()}>
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-16">
        <section className="flex flex-col items-start gap-4">
          {/* eslint-disable @next/next/no-img-element */}
          <img src="/logo.svg" alt="Sorcery" className="h-16 w-auto dark:hidden" />
          <img
            src="/logo-dark.svg"
            alt="Sorcery"
            className="hidden h-16 w-auto dark:block"
          />
          {/* eslint-enable @next/next/no-img-element */}
          <h1 className="font-serif text-4xl tracking-tight">
            Sorcery Documentation
          </h1>
          <p className="max-w-2xl text-lg text-fd-muted-foreground">
            Everything you need to run bioinformatics workflows with
            Sorcery — from the Studio desktop app to the Bio Bot mobile
            client and the Extension Hub.
          </p>
          <div>
            <Link
              href="/docs"
              className="mt-2 inline-flex items-center rounded-lg bg-fd-primary px-4 py-2 font-medium text-fd-primary-foreground"
            >
              Get started
            </Link>
          </div>
        </section>
        <section className="grid gap-4 sm:grid-cols-2">
          {products.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="flex gap-4 rounded-xl border border-fd-border bg-fd-card p-6 transition-colors hover:bg-fd-accent"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.logo} alt="" className="size-10 shrink-0" />
              <div>
                <h2 className="mb-1 font-semibold">{p.title}</h2>
                <p className="text-sm text-fd-muted-foreground">
                  {p.description}
                </p>
              </div>
            </Link>
          ))}
        </section>
      </main>
    </HomeLayout>
  );
}
