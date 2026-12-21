import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Storefront from "@/components/shop/Storefront";
import { shopProducts } from "@/data/shop";
import { nameOf } from "@/components/shop/lib";
import { SITE_URL } from "@/lib/seo";
import { isLocale, locales } from "@/lib/i18n";

const META = {
  fa: { title: "فروشگاه لوازم آرایشی و مراقبت پوست", description: "رژ لب، ریمل، پالت سایه، محصولات ابرو، براش و مراقبت پوست؛ با جستجوی سریع و فیلتر برند، قیمت و رنگ در فروشگاه LUXORA." },
  en: { title: "Makeup, brushes & skincare shop", description: "Lipstick, mascara, eyeshadow palettes, brow products, brushes and skincare at LUXORA, with fast search and filters by brand, price and colour." },
  ar: { title: "متجر المكياج والفرش والعناية بالبشرة", description: "أحمر شفاه وماسكارا وباليت ومنتجات الحواجب والفرش والعناية بالبشرة في LUXORA مع بحث سريع وفلاتر." },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = META[locale];
  return { title: m.title, description: m.description, alternates: { canonical: `/${locale}`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])) }, openGraph: { title: `${m.title} | LUXORA`, description: m.description, url: `/${locale}`, type: "website", siteName: "LUXORA", images: [{ url: `${SITE_URL}/images/shop/banners/maybelline-nyx-gift.webp`, width: 1500, height: 337 }] } };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  // Server-rendered product list for crawlers (the interactive grid above is client-side).
  const ld = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: shopProducts.slice(0, 20).map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/${locale}/product/${p.id}`, name: nameOf(p, locale) })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Suspense fallback={<div className="mx-auto max-w-7xl px-5 py-24 text-center"><h1 className="sf-h1">{locale === "fa" ? "فروشگاه" : locale === "ar" ? "المتجر" : "Shop"}</h1></div>}>
        <Storefront locale={locale} />
      </Suspense>
      <nav aria-label="All products" className="sr-only">
        <ul>{shopProducts.map((p) => <li key={p.id}><a href={`/${locale}/product/${p.id}`}>{nameOf(p, locale)}</a></li>)}</ul>
      </nav>
    </>
  );
}
