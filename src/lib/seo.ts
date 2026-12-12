import type { Metadata } from "next";
import type { Lang } from "./content";

// The live domain. Override with NEXT_PUBLIC_SITE_URL only for a preview or staging deploy.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bangladeshyogafoundation.org"
).replace(/\/$/, "");
export const NAME = "Bangladesh Yoga Foundation";
export const NAME_BN = "বাংলাদেশ যোগ ফাউন্ডেশন";
export const DESCRIPTION =
  "Bangladesh Yoga Foundation teaches yoga in Dhaka and across Bangladesh: open-air sessions, beginner courses and live online classes.";
export const DESCRIPTION_BN =
  "বাংলাদেশ যোগ ফাউন্ডেশন ঢাকা ও সারা দেশে যোগ শেখায়: খোলা আকাশের নিচে সেশন, নতুনদের কোর্স আর অনলাইন লাইভ ক্লাস।";
const IMAGE = "/img/hero.jpg";

export const LANGS: Lang[] = ["en", "bn"];
export const toLang = (v: string): Lang => (v === "bn" ? "bn" : "en");
/** English lives at the bare path, Bangla under /bn. */
export const localePath = (lang: Lang, path: string) =>
  lang === "bn"
    ? `/bn${path === "/" ? "" : path.replace(/^\/(?=#)/, "")}`
    : path;
/** The path without its /bn prefix, for comparing against the English paths. */
export const barePath = (path: string) =>
  path.replace(/^\/bn(?=\/|$)/, "") || "/";

type Texts = Record<Lang, [title: string, description: string]>;

/** generateMetadata for a page: title (the layout adds the site name), description, canonical, hreflang and share cards. */
export function pageMetadata(texts: Texts, path: string) {
  return async ({
    params,
  }: {
    params: Promise<{ lang: string }>;
  }): Promise<Metadata> => {
    const lang = toLang((await params).lang);
    const [title, description] = texts[lang];
    const url = localePath(lang, path);
    return {
      // the home title already carries the name, so it skips the layout template
      title: path === "/" ? { absolute: title } : title,
      description,
      alternates: {
        canonical: url,
        languages: { en: path, bn: localePath("bn", path), "x-default": path },
      },
      openGraph: {
        title,
        description,
        url,
        siteName: lang === "bn" ? NAME_BN : NAME,
        type: "website",
        locale: lang === "bn" ? "bn_BD" : "en_BD",
        images: [{ url: IMAGE, width: 2000, height: 1125, alt: NAME }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [IMAGE],
      },
    };
  };
}
