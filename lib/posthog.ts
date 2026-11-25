/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

// Loads posthog-js lazily — a no-op unless posthogConfig.key is set,
// so dev builds stay silent unless a key is provided. All knobs live in
// lib/posthog.config.ts — loopback hosts are always skipped.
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
      autocapture: true,
      capture_dead_clicks: true,
      rageclick: true,
      // pageviews + pageleaves are emitted by components/telemetry.tsx
      capture_pageview: false,
      capture_pageleave: false,
      session_recording: {
        maskAllInputs: true,
        maskTextSelector: "[data-ph-mask]",
      },
      person_profiles: "identified_only",
      persistence: "localStorage+cookie",
      // tags every event with the service name — one shared prod
      // project, still filterable per service
      loaded: (instance) => instance.register({ app: posthogConfig.app }),
    });
    ph = posthog;
  });
  return initPromise;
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
