/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

// Loads posthog-js lazily — a no-op unless posthogConfig.key is set,
// so dev builds stay silent unless a key is provided. All knobs live in
// lib/posthog.config.ts — loopback hosts are always skipped.
import { getAnalyticsConsent, setAnalyticsConsent } from "@/lib/analytics-consent";
import { posthogConfig, posthogEnabled } from "@/lib/posthog.config";

let initPromise: Promise<void> | null = null;
let ph: typeof import("posthog-js").default | null = null;

export function initPostHog(): Promise<void> | null {
  if (typeof window === "undefined") return null;
  if (!posthogEnabled()) return null;
  if (initPromise) return initPromise;

  initPromise = import("posthog-js").then(({ default: posthog }) => {
    posthog.init(posthogConfig.key, {
      api_host: posthogConfig.host,
      ui_host: posthogConfig.uiHost,
      autocapture: true,
      capture_dead_clicks: true,
      rageclick: true,
      enable_heatmaps: true,
      // pageviews + pageleaves are emitted by components/telemetry.tsx
      capture_pageview: false,
      capture_pageleave: false,
      session_recording: {
        maskAllInputs: true,
        maskTextSelector: "[data-ph-mask]",
      },
      person_profiles: "identified_only",
      persistence: "localStorage+cookie",
      // Telemetry is ON by default — the consent banner
      // (components/consent-banner.tsx) is an opt-out notice; the `loaded`
      // hook opts out only when the visitor declined.
      opt_out_capturing_by_default: false,
      loaded: (instance) => {
        if (getAnalyticsConsent() === "declined") {
          instance.opt_out_capturing();
        } else {
          instance.opt_in_capturing();
        }
        // tags every event with the service name — one shared prod
        // project, still filterable per service
        instance.register({ app: posthogConfig.app });
      },
    });
    ph = posthog;
  });
  return initPromise;
}

/** Record the visitor's choice and apply it to posthog (lazy — inits if
 * needed so a late "accept" still starts capturing). */
export function applyAnalyticsConsent(consent: "accepted" | "declined"): void {
  setAnalyticsConsent(consent);
  if (!posthogEnabled()) return;
  void initPostHog()?.then(() => {
    if (consent === "accepted") ph?.opt_in_capturing();
    else ph?.opt_out_capturing();
  });
}

/** Capture a custom event — safe to call before init resolves (posthog
 *  queues captures until init lands). */
export function track(event: string, props?: Record<string, unknown>) {
  ph?.capture(event, props);
}

export function identify(id: string, traits?: Record<string, unknown>) {
  ph?.identify(id, traits);
}

export function resetTelemetry() {
  ph?.reset();
}
