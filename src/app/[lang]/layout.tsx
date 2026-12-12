import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Newsreader, Hind_Siliguri } from "next/font/google";
import "../globals.css";
import { LangProvider } from "@/components/lang";
import { Footer, Header } from "@/components/chrome";
import { EditBar } from "@/components/edit";
import { getSite } from "@/lib/store";
import type { Lang } from "@/lib/content";
import { DESCRIPTION, DESCRIPTION_BN, LANGS, NAME, NAME_BN, SITE_URL, localePath, toLang } from "@/lib/seo";


const display = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500"],
});
const body = Hind_Siliguri({
  variable: "--font-body",
  subsets: ["latin", "bengali"],
  weight: ["400", "500"],
});

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const bn = (await params).lang === "bn";
  const name = bn ? NAME_BN : NAME;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: name, template: `%s | ${name}` },
    description: bn ? DESCRIPTION_BN : DESCRIPTION,
  };
}

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

async function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const site = await getSite();
  const k = site.links;
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: NAME,
    url: `${SITE_URL}${localePath(lang, "/")}`,
    logo: `${SITE_URL}/logo.jpg`,
    description: lang === "bn" ? DESCRIPTION_BN : DESCRIPTION,
    inLanguage: lang,
    alternateName: [NAME_BN, "Yoga Foundation Bangladesh", "BYF"],
    knowsAbout: ["Yoga", "Pranayama", "Meditation"],
    areaServed: { "@type": "Country", name: "Bangladesh" },
    address: { "@type": "PostalAddress", ...(k.address && { streetAddress: k.address }), addressLocality: "Dhaka", addressCountry: "BD" },
    ...(k.phone && { telephone: k.phone }),
    sameAs: [k.facebook].filter((u) => u && !/^https:\/\/(www\.)?\w+\.com\/?$/.test(u)),
  };
  return (
    <LangProvider site={site} lang={lang}>
      {/* "<" is escaped so owner-edited values can never close the script tag */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org).replace(/</g, "\\u003c") }} />
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
      <EditBar />
    </LangProvider>
  );
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const raw = (await params).lang;
  // the proxy only routes to en or bn, this guards direct hits on anything else
  if (raw !== "en" && raw !== "bn") notFound();
  const lang = toLang(raw);
  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <Shell lang={lang}>{children}</Shell>
      </body>
    </html>
  );
}
