/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

/* PostHog analytics — single source of truth.
 *
 * Projects: one shared production project (us.i.posthog.com) collects
 * every service's real traffic — `app` tags each event so insights
 * still split per service. A separate dev project (or a self-hosted
 * instance via NEXT_PUBLIC_POSTHOG_HOST) takes local + preview traffic;
 * drop its key into .env.local as NEXT_PUBLIC_POSTHOG_KEY. */
export const posthogConfig = {
  /** project API key — empty disables analytics entirely */
  key: process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "",
  /** capture endpoint — PostHog Cloud US; self-hosted via env override */
  host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
  /** PostHog app UI host (toolbar, shared dashboards) */
  uiHost: "https://us.posthog.com",
  /** service tag registered on every event — breakdown dimension in PostHog */
  app: "sorcery-studio",
  /** never emit from localhost / loopback / .local preview hosts */
  disableOnLocalhost: true,
} as const;

/** True when analytics should fire for the current host. */
export function posthogEnabled(): boolean {
  if (!posthogConfig.key) return false;
  if (typeof window === "undefined") return true; // let the caller decide
  if (posthogConfig.disableOnLocalhost &&
      /^(localhost|127\.|::1|\[::1\]|.*\.local)$/i.test(window.location.hostname))
    return false;
  return true;
}
