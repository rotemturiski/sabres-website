import type { MetadataRoute } from "next";
import { SITE_URL, HE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  // Every URL in an hreflang set needs its own entry listing the whole set,
  // itself included - otherwise the Hebrew page is never declared as a page.
  const languages = {
    en: SITE_URL,
    he: HE_URL,
  };

  return [
    {
      url: SITE_URL,
      lastModified,
      alternates: { languages },
    },
    {
      url: HE_URL,
      lastModified,
      alternates: { languages },
    },
  ];
}
