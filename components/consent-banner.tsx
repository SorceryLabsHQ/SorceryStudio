/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

"use client";

import * as React from "react";

import { getAnalyticsConsent } from "@/lib/analytics-consent";
import { LABS_URL } from "@/lib/config";
import { applyAnalyticsConsent } from "@/lib/posthog";

/**
 * Analytics consent gate — shown once until the visitor picks. Capture is
 * opted out by default (lib/posthog.ts); nothing fires before a choice.
 */
export function ConsentBanner() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    setVisible(getAnalyticsConsent() === null);
  }, []);

  if (!visible) return null;

  const choose = (consent: "accepted" | "declined") => {
    applyAnalyticsConsent(consent);
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-fd-border bg-fd-popover p-5 text-fd-popover-foreground shadow-xl sm:bottom-6">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fd-muted-foreground">
        Privacy
      </p>
      <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">
        We use analytics cookies and session recording to improve Sorcery.
        They stay off unless you opt in. See our{" "}
        <a
          href={`${LABS_URL}/privacy`}
          className="underline underline-offset-2 hover:text-fd-foreground"
        >
          privacy policy
        </a>
        .
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="rounded-full bg-fd-primary px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fd-primary-foreground transition-colors hover:bg-fd-primary/90"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose("declined")}
          className="rounded-full border border-fd-border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fd-muted-foreground transition-colors hover:text-fd-foreground"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
