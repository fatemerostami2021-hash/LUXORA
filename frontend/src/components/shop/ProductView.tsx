"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { shopProducts } from "@/data/shop";
import { useStore } from "@/components/StoreProvider";
import ProductCard, { Stars } from "./ProductCard";
import { SHOP_TEXT } from "./text";
import { catLabel, descOf, discountOf, fmtNum, fmtPrice, imgOf, nameOf } from "./lib";

const REVIEWS = {
  fa: [
    { n: "ن.ر.", r: 5, t: "بافت و رنگش دقیقاً همونی بود که انتظار داشتم. بسته‌بندی هم مرتب بود." },
    { n: "م.ک.", r: 4, t: "کیفیتش برای قیمتش خیلی خوبه؛ فقط کاش رنگ‌های بیشتری داشت." },
    { n: "س.ا.", r: 5, t: "چند هفته است استفاده می‌کنم و راضی‌ام. به دوستانم هم پیشنهاد دادم." },
  ],
  en: [
    { n: "N.R.", r: 5, t: "The texture and colour are exactly what I hoped for, and the packaging arrived neat." },
    { n: "M.K.", r: 4, t: "Great quality for the price. I only wish there were more shades." },
    { n: "S.A.", r: 5, t: "I’ve used it for a few weeks and I’m happy. I’ve already recommended it to friends." },
  ],
  ar: [
    { n: "N.R.", r: 5, t: "الملمس واللون كما توقعت تماماً والتغليف مرتب." },
    { n: "M.K.", r: 4, t: "جودة ممتازة مقابل السعر، أتمنى لو توفرت ألوان أكثر." },
    { n: "S.A.", r: 5, t: "أستخدمه منذ أسابيع وأنا راضية، ونصحت صديقاتي به." },
  ],
};

