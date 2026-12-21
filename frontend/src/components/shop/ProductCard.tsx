"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ShopProduct } from "@/data/shop";
import type { Locale } from "@/lib/i18n";
import { useStore } from "@/components/StoreProvider";
import { SHOP_TEXT } from "./text";
import { discountOf, fmtNum, fmtPrice, imgOf, nameOf } from "./lib";

export function Stars({ value, locale }: { value: number; locale: Locale }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs font-bold" dir="ltr">
      <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="var(--accent-2)"><path d="m12 2.6 2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.2 1.1-6.5L2.6 9.500l6.5-.9L12 2.600Z" /></svg>
      <span className="text-fg">{fmtNum(value, locale, 1)}</span>
    </span>
  );
}

export default function ProductCard({ p, locale, priority = false }: { p: ShopProduct; locale: Locale; priority?: boolean }) {
  const t = SHOP_TEXT[locale];
  const { addToCart } = useStore();
  const [done, setDone] = useState(false);
  const off = discountOf(p);
  const out = p.stock <= 0;
  const href = `/${locale}/product/${p.id}`;
  const add = () => { addToCart(p.id); setDone(true); window.setTimeout(() => setDone(false), 1600); };
  return (
    <article className="sf-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-shadow duration-300 hover:shadow-[var(--shadow)]">
      <Link href={href} className="relative block aspect-square overflow-hidden bg-[var(--accent-soft)]" aria-label={nameOf(p, locale)}>
        <Image src={imgOf(p)} alt="" width={720} height={720} sizes="(min-width:1280px) 22vw, (min-width:768px) 30vw, 48vw" priority={priority}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${out ? "opacity-60 grayscale-[.4]" : ""}`} />
        <span className="absolute start-2 top-2 flex flex-col gap-1">
          {p.isNew && <span className="rounded-full bg-fg px-2.5 py-1 text-[.68rem] font-bold text-white">{t.newBadge}</span>}
        </span>
        {out && <span className="absolute inset-x-0 bottom-0 bg-black/55 py-1.5 text-center text-xs font-bold text-white">{t.outOfStock}</span>}
      </Link>
      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
        <p className="truncate text-[.72rem] font-semibold text-muted" dir="ltr" style={{ textAlign: locale === "en" ? "left" : "right" }}>{p.brand}</p>
        <h3 className="sf-title text-[.92rem] font-bold leading-6 text-fg"><Link href={href} className="hover:text-accent">{nameOf(p, locale)}</Link></h3>
        <div className="flex items-center justify-between gap-2">
          <Stars value={p.rating} locale={locale} />
          {p.colors.length > 1 ? (
            <span className="flex items-center gap-1" aria-hidden="true">
              {p.colors.slice(0, 4).map((c) => <i key={c.en} className="block h-3.5 w-3.5 rounded-full border border-black/10" style={{ background: c.hex }} />)}
              {p.colors.length > 4 && <span className="text-[.65rem] text-muted">+{p.colors.length - 4}</span>}
            </span>
          ) : null}
        </div>
        {!out && p.stock <= 5 && <p className="text-[.72rem] font-semibold text-[#d1245c]">{t.lastOnes(p.stock)}</p>}
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          {off > 0 ? <span className="rounded-lg bg-[#e11d63] px-2 py-1 text-xs font-extrabold text-white">{fmtNum(off, locale)}%</span> : <span />}
          <div className="text-end" dir="ltr">
            <p className={`text-lg font-extrabold leading-none ${out ? "text-muted" : "text-fg"}`}>{fmtPrice(p.price)}</p>
            {off > 0 && p.oldPrice ? <p className="mt-1 text-xs text-muted line-through">{fmtPrice(p.oldPrice)}</p> : null}
          </div>
        </div>
        <button type="button" onClick={add} disabled={out} className="btn-primary mt-2 !h-10 w-full justify-center !px-3 text-[.85rem] disabled:cursor-not-allowed disabled:opacity-50 disabled:!transform-none">
          {out ? t.outOfStock : done ? t.added : t.addToCart}
        </button>
      </div>
    </article>
  );
}
