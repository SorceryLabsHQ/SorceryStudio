/* Central client config — public values baked at build time.
 * Per-mode values live in .env.development / .env.production;
 * NEXT_PUBLIC_* is inlined into the bundle, so only put public
 * values there. */

/** Sorcery Labs base — where login and account creation live. */
export const LABS_URL = (
  process.env.NEXT_PUBLIC_LABS_URL ?? "https://www.sorcery-labs.com"
).replace(/\/+$/, "");
