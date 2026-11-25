/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

/* server module — only imported by server components

Published Studio releases — read through the listPublicReleases
 * callable on the platform functions (same endpoint the admin console
 * writes to). No Firebase SDK needed: a callable is a plain POST that
 * takes {data} and answers {result} / {error}. */

export type ReleaseAsset = {
  name: string;
  size: number;
  url: string;
  uploaded_at: string;
};

export type Release = {
  version: string;
  notes: string;
  published_at: string | null;
  platforms: Record<string, ReleaseAsset>;
};

function functionsUrl(name: string): string {
  const origin = process.env.SORCERY_FUNCTIONS_ORIGIN?.replace(/\/+$/, "");
  const project = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "demo-genome";
  const local =
    !!process.env.FIREBASE_FUNCTIONS_EMULATOR_HOST ||
    (origin !== undefined &&
      /^(https?:\/\/)?(localhost|127\.0\.0\.1|\[::1\]|firebase)/.test(origin));
  if (local) {
    const host =
      origin ?? `http://${process.env.FIREBASE_FUNCTIONS_EMULATOR_HOST || "127.0.0.1:5001"}`;
    return `${host}/${project}/us-central1/${name}`;
  }
  return `${origin ?? `https://us-central1-${project}.cloudfunctions.net`}/${name}`;
}

import { connection } from "next/server";

export async function listReleases(): Promise<Release[]> {
  /* request-time data — a fresh release must be visible the moment it's
   * published, so exclude this from the prerendered shell entirely
   * (connection() marks the fetch as dynamic; instant=false on the page
   * lets it block rather than stream a stale shell) */
  await connection();
  try {
    const res = await fetch(functionsUrl("listPublicReleases"), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ data: {} }),
      cache: "no-store",
    });
    const body = (await res.json().catch(() => null)) as {
      result?: { releases?: Release[] };
    } | null;
    return body?.result?.releases ?? [];
  } catch {
    return [];
  }
}
