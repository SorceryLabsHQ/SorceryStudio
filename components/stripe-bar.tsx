import type { ReactNode } from "react";

/* Labs "launching soon" topbar — diagonal stripe band used as a
 * block-level highlight in docs. */
export function StripeBar({ children }: { children: ReactNode }) {
  return <div className="stripe-bar not-prose">{children}</div>;
}
