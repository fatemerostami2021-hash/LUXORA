import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductView from "@/components/shop/ProductView";
import { catLabel, descOf, nameOf } from "@/components/shop/lib";
import { shopProducts } from "@/data/shop";
import { SITE_URL } from "@/lib/seo";
import { isLocale, locales } from "@/lib/i18n";

export const generateStaticParams = () => locales.flatMap((locale) => shopProducts.map((p) => ({ locale, id: p.id })));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }): Promise<Metadata> {
  const { locale, id } = await params;
  const p = shopProducts.find((x) => x.id === id);
  if (!isLocale(locale) || !p) return {};
  const title = `${nameOf(p, locale)} | ${p.brand}`;
  const description = descOf(p, locale);
  const image = `${SITE_URL}/images/shop/products/${p.id}.webp`;
  return {
    title, description,
    alternates: { canonical: `/${locale}/product/${p.id}`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}/product/${p.id}`])) },
    openGraph: { title, description, url: `/${locale}/product/${p.id}`, images: [{ url: image, width: 720, height: 720 }], type: "website", siteName: "LUXORA" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  const p = shopProducts.find((x) => x.id === id);
  if (!isLocale(locale) || !p) notFound();
  // Product schema without invented ratings: only facts that are in the catalog (name, brand, price, stock).
  const ld = [
    {
      "@context": "https://schema.org", "@type": "Product", name: nameOf(p, locale), description: descOf(p, locale), sku: p.id, brand: { "@type": "Brand", name: p.brand },
      image: [`${SITE_URL}/images/shop/products/${p.id}.webp`], category: catLabel(p.category, locale),
      offers: { "@type": "Offer", url: `${SITE_URL}/${locale}/product/${p.id}`, priceCurrency: "USD", price: p.price, availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock", itemCondition: "https://schema.org/NewCondition" },
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "LUXORA", item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: catLabel(p.category, locale), item: `${SITE_URL}/${locale}?cat=${p.category}` },
        { "@type": "ListItem", position: 3, name: nameOf(p, locale), item: `${SITE_URL}/${locale}/product/${p.id}` },
      ],
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <ProductView id={p.id} locale={locale} />
    </>
  );
}
