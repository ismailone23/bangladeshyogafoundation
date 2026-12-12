import type { MetadataRoute } from "next";
import { SITE_URL, localePath } from "@/lib/seo";

const PAGES = ["/", "/courses", "/gallery", "/contact", "/refund"];

// every page in both languages, each listing its translation so search engines pair them
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((p) => {
    const languages = { en: `${SITE_URL}${p === "/" ? "" : p}`, bn: `${SITE_URL}${localePath("bn", p)}` };
    return (["en", "bn"] as const).map((lang) => ({
      url: languages[lang],
      alternates: { languages },
      changeFrequency: p === "/" ? "weekly" : "monthly",
      priority: p === "/" ? 1 : p === "/courses" ? 0.8 : 0.5,
    }));
  });
}
