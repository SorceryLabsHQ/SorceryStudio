/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import { source } from "@/lib/source";
import { SITE_URL } from "@/lib/seo";

/** llms.txt index — every docs page as markdown, per the llms.txt spec. */
export function GET() {
  const pages = source.getPages();
  const lines = [
    "# Sorcery Docs",
    ">",
    "> The agentic harness for computational biology — documentation for",
    "> Sorcery Studio, Sorcery Bot, Sorcery Hub, and Sorcery Labs.",
    "> Each page is available as markdown at /llms.mdx<path>.md",
    "",
    "## Docs",
    "",
    ...pages.map(
      (p) =>
        `- [${p.data.title}](${SITE_URL}${p.url}): ${p.data.description ?? ""}`,
    ),
    "",
    "## Optional",
    "",
    `- [Changelog](${SITE_URL}/changelog): Sorcery Studio desktop releases`,
    `- [Full corpus](${SITE_URL}/llms-full.txt): every docs page in one file`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
