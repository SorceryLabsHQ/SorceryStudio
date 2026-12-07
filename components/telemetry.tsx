/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

import { initPostHog, track } from "@/lib/posthog";

// Pageview on every client navigation, time-on-page on hide/unload,
// outbound-link clicks. Autocapture, rage/dead clicks and masked
// session recording come from posthog-js config in lib/posthog.ts.
// URLs are stripped to origin+path plus utm_* params ONLY — a bare
// query string can carry tokens (reset/share links), search terms and
// in-page state that nobody means to ship to a third-party analytics
// project.
export function Telemetry() {
  const pathname = usePathname();
  const enteredAt = React.useRef(0);

  React.useEffect(() => {
    void initPostHog();
  }, []);

  React.useEffect(() => {
    enteredAt.current = Date.now();
    const params = new URLSearchParams(window.location.search);
    const safe = new URLSearchParams();
    for (const [k, v] of params) if (k.startsWith("utm_")) safe.set(k, v);
    const qs = safe.toString();
    track("$pageview", {
      $current_url: window.location.origin + pathname + (qs ? `?${qs}` : ""),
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
