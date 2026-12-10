/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import { source } from "@/lib/source";

/** llms-full.txt — the entire docs corpus as one markdown file. */
export async function GET() {
  const parts: string[] = [];
  for (const page of source.getPages()) {
    let processed = "";
    const data = page.data as { getText?: (t: "processed") => Promise<string> };
    if (typeof data.getText === "function") {
      processed = await data.getText("processed").catch(() => "");
    }
    parts.push(
      `# ${page.data.title}\nURL: ${page.url}\n\n${page.data.description ?? ""}\n\n${processed}\n\n---\n`,
    );
  }
  return new Response(parts.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
