/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import { Download } from "lucide-react";
import ReactMarkdown from "react-markdown";

import { listReleases } from "@/lib/releases";
import { pageMetadata } from "@/lib/seo";

/* real OS marks (simple-icons paths) — fill=currentColor so they ride
 * the same text color the lucide glyphs used */
const AppleIcon = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={p.className}>
    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
  </svg>
);
const WindowsIcon = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={p.className}>
    <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24v11.4l-13.051-1.951" />
  </svg>
);
/* Font Awesome's Tux silhouette — the classic Linux mark; reads far
 * better at chip size than the detailed simple-icons variant */
const LinuxIcon = (p: { className?: string }) => (
  <svg viewBox="0 0 448 512" fill="currentColor" aria-hidden className={p.className}>
    <path d="M220.8 123.3c1 .5 1.8 1.7 3 1.7 1.1 0 2.8-.4 2.9-1.5 .2-1.4-1.9-2.3-3.2-2.9-1.7-.7-3.9-2.4-5.7-.8-1.1 1.1-2.3 3.5-1.1 5 1.1 1.5 2.4 1.7 4 1.5zm-21.3 46.2c1.6-1.6 1.8-4.1.4-5.8-1.1-1.4-3.1-2.5-4.8-1.9s-2.9 2.2-3 4c-.3 2.7 1.3 5.3 3.2 5.6 1.6.2 3.3-.7 4.2-1.9zm54.7-20.6c-.3 2.3-2.3 3.1-4.2 3-1.1 0-2.4-.3-3.3-1-1.2-.9-1.5-2.5-.9-3.8 .7-1.2 1.9-1.5 3.3-1.4 2.7.2 5.4 1.7 5.1 3.2zm-159.4 95.8c-2.7-1.2-2.9-4.2-4.3-6.3-.8-1.4-2.2-2.8-3-4.2-.7-1.4-.8-3.7-.8-5.3 0-1.7-1.5-3.4-2.7-4.7-5.3-6.1-11.9-18.8-16.7-21.1-1.7-.9-4.1-1-5.9-1.4-1.4-.3-2.6-.7-3.8-1.3-.6-.3-1.5-.6-1.5-1.4-.1-.9 .2-1.6 .2-2.3 .1-2.7 .9-5.1 2.1-7.3 .7-1.4 1.5-2.9 1.6-4.7 .2-1.6 .3-3.2 .5-4.7 .1-.7 .2-1.4 .2-2.1 .1-1.7 .2-3.5 .2-5.2 .1-1.4 .4-2.8 .4-4.3 .1-1.6 .2-3.4 .5-4.8 .1-1.5 .6-2.9 .8-4.3 .4-2 .6-4.1 1-6 .6-2.8 1.3-5.6 2.2-8.3 .4-1.4 .8-3 1.4-4.3 1.2-2.6 1.9-5.5 2.9-8.2 .9-2.6 1.6-5.4 3.7-7.2 1.7-1.4 3.6-2.7 5.6-4 3.9-2.8 7.5-6.5 10-10.5 1.7-2.7 3-5.6 4.3-8.4 2.1-4.3 4.7-8.7 9.1-10.8 6.3-3 13.5-3.5 20.3-3.6 4.4-.1 9.1-.2 13.5-.2 2.1 0 4.7 0 6.7 .3 1.4 .3 3.2 .7 4.4-.4 1.6-.5 3.4-.2 5.2-.5 1.1-.2 2.2-.6 3.3-.7 2.3-.1 4.4 .2 6.6 .7 2.2 .7 4.2 1.4 6.5 1.9 1.7 .4 3.6 .5 5.4 .8 2.9 .5 5.7 1.7 8.2 2.9 2.5 1.2 4.7 2.9 7.1 4.3 1.3 .7 2.6 1.6 3.9 2.4 2.6 1.5 5.3 2.9 7.9 4.5 1.9 1.2 3.4 2.7 5.3 3.9 2.6 1.8 4.4 4.5 6.3 7 1.6 1.9 3.1 3.9 4.8 5.7 1.3 1.5 1.3 3.2 1.8 5 .8 2.6 .5 5.8 .5 8.8 0 3-.3 6-.3 9.1 0 5.3 .5 10.7 .3 16 .1 4.1-.2 8.2 .1 12.4 .2 2.4 .1 4.7 .2 7.1 .6 2.7 .4 5.5 .9 8.2 1.4 1.3 .3 3.2 .6 4.4 1 .7 .3 1.5 .3 2.3 .4 1.3 .2 2.6 .5 3.9 .7 2 .4 4.1 .9 6 1.3 1.4 .3 3 .5 4.3 1.1 2.1 1 3.7 2.6 5.2 4.4 1.9 2.1 3.9 4 5.7 6.1 1.1 1.4 2.2 3.1 4.3 4.1 2.7 1.1 4.9 3.1 6.6 5.6 1.5 2.5 2.9 5 4.4 7.4 .5 1 1.1 1.8 1.3 2.9 .6 2.9 2 5.4 2.6 8.2 .3 1.5 .4 2.8 .7 4.3 .4 2.2 1.2 4.3 1.7 6.4 .9 4.2 2.5 8.1 3.6 12.2 .5 1.8 .8 3.6 1.3 5.3 .4 1.3 .4 2.4 .4 3.6 .1 1.4 .2 2.7 .2 4.1 .1 1.2 .5 2.4 .6 3.6 .3 4.5 1.3 9.1 1.4 13.7 .2 4.7-.1 9.4-.7 14-.3 1.8-1.1 3.8-2.5 4.7-1.9 1.4-4.1 2.3-6.6 3-1.2 .4-2.7 .6-4 1.1-.6 .2-1.1 .5-1.6 .7-2.9 1-5.9 1.7-9 2.2-.8 .1-1.7 .2-2.5 .3-1.2 .1-2.4 .2-3.6 .3-1.8 .2-3.5 .4-5.3 .6-1.7 .1-3.3 0-5 .1-2 .1-4 0-6 .1-1.3 .1-2.6 0-3.9 .1-1.4 .1-2.8 0-4.2 .2-3.4 .3-6.8 1-10.2 1.4-1.4 .2-2.7 .4-4.1 .5-1.6 .2-3.3 .1-5 .4-1 .2-2.2 .3-3.1 .5-.4 .1-.7 .3-1 .4-.7 .4-1.5 .3-2.4 .5-.9 .3-1.7 .3-2.6 .4-.9 .2-1.6 1.1-2.3 1.6-2.6 1.6-4.7 4.2-6.7 6.7-.9 1.2-2.2 2.3-3.4 3.4-1.3 1.4-2.4 2.6-3.9 3.7-2.2 1.7-4.5 3.6-7.1 4.8-4.7 1.9-9.8 3.1-14.9 3.6-3.9 .5-7.8 1.5-11.8 1.8-1.2 .1-2.4 .1-3.6 .1-1.7 0-3.3-.3-4.9-.7-3.6-1.1-6.9-2.8-10.5-4-1.5-.5-3.2-.4-4.7-.8-1.5-.4-2.7-1-4.1-1.6-1.2-.4-2.6-.7-3.7-1.4-1.7-1-3-2.4-4.4-3.8-1.8-1.6-2.7-4-4.5-5.6-1.9-1.5-4-2.9-6.1-4.1-3.2-1.8-6.6-3.2-10.1-4.3-1.5-.5-2.7-1-4.1-1.3-2.6-.6-4.9-1.3-7.4-2-1.6-.4-3.2-.6-4.7-.9-2.6-.4-5-1.3-7.4-2.2-2.5-1-4.8-1.7-7.3-2.4-1.3-.3-2.4-.6-3.5-1.2-2.8-1.4-5.4-3.1-7.6-5.3-.9-1-1.5-2-2.4-2.9-.5-.6-1.3-1.1-1.8-1.6-.4-.4-.9-.7-1.4-1-.4-.3-1.1-.5-1.6-.8z" />
  </svg>
);

