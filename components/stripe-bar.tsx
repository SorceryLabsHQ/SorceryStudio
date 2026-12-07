/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import { Info } from "lucide-react";
import type { ReactNode } from "react";

/* Labs "launching soon" topbar — diagonal stripe band used as a
 * block-level highlight in docs. `title` renders a small caps label
 * above the body (e.g. "Note"). */
export function StripeBar({
  title,
  children,
}: {
  title?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="stripe-bar not-prose">
      {title && (
        <p className="stripe-bar-title">
          <Info className="size-3.5" aria-hidden />
          {title}
        </p>
      )}
      {children}
    </div>
  );
}
