"use client";

import { useEffect } from "react";
import { isRtl } from "@/lib/i18n";
import { useLang } from "@/lib/use-lang";

// The root layout renders once and does not re-run on a soft navigation
// between / and /he, so <html lang> and <html dir> would stay on whichever
// language the page was first served as. This re-syncs them on every change.
export function HtmlLangDir() {
  const lang = useLang();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl(lang) ? "rtl" : "ltr";
  }, [lang]);

  return null;
}