/* blocking route — the release list is request-time data (fresh upload
 * → visible immediately) and the page is small, so opt out of
 * prerendering rather than stream a Suspense shell */
export const instant = false;

export const metadata = pageMetadata({
  title: "Changelog",
  description: "Sorcery Studio desktop releases, newest first.",
  path: "/changelog",
  keywords: ["changelog", "releases", "download"],
});

const PLATFORM_META: Record<
  string,
  { label: string; icon: (p: { className?: string }) => React.ReactNode }
> = {
  mac: { label: "macOS", icon: AppleIcon },
  windows: { label: "Windows", icon: WindowsIcon },
  linux: { label: "Linux", icon: LinuxIcon },
};

/* variant suffix → chip label ("mac-arm64" → macOS · arm64); unknown
 * suffixes print verbatim so future formats don't need a code change */
const VARIANT_LABELS: Record<string, string> = {
  arm64: "arm64",
  x64: "x64",
  appimage: "AppImage",
  deb: ".deb",
  rpm: ".rpm",
  flatpak: "Flatpak",
};

const PLATFORM_ORDER = [
  "mac", "mac-arm64", "mac-x64",
  "windows", "windows-x64", "windows-arm64",
  "linux", "linux-appimage", "linux-deb", "linux-rpm", "linux-flatpak",
];

