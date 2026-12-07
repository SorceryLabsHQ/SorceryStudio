/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import { source } from "@/lib/source";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { baseOptions } from "@/lib/layout.shared";

/* sidebar tab icons — [light, dark] image pairs. Studio uses the brand
 * mark from the navbar; Bot and Hub reuse their homepage icons. */
const TAB_ICONS: Record<string, [string, string]> = {
  "/docs/sorcery-studio": ["/logo.svg", "/logo-dark.svg"],
  "/docs/sorcery-bot": [
    "/cards/icon-15-light.svg",
    "/cards/icon-15-dark.svg",
  ],
  "/docs/sorcery-hub": [
    "/cards/icon-20-light.svg",
    "/cards/icon-20-dark.svg",
  ],
};

export default function Layout({ children }: LayoutProps<"/docs">) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      tabs={{
        transform(option) {
          const icons = TAB_ICONS[option.url];
          if (!icons) return option;
          return {
            ...option,
            icon: (
              <>
                {/* eslint-disable @next/next/no-img-element */}
                <img
                  src={icons[0]}
                  alt=""
                  className="size-full object-contain dark:hidden"
                />
                <img
                  src={icons[1]}
                  alt=""
                  className="hidden size-full object-contain dark:block"
                />
                {/* eslint-enable @next/next/no-img-element */}
              </>
            ),
          };
        },
      }}
      {...baseOptions()}
    >
      {children}
    </DocsLayout>
  );
}
