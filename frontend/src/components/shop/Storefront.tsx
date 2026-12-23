"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { shopCategories, shopProducts } from "@/data/shop";
import { CloseIcon } from "@/components/Icons";
import BigSearch from "./BigSearch";
import BannerSlider from "./BannerSlider";
import ProductCard from "./ProductCard";
import { SHOP_TEXT } from "./text";
import { SEO } from "./seoText";
import { EMPTY, allBrands, applyFilters, catLabel, colorFacets, discountOf, filtersToQuery, fmtNum, hasAny, imgOf, parseFilters, priceBounds, toNum, type Filters, type Sort } from "./lib";

const CAT_IMAGE: Record<string, string> = { lips: "nyx-lip-lingerie-liquid-lipstick", eyes: "luxora-volume-mascara-black", brows: "nyx-the-brow-glue", face: "luxora-silk-blush-peach", tools: "luxora-brush-set-5", skincare: "luxora-glow-vitamin-c-serum", nails: "luxora-gel-nail-polish-pink", fragrance: "luxora-eau-de-parfum-rose", sets: "glam-beauty-gift-set" };
const SORTS: Sort[] = ["relevant", "popular", "new", "cheap", "expensive", "rating", "discount"];
const PAGE = 12;

function Group({ title, children, open = true }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group border-b border-line py-3">
      <summary className="flex cursor-pointer list-none items-center justify-between py-1 text-[.95rem] font-extrabold text-fg">
        {title}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="transition-transform group-open:rotate-180" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </summary>
      <div className="pt-3">{children}</div>
    </details>
  );
}

function Check({ checked, onChange, label, count }: { checked: boolean; onChange: () => void; label: React.ReactNode; count?: number }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-base text-fg">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-[1.05rem] w-[1.05rem] shrink-0 accent-[var(--accent)]" />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {count !== undefined && <span className="text-[.9rem] text-muted">{count}</span>}
    </label>
  );
}

