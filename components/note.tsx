/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import type { ReactNode } from "react";
import { StripeBar } from "@/components/stripe-bar";

/* "Note" callout — striped head + plain body, usable in any MDX
 * file via the global MDX component map. */
export function Note({ children }: { children: ReactNode }) {
  return <StripeBar title="Note">{children}</StripeBar>;
}
