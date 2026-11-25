/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import Link from "fumadocs-core/link";
import type { ReactNode } from "react";
import { Wireframe, type WireframeKind } from "@/components/wireframe";

/* Feature card with a cover illustration — the looseleaf sketch icons
 * live in /public/cards as -light/-dark pairs (same convention as the
 * landing page): pass the base path and the dark variant renders in
 * dark mode. Image on top, title + body below; the whole card is the
 * link, matching fumadocs' Card chrome so it drops into a <Cards>
 * grid. */
export function ImageCard({
  title,
  href,
  image,
  cover,
  sketch,
  children,
}: {
  title: ReactNode;
  href: string;
  /** base path without extension — ${image}-light.svg / -dark.svg */
  image?: string;
  /** direct image path (screenshot) — fills the band edge to edge,
   *  used in both color schemes instead of the icon pair */
  cover?: string;
  /** skeleton mock (theme-picker style) instead of an image */
  sketch?: WireframeKind;
  children?: ReactNode;
}) {
  return (
    <Link
      href={href}
      data-card
      className="group block overflow-hidden border bg-fd-card text-fd-card-foreground no-underline transition-colors hover:bg-fd-accent/80 @max-lg:col-span-full"
    >
      <div
        className={`not-prose flex items-center justify-center overflow-hidden border-b bg-fd-muted/40 ${cover ? "h-36" : "h-20 p-2"}`}
      >
        {sketch ? (
          <Wireframe kind={sketch} />
        ) : cover ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={cover}
            alt=""
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${image}-light.svg`}
              alt=""
              className="max-h-full max-w-full object-contain dark:hidden"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${image}-dark.svg`}
              alt=""
              className="hidden max-h-full max-w-full object-contain dark:block"
            />
          </>
        )}
      </div>
      <div className="p-3">
        <h3 className="not-prose mb-0.5 font-heading text-sm font-medium">{title}</h3>
        {children ? (
          <div className="text-xs text-fd-muted-foreground prose-no-margin">
            {children}
          </div>
        ) : null}
      </div>
    </Link>
  );
}
