/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import type { ReactNode } from "react";

/* Full-bleed wrapper — breaks children out of the prose column so wide
 * screenshots can use the whitespace around the article. Matches the
 * article's horizontal padding on small screens, then spills past the
 * page container on xl viewports where there's room on both sides. */
export function Bleed({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose -mx-4 md:-mx-6 xl:-mx-16">{children}</div>
  );
}
