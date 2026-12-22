import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Storefront from "@/components/shop/Storefront";
import { shopProducts } from "@/data/shop";
import { nameOf } from "@/components/shop/lib";
import { SEO } from "@/components/shop/seoText";
import { shopCategories } from "@/data/shop";
import Link from "next/link";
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
  const S = SEO[locale];
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: S.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Suspense fallback={<div className="mx-auto max-w-7xl px-5 py-24 text-center"><h1 className="sf-h1">{locale === "fa" ? "فروشگاه" : locale === "ar" ? "المتجر" : "Shop"}</h1></div>}>
        <Storefront locale={locale} />
      </Suspense>
      <section className="mx-auto max-w-5xl px-4 pb-24 sm:px-5" aria-labelledby="seo-h">
        <h2 id="seo-h" className="text-2xl font-extrabold text-fg sm:text-4xl" style={{ fontFamily: "var(--font-sans)" }}>{S.blockTitle}</h2>
        <p className="mt-3 text-lg font-semibold leading-8 text-muted">{S.blockText}</p>
        <h3 className="mt-8 text-xl font-extrabold text-fg">{S.cats}</h3>
        <ul className="mt-3 flex flex-wrap gap-3">{shopCategories.map((c) => <li key={c.id}><Link href={`/${locale}/category/${c.id}`} className="chip" style={{ color: "var(--fg)" }}>{c[locale]}</Link></li>)}</ul>
        <h3 className="mt-10 text-xl font-extrabold text-fg">{S.faqTitle}</h3>
        <div className="mt-3 divide-y divide-[var(--line)] rounded-2xl border border-line bg-surface">
          {S.faq.map(([q, a]) => <details key={q} className="group p-4"><summary className="cursor-pointer list-none text-lg font-extrabold text-fg">{q}</summary><p className="mt-2 text-base font-semibold leading-7 text-muted">{a}</p></details>)}
        </div>
      </section>
      <nav aria-label="All products" className="sr-only">
        <ul>{shopProducts.map((p) => <li key={p.id}><a href={`/${locale}/product/${p.id}`}>{nameOf(p, locale)}</a></li>)}</ul>
      </nav>
    </>
  );
}
