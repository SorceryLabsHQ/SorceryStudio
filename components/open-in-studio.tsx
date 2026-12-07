/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import { AppWindow } from "lucide-react";
import { buttonVariants } from "fumadocs-ui/components/ui/button";

/* opens the desktop app via its registered sorcery:// scheme — the shell
 * launches and the deep-link handler no-ops on a bare link */
export function OpenInStudio() {
  return (
    <a
      href="sorcery://"
      className={buttonVariants({
        variant: "secondary",
        size: "sm",
        className: "gap-2 [&_svg]:size-3.5 [&_svg]:text-fd-muted-foreground",
      })}
    >
      <AppWindow />
      Open in Studio
    </a>
  );
}
