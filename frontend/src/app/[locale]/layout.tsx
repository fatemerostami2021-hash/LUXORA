import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource/estedad/400.css";
import "@fontsource/estedad/500.css";
import "@fontsource/estedad/700.css";
import "@fontsource/estedad/800.css";
import "@fontsource/estedad/900.css";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BrandRail from "@/components/BrandRail";
import ChatWidget from "@/components/ChatWidget";
import FirstVisitSheet from "@/components/FirstVisitSheet";
import PwaRegister from "@/components/PwaRegister";
import BottomBar from "@/components/BottomBar";
import NewYear from "@/components/NewYear";
import { SITE_URL } from "@/lib/seo";
import { SITE } from "@/data/site";
import ScrollEffects from "@/components/ScrollEffects";
import MouseMotion from "@/components/MouseMotion";
import { StoreProvider } from "@/components/StoreProvider";
import { getDict, getDir, isLocale, locales } from "@/lib/i18n";

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

const STORE_TITLE = { fa: "فروشگاه لوازم آرایشی و مراقبت پوست", en: "Makeup, brushes & skincare shop", ar: "متجر المكياج والفرش والعناية بالبشرة" } as const;
const STORE_DESC = {
  fa: "فروشگاه آنلاین لوکسورا: رژ لب، ریمل، پالت سایه، محصولات ابرو، براش و مراقبت پوست با جستجو و فیلتر پیشرفته.",
  en: "LUXORA online store: lipstick, mascara, eyeshadow palettes, brow products, brushes and skincare with powerful search and filters.",
  ar: "متجر LUXORA: أحمر شفاه وماسكارا وباليت ومنتجات الحواجب والفرش والعناية بالبشرة مع بحث وفلاتر متقدمة.",
} as const;

export const viewport: Viewport = { themeColor: "#fff0f5", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `LUXORA | ${STORE_TITLE[locale]}`, template: "%s | LUXORA" },
    description: STORE_DESC[locale],
    applicationName: "LUXORA",
    icons: { icon: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }], apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }] },
    appleWebApp: { capable: true, title: "LUXORA", statusBarStyle: "default" },
    formatDetection: { telephone: false },
    alternates: { languages: { en: "/en", fa: "/fa", ar: "/ar" } },
    robots: { index: true, follow: true },
    openGraph: { siteName: "LUXORA", locale: locale === "fa" ? "fa_IR" : locale === "ar" ? "ar_AE" : "en_US", type: "website" },
    twitter: { card: "summary_large_image" },
  };
}

const themeScript = `document.documentElement.dataset.theme="light";if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("kin")`;

// This is the ONLY root layout (the only <html>). The old extra src/app/layout.tsx rendered a second
// <html> around this one, which caused hydration errors when switching language.
export default async function RootLayout({
  children, params,
}: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  return (
    <html lang={locale} dir={getDir(locale)} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@graph": [
            { "@type": "Store", "@id": `${SITE_URL}/#store`, name: "LUXORA", url: SITE_URL, email: SITE.email, telephone: SITE.phoneDisplay, address: { "@type": "PostalAddress", streetAddress: "Zargari Street", addressLocality: "Shiraz", addressCountry: "IR" }, sameAs: [SITE.social.instagram, SITE.social.telegram, SITE.social.linkedin] },
            { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "LUXORA", inLanguage: locale, potentialAction: { "@type": "SearchAction", target: `${SITE_URL}/${locale}?q={search_term_string}`, "query-input": "required name=search_term_string" } },
          ],
        }).replace(/</g, "\\u003c") }} />
      </head>
      <body><StoreProvider>
        <Header locale={locale} t={t} />
        <main id="main" className="page-layer">{children}</main>
        <BrandRail t={t.rail} />
        <Footer locale={locale} t={t} />
        <ChatWidget locale={locale} />
        <FirstVisitSheet locale={locale} />
        <PwaRegister />
        <BottomBar locale={locale} />
        <NewYear locale={locale} />
        <ScrollEffects />
        <MouseMotion />
      </StoreProvider></body>
    </html>
  );
}
