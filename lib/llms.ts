/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import { source } from "@/lib/source";
import { llms } from "fumadocs-core/source";

export const docsLlms = llms(source, {
  renderPage: async (page) => {
    let processed = "";
    const data = page.data as { getText?: (t: "processed") => Promise<string> };
    if (typeof data.getText === "function") {
      processed = await data.getText("processed").catch(() => "");
    }
    return `# ${page.data.title}\nURL: ${page.url}\n\n${page.data.description ?? ""}\n\n${processed}`;
  },
});
