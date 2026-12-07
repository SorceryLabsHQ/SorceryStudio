/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import { docsLlms } from "@/lib/llms";

/** page markdown for the copy/view buttons — `/llms.mdx/<docs path>.md` */
export async function GET(
  _req: Request,
  { params }: RouteContext<"/llms.mdx/[...path]">,
) {
  const { path } = await params;
  return (
    (await docsLlms.serve(`/${path.join("/")}`)) ??
    new Response(null, { status: 404 })
  );
}

export async function generateStaticParams() {
  const params: { path: string[] }[] = [];
  for (const p of await docsLlms.files()) {
    if (p === "/docs.md" || p.startsWith("/docs/"))
      params.push({ path: decodeURI(p).slice(1).split("/") });
  }
  return params;
}
