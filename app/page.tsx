import Link from "next/link";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { baseOptions } from "@/lib/layout.shared";
import { ArrowRight, ExternalLink, UserPlus } from "lucide-react";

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
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/docs"
              className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-fd-primary px-4 py-2 font-medium text-fd-primary-foreground"
            >
              Get started
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="https://sorcery-labs.com/signup"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 font-medium text-fd-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
            >
              <UserPlus className="size-4" />
              Create Sorcery account
            </a>
            <a
              href="https://sorcery-labs.com"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-fd-border px-4 py-2 font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
            >
              Sorcery Labs
              <ExternalLink className="size-4" />
            </a>
          </div>
        </section>
      </main>
    </HomeLayout>
  );
}
