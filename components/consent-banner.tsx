/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

"use client";

import * as React from "react";
import { X } from "lucide-react";

import { getAnalyticsConsent } from "@/lib/analytics-consent";
import { LABS_URL } from "@/lib/config";
import { applyAnalyticsConsent } from "@/lib/posthog";

const CONSENT_EVENT = "sorcery-analytics-consent";

function subscribeConsent(onStoreChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function consentUnset() {
  return getAnalyticsConsent() === null;
}

function consentUnsetOnServer() {
  return false;
}

/**
 * Analytics consent gate — shown once until the visitor picks. Capture is
 * on by default (lib/posthog.ts); this is an opt-out notice.
 */
export function ConsentBanner() {
  const visible = React.useSyncExternalStore(
    subscribeConsent,
    consentUnset,
    consentUnsetOnServer,
  );

  if (!visible) return null;

  const choose = (consent: "accepted" | "declined") => {
    applyAnalyticsConsent(consent);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 max-w-xl rounded-2xl border border-fd-border bg-fd-popover px-4 py-3.5 text-fd-popover-foreground shadow-xl sm:bottom-6 sm:left-auto sm:right-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fd-muted-foreground">
            Privacy
          </p>
          <p className="mt-1 text-[13px] leading-snug text-fd-muted-foreground">
            Anonymous analytics help us make Sorcery better — on by default,
            opt out anytime. See our{" "}
            <a
              href={`${LABS_URL}/privacy`}
              className="underline underline-offset-2 hover:text-fd-foreground"
            >
              privacy policy
            </a>
            .
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="rounded-full bg-fd-primary px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-fd-primary-foreground transition-colors hover:bg-fd-primary/90"
          >
            Got it
          </button>
          <button
            type="button"
            aria-label="Decline analytics"
            onClick={() => choose("declined")}
            className="rounded-full p-1.5 text-fd-muted-foreground transition-colors hover:text-fd-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
