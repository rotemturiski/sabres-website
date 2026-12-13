"use client";

import { usePathname } from "next/navigation";
import { getLangFromPathname, type Language } from "./i18n";

/**
 * The language of the page being viewed.
 *
 * Built on usePathname rather than useSearchParams on purpose. A route whose
 * metadata no longer awaits searchParams can be rendered statically, and in a
 * static route useSearchParams() makes its subtree render as the Suspense
 * fallback on the server - here `null`. Every one of these components would
 * then be missing from the served HTML, which is exactly the bug the FAQ
 * answers had. usePathname is known at build time and has no such hole.
 */
export function useLang(): Language {
  return getLangFromPathname(usePathname());
}
