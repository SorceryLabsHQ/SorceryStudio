import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: "Sorcery",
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
