/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

import { initPostHog, track } from "@/lib/posthog";

// Pageview on every client navigation (query string included — utm
// params and in-page search state ride along), time-on-page on
// hide/unload, outbound-link clicks. Autocapture, rage/dead clicks and
// masked session recording come from posthog-js config in
// lib/posthog.ts.
export function Telemetry() {
  const pathname = usePathname();
  const enteredAt = React.useRef(0);

  React.useEffect(() => {
    void initPostHog();
  }, []);

  React.useEffect(() => {
    enteredAt.current = Date.now();
    track("$pageview", {
      $current_url: window.location.origin + pathname + window.location.search,
    });
  }, [pathname]);

  React.useEffect(() => {
    const leave = () => {
      if (!enteredAt.current) return;
      track("page_left", {
        path: pathname,
        ms: Date.now() - enteredAt.current,
      });
      enteredAt.current = 0;
    };
    const onHide = () => document.visibilityState === "hidden" && leave();
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", leave);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", leave);
    };
  }, [pathname]);

  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = e.target as Element | null;
      if (!el || !(el instanceof Element)) return;
      const a = el.closest("a[href]") as HTMLAnchorElement | null;
      if (a && /^https?:/i.test(a.href) && a.host !== window.location.host)
        track("outbound_clicked", { href: a.href });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
