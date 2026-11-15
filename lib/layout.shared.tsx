import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" className="-my-2 h-8 w-auto" />
          <span className="font-semibold tracking-tight">Sorcery</span>
        </>
      ),
    },
    links: [
      {
        text: "Studio",
        url: "/docs/sorcery-studio",
      },
      {
        text: "Bio Bot",
        url: "/docs/bio-bot",
      },
      {
        text: "Extension Hub",
        url: "/docs/extension-hub",
      },
    ],
  };
}
