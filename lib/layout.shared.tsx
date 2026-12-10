/* Copyright (c) 2026 Sorcery Labs, Inc. Licensed under the MIT License. */

import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          {/* eslint-disable @next/next/no-img-element */}
          <img src="/logo.svg" alt="" className="-my-2 h-8 w-auto dark:hidden" />
          <img
            src="/logo-dark.svg"
            alt=""
            className="-my-2 hidden h-8 w-auto dark:block"
          />
          {/* eslint-enable @next/next/no-img-element */}
          <span className="font-serif font-semibold tracking-tight">Sorcery Docs</span>
        </>
      ),
    },
    links: [
      {
        text: "Changelog",
        url: "/changelog",
      },
    ],
  };
}