export default function ProductView({ id, locale }: { id: string; locale: Locale }) {
  const t = SHOP_TEXT[locale];
  const p = shopProducts.find((x) => x.id === id)!;
  const { addToCart, cart } = useStore();
  const [img, setImg] = useState<1 | 2>(1);
  const [color, setColor] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"desc" | "specs" | "reviews">("desc");
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [added, setAdded] = useState(false);
  const off = discountOf(p);
  const out = p.stock <= 0;
  const related = useMemo(() => shopProducts.filter((x) => x.category === p.category && x.id !== p.id).sort((a, b) => b.sold - a.sold).slice(0, 4), [p]);
  const inCart = cart[p.id] || 0;
  const cur = p.colors[color];
  const add = () => { for (let i = 0; i < qty; i++) addToCart(p.id); setAdded(true); window.setTimeout(() => setAdded(false), 2000); };
  const dist = [5, 4, 3, 2, 1].map((s) => ({ s, w: Math.round(Math.max(2, 100 - Math.abs(p.rating - s) * 38)) }));
  const specs: [string, string][] = [
    [t.code, p.id.toUpperCase().slice(0, 14)], [SHOP_TEXT[locale].category, catLabel(p.category, locale)], [t.brand, p.brand],
    ...(p.colors.length ? [[t.shadesCount, fmtNum(p.colors.length, locale)] as [string, string]] : []),
    [t.status, out ? t.outOfStock : t.inStock],
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5 sm:py-10">
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-[.9rem] text-muted sm:text-base">
        <Link href={`/${locale}`} className="hover:text-accent">{t.home}</Link><span aria-hidden="true">›</span>
        <Link href={`/${locale}?cat=${p.category}#store`} className="hover:text-accent">{catLabel(p.category, locale)}</Link><span aria-hidden="true">›</span>
        <span className="line-clamp-1 font-bold text-fg">{nameOf(p, locale)}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        {/* gallery */}
        <div>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-[var(--accent-soft)]" onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }); }} onMouseLeave={() => setZoom(null)}>
            <Image src={imgOf(p, img)} alt={nameOf(p, locale)} width={720} height={720} sizes="(min-width:1024px) 46vw, 100vw" priority className="aspect-square h-full w-full object-cover transition-transform duration-200"
              style={zoom ? { transform: "scale(1.9)", transformOrigin: `${zoom.x}% ${zoom.y}%`, cursor: "zoom-in" } : undefined} />
            {off > 0 && <span className="absolute start-3 top-3 rounded-xl bg-[#e11d63] px-3 py-1.5 text-base font-extrabold text-white">{fmtNum(off, locale)}% {t.off}</span>}
            {out && <span className="absolute inset-x-0 bottom-0 bg-black/55 py-2 text-center text-base font-bold text-white">{t.outOfStock}</span>}
          </div>
          <div className="mt-3 flex items-center gap-3">
            {([1, 2] as const).map((n) => (
              <button key={n} type="button" onClick={() => setImg(n)} aria-label={`${n}`} aria-pressed={img === n} className={`h-20 w-20 overflow-hidden rounded-2xl border-2 ${img === n ? "border-[var(--accent)]" : "border-line"}`}>
                <Image src={imgOf(p, n)} alt="" width={160} height={160} className="h-full w-full object-cover" />
              </button>
            ))}
            <p className="ms-auto hidden text-[.9rem] text-muted lg:block">{t.zoomHint}</p>
          </div>
        </div>

        {/* buy box */}
        <div>
          <p className="text-base font-bold text-accent" dir="ltr" style={{ textAlign: locale === "en" ? "left" : "right" }}>{p.brand}</p>
          <h1 className="mt-1 text-2xl font-extrabold leading-9 text-fg sm:text-3xl" style={{ fontFamily: "var(--font-sans)" }}>{nameOf(p, locale)}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-base text-muted">
            <Stars value={p.rating} locale={locale} /><span>{fmtNum(p.ratingCount, locale)} {t.reviews}</span><span>{fmtNum(p.sold, locale)} {t.sold}</span>
          </div>

          {p.colors.length > 0 && (
            <div className="mt-6">
              <p className="text-base font-extrabold text-fg">{t.shade}: <span className="font-bold text-muted">{cur[locale]}</span></p>
              <div className="mt-3 flex flex-wrap gap-3">
                {p.colors.map((c, i) => <button key={c.en} type="button" onClick={() => setColor(i)} aria-label={c[locale]} aria-pressed={color === i} className={`h-10 w-10 rounded-full border-2 p-0.5 ${color === i ? "border-[var(--accent)]" : "border-line"}`}><span className="block h-full w-full rounded-full border border-black/10" style={{ background: c.hex }} /></button>)}
              </div>
            </div>
          )}

          <div className="mt-6 rounded-3xl border border-line bg-surface p-5 shadow-[var(--shadow)]">
            <div className="flex items-end justify-between gap-3" dir="ltr">
              <div>
                {off > 0 && p.oldPrice ? <p className="text-base text-muted line-through">{fmtPrice(p.oldPrice)}</p> : null}
                <p className="text-3xl font-extrabold text-fg">{fmtPrice(p.price)} <span className="text-base font-bold text-muted">USD</span></p>
              </div>
              {off > 0 && <span className="rounded-xl bg-[#e11d63] px-3 py-1.5 text-base font-extrabold text-white">{fmtNum(off, locale)}%</span>}
            </div>
            {!out && p.stock <= 5 && <p className="mt-3 text-base font-bold text-[#d1245c]">{t.lastOnes(p.stock)}</p>}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex h-12 items-center rounded-full border border-line" role="group" aria-label={t.qty}>
                <button type="button" className="h-12 w-12 text-xl" aria-label="−" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                <span className="min-w-8 text-center font-bold" aria-live="polite">{fmtNum(qty, locale)}</span>
                <button type="button" className="h-12 w-12 text-xl" aria-label="+" onClick={() => setQty((q) => Math.min(Math.max(1, p.stock), q + 1))}>+</button>
              </div>
              <button type="button" onClick={add} disabled={out} className="btn-primary !h-12 flex-1 justify-center text-base disabled:cursor-not-allowed disabled:opacity-50">{out ? t.outOfStock : added ? t.added : t.addToCart}</button>
            </div>
            {inCart > 0 && <Link href={`/${locale}/cart`} className="mt-3 inline-block text-base font-bold text-accent hover:underline">{t.goCart} ({fmtNum(inCart, locale)})</Link>}
            <ul className="mt-5 space-y-2 border-t border-line pt-4 text-base text-muted">
              <li>✓ {t.shipTo}</li><li>✓ {t.returnsNote}</li>
            </ul>
          </div>
          <p className="mt-4 text-[.9rem] text-muted">{t.sampleNote}</p>
        </div>
      </div>

      {/* tabs */}
      <section className="mt-12 rounded-3xl border border-line bg-surface">
        <div className="sf-scroll flex gap-1 overflow-x-auto border-b border-line px-2 pt-3 sm:px-6" role="tablist">
          {([["desc", t.description], ["specs", t.specs], ["reviews", `${t.reviewsTab} (${fmtNum(p.ratingCount, locale)})`]] as const).map(([k, label]) => (
            <button key={k} role="tab" type="button" aria-selected={tab === k} onClick={() => setTab(k)} className={`shrink-0 whitespace-nowrap rounded-t-xl px-3 py-3 text-base font-extrabold sm:px-4 ${tab === k ? "border-b-[3px] border-[var(--accent)] text-accent" : "text-muted"}`}>{label}</button>
          ))}
        </div>
        <div className="p-5 sm:p-8" role="tabpanel">
          {tab === "desc" && <p className="max-w-3xl text-base leading-8 text-fg">{descOf(p, locale)}</p>}
          {tab === "specs" && <dl className="max-w-2xl divide-y divide-line">{specs.map(([k, v]) => <div key={k} className="grid grid-cols-[10rem_1fr] gap-4 py-3 text-base"><dt className="font-bold text-muted">{k}</dt><dd className="font-bold text-fg">{v}</dd></div>)}</dl>}
          {tab === "reviews" && (
            <div className="grid gap-8 md:grid-cols-[18rem_1fr]">
              <div>
                <p className="text-5xl font-extrabold text-fg">{fmtNum(p.rating, locale, 1)}</p>
                <div className="mt-1"><Stars value={p.rating} locale={locale} /></div>
                <p className="mt-1 text-base text-muted">{t.ratingBased(p.ratingCount)}</p>
                <ul className="mt-4 space-y-2" dir="ltr">{dist.map((d) => <li key={d.s} className="flex items-center gap-2 text-[.9rem] text-muted"><span className="w-3">{d.s}</span><span className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--accent-soft)]"><i className="block h-full rounded-full bg-[var(--accent)]" style={{ width: `${d.w}%` }} /></span></li>)}</ul>
              </div>
              <ul className="space-y-4">
                {REVIEWS[locale].map((r) => (
                  <li key={r.n} className="rounded-2xl border border-line p-4">
                    <div className="flex items-center justify-between"><span className="font-bold text-fg">{r.n}</span><Stars value={r.r} locale={locale} /></div>
                    <p className="mt-2 text-base leading-7 text-fg">{r.t}</p>
                    <p className="mt-2 text-[.9rem] text-muted">{t.sampleReview}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-12" aria-labelledby="rel-h">
          <h2 id="rel-h" className="mb-4 text-xl font-extrabold text-fg" style={{ fontFamily: "var(--font-sans)" }}>{t.related}</h2>
          <ul className="grid auto-rows-fr grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">{related.map((r) => <li key={r.id}><ProductCard p={r} locale={locale} /></li>)}</ul>
        </section>
      )}
    </div>
  );
}