const platformKeys = (platforms: Record<string, unknown>) =>
  Object.keys(platforms).sort(
    (a, b) =>
      (PLATFORM_ORDER.indexOf(a) === -1 ? 99 : PLATFORM_ORDER.indexOf(a)) -
      (PLATFORM_ORDER.indexOf(b) === -1 ? 99 : PLATFORM_ORDER.indexOf(b))
  );

const fmtSize = (n: number) =>
  n > 1 << 20 ? `${(n / (1 << 20)).toFixed(1)} MB` : `${Math.round(n / 1024)} KB`;

const fmtDate = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

export default async function ChangelogPage() {
  const releases = await listReleases();

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-16 sm:px-10">
      <header className="border-b border-fd-border pb-8">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-fd-muted-foreground">
          Sorcery Studio · Desktop
        </div>
        <h1 className="mt-2 font-serif text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-none tracking-[-0.03em]">
          Changelog
        </h1>
        <p className="mt-3 max-w-xl text-[14px] leading-6 text-fd-muted-foreground">
          Every released build of Sorcery Studio — what changed and the
          installers for macOS, Windows, and Linux.
        </p>
      </header>

      {releases.length === 0 && (
        <p className="mt-12 border border-dashed border-fd-border py-14 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-fd-muted-foreground">
          No published releases yet
        </p>
      )}

      <ol className="mt-2">
        {releases.map((r, i) => (
          <li key={r.version} className="border-b border-fd-border py-8">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <span className="w-8 font-mono text-[12px] text-fd-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="font-serif text-2xl font-semibold tracking-tight">
                v{r.version}
              </h2>
              {r.published_at && (
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fd-muted-foreground">
                  {fmtDate(r.published_at)}
                </span>
              )}
              {i === 0 && (
                <span className="border border-fd-primary px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em]">
                  Latest
                </span>
              )}
            </div>

            {r.notes && (
              <div className="prose prose-sm ml-12 mt-3 max-w-2xl text-[13.5px] leading-6 text-fd-muted-foreground prose-p:my-1.5 prose-a:text-fd-primary prose-ul:my-1.5 prose-li:my-0 prose-headings:text-fd-foreground prose-h1:mb-2 prose-h1:mt-0 prose-h1:text-xl prose-h2:mb-1.5 prose-h2:mt-3 prose-h2:text-lg prose-h3:mb-1 prose-h3:mt-2 prose-h3:text-base prose-code:rounded prose-code:bg-fd-muted prose-code:px-1 prose-code:font-mono prose-code:text-xs prose-pre:bg-fd-muted">
                <ReactMarkdown>{r.notes}</ReactMarkdown>
              </div>
            )}

            {Object.keys(r.platforms ?? {}).length > 0 && (
              <div className="ml-12 mt-4 flex flex-wrap gap-2">
                {platformKeys(r.platforms).map((key) => {
                  const [base, variant] = key.split("-", 2);
                  const meta = PLATFORM_META[base];
                  const a = r.platforms[key];
                  if (!meta || !a) return null;
                  const Icon = meta.icon;
                  const variantLabel = variant
                    ? (VARIANT_LABELS[variant] ?? variant)
                    : null;
                  return (
                    <a
                      key={key}
                      href={a.url}
                      className="flex items-center gap-2 border border-fd-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors hover:bg-fd-accent"
                    >
                      <Icon className="size-3.5" />
                      {meta.label}
                      {variantLabel && (
                        <span className="text-fd-primary">
                          {variantLabel}
                        </span>
                      )}
                      <span className="text-fd-muted-foreground">
                        {fmtSize(a.size)}
                      </span>
                      <Download className="size-3" />
                    </a>
                  );
                })}
              </div>
            )}
          </li>
        ))}
      </ol>
    </main>
  );
}
