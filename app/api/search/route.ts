/* Copyright (c) 2026 Sorcery Labs, Inc. Licensed under the MIT License. */

import { source } from "@/lib/source";
import { createFromSource } from "fumadocs-core/search/server";

export const { GET } = createFromSource(source, {
  language: "english",
});
