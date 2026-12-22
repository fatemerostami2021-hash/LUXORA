import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/shop/ProductCard";
import { SEO, categoryIntro } from "@/components/shop/seoText";
import { SHOP_TEXT } from "@/components/shop/text";
import { applyFilters, EMPTY, nameOf } from "@/components/shop/lib";
import { shopCategories } from "@/data/shop";
import { SITE_URL } from "@/lib/seo";
import { isLocale, locales } from "@/lib/i18n";

export const generateStaticParams = () => locales.flatMap((locale) => shopCategories.map((c) => ({ locale, id: c.id })));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }): Promise<Metadata> {
  const { locale, id } = await params;
  if (!isLocale(locale) || !shopCategories.some((c) => c.id === id)) return {};
  const c = categoryIntro(id, locale);
  const title = SEO[locale].title(c.label);
  return { title, description: c.text, alternates: { canonical: `/${locale}/category/${id}`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}/category/${id}`])) }, openGraph: { title, description: c.text, url: `/${locale}/category/${id}`, type: "website", siteName: "LUXORA" } };
}

export default async function CategoryPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  if (!isLocale(locale) || !shopCategories.some((c) => c.id === id)) notFound();
  const c = categoryIntro(id, locale);
  const t = SHOP_TEXT[locale];
  const list = applyFilters({ ...EMPTY, cat: id, sort: "popular" });
  const ld = [
    { "@context": "https://schema.org", "@type": "CollectionPage", name: SEO[locale].title(c.label), description: c.text, url: `${SITE_URL}/${locale}/category/${id}`, inLanguage: locale },
    { "@context": "https://schema.org", "@type": "ItemList", itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/${locale}/product/${p.id}`, name: nameOf(p, locale) })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "LUXORA", item: `${SITE_URL}/${locale}` }, { "@type": "ListItem", position: 2, name: c.label, item: `${SITE_URL}/${locale}/category/${id}` }] },
  ];
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-5 sm:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-base text-muted"><Link href={`/${locale}`} className="font-bold hover:text-accent">{t.home}</Link><span aria-hidden="true">›</span><span className="font-extrabold text-fg">{c.label}</span></nav>
      <h1 className="text-3xl font-extrabold text-fg sm:text-5xl" style={{ fontFamily: "var(--font-sans)" }}>{SEO[locale].title(c.label)}</h1>
      <p className="mt-3 max-w-3xl text-lg font-semibold leading-8 text-muted">{c.text}</p>
      <Link href={`/${locale}?cat=${id}#store`} className="btn-primary mt-5">{SEO[locale].all}</Link>
      <ul className="mt-8 grid auto-rows-fr grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">{list.map((p, i) => <li key={p.id}><ProductCard p={p} locale={locale} priority={i < 4} /></li>)}</ul>
    </div>
  );
}