export default function Storefront({ locale }: { locale: Locale }) {
  const t = SHOP_TEXT[locale];
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const spKey = sp.toString();
  const [f, setF] = useState<Filters>(() => parseFilters(sp));
  const [shown, setShown] = useState(PAGE);
  const [drawer, setDrawer] = useState(false);
  const [minTxt, setMinTxt] = useState("");
  const [maxTxt, setMaxTxt] = useState("");

  // URL is the source of truth (header search, mega menu and banners all link with ?query)
  useEffect(() => { const n = parseFilters(new URLSearchParams(spKey)); setF(n); setShown(PAGE); setMinTxt(n.min === null ? "" : String(n.min)); setMaxTxt(n.max === null ? "" : String(n.max)); }, [spKey]);

  const update = useCallback((patch: Partial<Filters>) => {
    const next = { ...f, ...patch };
    setF(next); setShown(PAGE);
    const qs = filtersToQuery(next);
    router.replace(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
  }, [f, pathname, router]);
  const toggle = (key: "brands" | "colors", v: string) => update({ [key]: f[key].includes(v) ? f[key].filter((x) => x !== v) : [...f[key], v] } as Partial<Filters>);

  const list = useMemo(() => applyFilters(f), [f]);
  const filtered = hasAny(f);
  const deals = useMemo(() => shopProducts.filter((p) => discountOf(p) > 0 && p.stock > 0).sort((a, b) => discountOf(b) - discountOf(a)).slice(0, 10), []);
  const catCounts = useMemo(() => { const m: Record<string, number> = {}; for (const p of applyFilters(f, "cat")) m[p.category] = (m[p.category] || 0) + 1; return m; }, [f]);
  const brandCounts = useMemo(() => { const m: Record<string, number> = {}; for (const p of applyFilters(f, "brands")) m[p.brand] = (m[p.brand] || 0) + 1; return m; }, [f]);
  useEffect(() => { const on = () => setDrawer(true); window.addEventListener("luxora:filters", on); return () => window.removeEventListener("luxora:filters", on); }, []);
  useEffect(() => { if (sp.get("filters") === "1") { setDrawer(true); const q = filtersToQuery(parseFilters(sp)); router.replace(`${pathname}${q ? `?${q}` : ""}`, { scroll: false }); } }, [spKey]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { document.documentElement.classList.toggle("menu-open", drawer); return () => document.documentElement.classList.remove("menu-open"); }, [drawer]);

  const chips: { key: string; label: string; clear: () => void }[] = [];
  if (f.q) chips.push({ key: "q", label: `«${f.q}»`, clear: () => update({ q: "" }) });
  if (f.cat) chips.push({ key: "cat", label: catLabel(f.cat, locale), clear: () => update({ cat: "" }) });
  f.brands.forEach((b) => chips.push({ key: `b-${b}`, label: b, clear: () => toggle("brands", b) }));
  f.colors.forEach((c) => chips.push({ key: `c-${c}`, label: colorFacets.find((x) => x.en === c)?.[locale] ?? c, clear: () => toggle("colors", c) }));
  if (f.min !== null || f.max !== null) chips.push({ key: "price", label: `$${f.min ?? priceBounds.min} – $${f.max ?? priceBounds.max}`, clear: () => update({ min: null, max: null }) });
  if (f.rating) chips.push({ key: "rating", label: t.ratingUp(f.rating), clear: () => update({ rating: 0 }) });
  if (f.deal) chips.push({ key: "deal", label: t.onlyDeal, clear: () => update({ deal: false }) });
  if (f.stock) chips.push({ key: "stock", label: t.onlyStock, clear: () => update({ stock: false }) });
  if (f.isNew) chips.push({ key: "new", label: t.onlyNew, clear: () => update({ isNew: false }) });

  const filterPanel = (
    <div>
      <Group title={t.category}>
        <ul>
          <li><label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-base"><input type="radio" name="cat" checked={!f.cat} onChange={() => update({ cat: "" })} className="accent-[var(--accent)]" /><span className="flex-1">{t.allCategories}</span></label></li>
          {shopCategories.map((c) => (
            <li key={c.id}><label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-base"><input type="radio" name="cat" checked={f.cat === c.id} onChange={() => update({ cat: c.id })} className="accent-[var(--accent)]" /><span className="flex-1">{c[locale]}</span><span className="text-[.9rem] text-muted">{fmtNum(catCounts[c.id] || 0, locale)}</span></label></li>
          ))}
        </ul>
      </Group>
      <Group title={t.price}>
        <div className="flex items-center gap-2" dir="ltr">
          <input inputMode="decimal" value={minTxt} onChange={(e) => setMinTxt(e.target.value)} onBlur={() => update({ min: minTxt === "" ? null : toNum(minTxt) })} placeholder={`${t.priceFrom} ${priceBounds.min}`} aria-label={t.priceFrom} className="h-10 w-full min-w-0 rounded-xl border border-line bg-surface px-3 text-base text-fg outline-none focus:border-[var(--accent)]" />
          <span className="text-muted">–</span>
          <input inputMode="decimal" value={maxTxt} onChange={(e) => setMaxTxt(e.target.value)} onBlur={() => update({ max: maxTxt === "" ? null : toNum(maxTxt) })} placeholder={`${t.priceTo} ${priceBounds.max}`} aria-label={t.priceTo} className="h-10 w-full min-w-0 rounded-xl border border-line bg-surface px-3 text-base text-fg outline-none focus:border-[var(--accent)]" />
        </div>
        <input type="range" min={priceBounds.min} max={priceBounds.max} value={f.max ?? priceBounds.max} dir="ltr" aria-label={t.priceTo} onChange={(e) => { const v = Number(e.target.value); setMaxTxt(String(v)); update({ max: v >= priceBounds.max ? null : v }); }} className="mt-4 w-full accent-[var(--accent)]" />
      </Group>
      <Group title={t.brand}>
        <div className="max-h-56 overflow-y-auto pe-1">
          {allBrands.map((b) => <Check key={b} checked={f.brands.includes(b)} onChange={() => toggle("brands", b)} label={<span dir="ltr">{b}</span>} count={brandCounts[b] || 0} />)}
        </div>
      </Group>
      <Group title={t.color} open={false}>
        <div className="flex flex-wrap gap-2">
          {colorFacets.map((c) => {
            const on = f.colors.includes(c.en);
            return <button key={c.en} type="button" onClick={() => toggle("colors", c.en)} aria-pressed={on} title={c[locale]} className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[.9rem] font-bold ${on ? "border-[var(--accent)] bg-[var(--accent-soft)] text-fg" : "border-line text-fg"}`}><i className="block h-3.5 w-3.5 rounded-full border border-black/10" style={{ background: c.hex }} />{c[locale]}</button>;
          })}
        </div>
      </Group>
      <Group title={t.rating} open={false}>
        {[4.5, 4, 3.5].map((r) => <label key={r} className="flex cursor-pointer items-center gap-2.5 py-1.5 text-base"><input type="radio" name="rating" checked={f.rating === r} onChange={() => update({ rating: r })} className="accent-[var(--accent)]" />{t.ratingUp(r)}</label>)}
        <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-base"><input type="radio" name="rating" checked={!f.rating} onChange={() => update({ rating: 0 })} className="accent-[var(--accent)]" />{t.allCategories}</label>
      </Group>
      <Group title={t.only}>
        <Check checked={f.stock} onChange={() => update({ stock: !f.stock })} label={t.onlyStock} />
        <Check checked={f.deal} onChange={() => update({ deal: !f.deal })} label={t.onlyDeal} />
        <Check checked={f.isNew} onChange={() => update({ isNew: !f.isNew })} label={t.onlyNew} />
      </Group>
    </div>
  );

  return (
    <>
      {!filtered && <BannerSlider locale={locale} />}

      {/* Compact title + big search */}
      <section className="mx-auto max-w-7xl px-4 pb-2 pt-5 sm:px-5 sm:pt-7">
        <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-10">
          <h1 className="sf-h1 min-w-0 text-center text-fg lg:text-start">{t.heroTitle}<span className="block text-base font-extrabold text-accent sm:text-lg">{SEO[locale].heroKeywords}</span></h1>
          <div className="min-w-0"><BigSearch locale={locale} value={f.q} onSubmit={(q) => { update({ q }); document.getElementById("store")?.scrollIntoView({ behavior: "smooth", block: "start" }); }} />
            <div className="sf-scroll mt-3 flex items-center gap-2 overflow-x-auto pb-1 lg:justify-center">
              <span className="shrink-0 text-sm font-bold text-muted">{t.trending}:</span>
              {t.trendingItems.map((x) => <button key={x} type="button" className="chip shrink-0 !py-1" style={{ color: "var(--fg)" }} onClick={() => { update({ q: x }); document.getElementById("store")?.scrollIntoView({ behavior: "smooth" }); }}>{x}</button>)}
            </div>
          </div>
        </div>
      </section>

      {/* Category circles */}
      <section aria-label={t.categories} className="mx-auto max-w-7xl px-4 py-4 sm:px-5">
        <ul className="sf-scroll flex gap-4 overflow-x-auto pb-2 sm:justify-center sm:gap-6">
          <li className="shrink-0"><button type="button" onClick={() => update({ cat: "" })} className="group flex w-[4.6rem] flex-col items-center gap-2 sm:w-24"><span className={`grid h-[4.2rem] w-[4.2rem] place-items-center rounded-full border-2 bg-[var(--accent-soft)] text-lg font-extrabold text-accent transition-transform group-hover:-translate-y-1 sm:h-20 sm:w-20 ${!f.cat ? "border-[var(--accent)]" : "border-transparent"}`}>★</span><span className="text-[.9rem] font-bold text-fg">{t.allCategories}</span></button></li>
          {shopCategories.map((c) => (
            <li key={c.id} className="shrink-0">
              <button type="button" onClick={() => { update({ cat: f.cat === c.id ? "" : c.id }); document.getElementById("store")?.scrollIntoView({ behavior: "smooth" }); }} className="group flex w-[4.6rem] flex-col items-center gap-2 sm:w-24" aria-pressed={f.cat === c.id}>
                <span className={`relative h-[4.2rem] w-[4.2rem] overflow-hidden rounded-full border-2 bg-[var(--accent-soft)] transition-transform group-hover:-translate-y-1 sm:h-20 sm:w-20 ${f.cat === c.id ? "border-[var(--accent)]" : "border-transparent"}`}>
                  <Image src={`/images/shop/products/${CAT_IMAGE[c.id]}.webp`} alt="" width={160} height={160} sizes="80px" className="h-full w-full object-cover" />
                </span>
                <span className="text-center text-[.9rem] font-bold leading-4 text-fg">{c[locale]}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Deals rail */}
      {!filtered && (
        <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-5" aria-labelledby="deals-h">
          <div className="overflow-hidden rounded-3xl p-4 sm:p-6" style={{ background: "linear-gradient(135deg,#ff86b6,#d12e72)" }}>
            <div className="mb-4 flex items-center justify-between gap-3 text-white">
              <h2 id="deals-h" className="text-xl font-extrabold sm:text-2xl" style={{ fontFamily: "var(--font-sans)" }}>{t.deals}</h2>
              <Link href={`/${locale}?deal=1#store`} className="rounded-full bg-white/20 px-4 py-2 text-[.9rem] font-bold text-white backdrop-blur hover:bg-white/30">{t.dealsAll}</Link>
            </div>
            <ul className="sf-scroll flex snap-x gap-3 overflow-x-auto pb-2">
              {deals.map((p) => <li key={p.id} className="w-[11.5rem] shrink-0 snap-start sm:w-[14rem]"><ProductCard p={p} locale={locale} /></li>)}
            </ul>
          </div>
        </section>
      )}

      {/* Store */}
      <section id="store" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 sm:px-5" aria-labelledby="store-h">
        <h2 id="store-h" className="sr-only">{t.storeName}</h2>
        <div className="grid gap-6 lg:grid-cols-[17rem_1fr]">
          <aside className="hidden self-start rounded-2xl border border-line bg-surface p-4 lg:sticky lg:top-28 lg:block" aria-label={t.filtersTitle}>
            <div className="flex items-center justify-between pb-1"><p className="text-base font-extrabold text-fg">{t.filters}</p>{filtered && <button type="button" className="text-[.9rem] font-bold text-accent" onClick={() => update({ ...EMPTY })}>{t.clearAll}</button>}</div>
            {filterPanel}
          </aside>

          <div className="min-w-0">
            <div className="rounded-2xl border border-line bg-surface p-3 sm:p-4">
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setDrawer(true)} className="btn-ghost !h-10 shrink-0 !px-4 text-base lg:!hidden">{t.filters}{chips.length ? ` (${fmtNum(chips.length, locale)})` : ""}</button>
                <p className="ms-auto shrink-0 text-base font-bold text-muted" aria-live="polite">{t.results(list.length)}</p>
              </div>
              <div className="sf-scroll mt-3 flex items-center gap-2 overflow-x-auto pb-1" role="group" aria-label={t.sortBy}>
                <span className="shrink-0 text-base font-extrabold text-fg">{t.sortBy}:</span>
                {SORTS.map((s) => <button key={s} type="button" aria-pressed={f.sort === s} onClick={() => update({ sort: s })} className={`shrink-0 rounded-full px-3.5 py-1.5 text-[.97rem] font-bold transition-colors ${f.sort === s ? "bg-[var(--accent)] text-white" : "text-fg hover:bg-[var(--accent-soft)]"}`}>{t.sorts[s]}</button>)}
              </div>
              {chips.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
                  {chips.map((c) => <button key={c.key} type="button" onClick={c.clear} className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] py-1 ps-3 pe-2 text-[.9rem] font-bold text-fg">{c.label}<CloseIcon width={13} height={13} /></button>)}
                  <button type="button" onClick={() => update({ ...EMPTY })} className="text-[.9rem] font-bold text-accent">{t.clearAll}</button>
                </div>
              )}
            </div>

            {list.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-line bg-surface p-10 text-center">
                <p className="text-lg font-extrabold text-fg">{t.empty}</p>
                <p className="mt-2 text-base text-muted">{t.emptyText}</p>
                <button type="button" onClick={() => update({ ...EMPTY })} className="btn-primary mt-6">{t.clearAll}</button>
              </div>
            ) : (
              <>
                <ul className="mt-4 grid auto-rows-fr grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                  {list.slice(0, shown).map((p, i) => <li key={p.id}><ProductCard p={p} locale={locale} priority={i < 4} /></li>)}
                </ul>
                {shown < list.length && <div className="mt-8 text-center"><button type="button" className="btn-ghost" onClick={() => setShown((s) => s + PAGE)}>{t.showMore} ({fmtNum(list.length - shown, locale)})</button></div>}
              </>
            )}
          </div>
        </div>
      </section>

      {/* Mobile filter drawer */}
      {drawer && (
        <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-label={t.filtersTitle}>
          <button type="button" aria-label="Close" className="absolute inset-0 bg-black/50" onClick={() => setDrawer(false)} />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-3xl bg-surface shadow-2xl lg:inset-y-0 lg:end-0 lg:start-auto lg:max-h-none lg:w-[26rem] lg:rounded-none lg:rounded-s-3xl">
            <div className="flex items-center justify-between border-b border-line px-5 py-4"><p className="text-lg font-extrabold text-fg">{t.filtersTitle}</p><button type="button" onClick={() => setDrawer(false)} className="icon-btn" aria-label="Close"><CloseIcon width={18} height={18} /></button></div>
            <div className="flex-1 overflow-y-auto px-5 pb-4">{filterPanel}</div>
            <div className="flex gap-3 border-t border-line p-4">
              {filtered && <button type="button" className="btn-ghost shrink-0" onClick={() => update({ ...EMPTY })}>{t.clearAll}</button>}
              <button type="button" className="btn-primary flex-1 justify-center" onClick={() => setDrawer(false)}>{t.apply(list.length)}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
