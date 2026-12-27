"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BAR_TEXT } from "./barText";
import type { ShopProduct } from "@/data/shop";
import type { Locale } from "@/lib/i18n";
import { useStore } from "@/components/StoreProvider";
import { SHOP_TEXT } from "./text";
import { discountOf, fmtNum, fmtPrice, imgOf, nameOf } from "./lib";

export function Stars({ value, locale }: { value: number; locale: Locale }) {
  return (
    <span className="inline-flex items-center gap-1 text-[.9rem] font-bold" dir="ltr">
      <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="var(--accent-2)"><path d="m12 2.6 2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.2 1.1-6.5L2.6 9.500l6.5-.9L12 2.600Z" /></svg>
      <span className="text-fg">{fmtNum(value, locale, 1)}</span>
    </span>
  );
}

export default function ProductCard({ p, locale, priority = false }: { p: ShopProduct; locale: Locale; priority?: boolean }) {
  const t = SHOP_TEXT[locale];
  const { addToCart, cart } = useStore();
  const inCart = cart[p.id] || 0;
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<"ssr" | "pre" | "in">("ssr");
  useEffect(() => {
    const el = ref.current; if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPhase("in"); return; }
    setPhase("pre");
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { setPhase("in"); io.disconnect(); } }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return; const el = ref.current; if (!el) return; const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`); el.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`); el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(0)}%`); el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(0)}%`);
  };
  const untilt = () => { const el = ref.current; if (!el) return; el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg"); };
  const [done, setDone] = useState(false);
  const off = discountOf(p);
  const out = p.stock <= 0;
  const href = `/${locale}/product/${p.id}`;
  const add = () => { addToCart(p.id); setDone(true); window.setTimeout(() => setDone(false), 1600); };
  const bt = BAR_TEXT[locale];
  return (
    <article ref={ref} onPointerMove={tilt} onPointerLeave={untilt} data-phase={phase} className={`sf-card sf-3d group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-surface ${inCart ? "border-[var(--accent)]" : "border-line"}`}>
      <span className="sf-shine" aria-hidden="true" />
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden sm:aspect-[6/5] bg-[var(--accent-soft)]" >
        <Image src={imgOf(p)} alt={nameOf(p, locale)} width={720} height={720} sizes="(min-width:1280px) 22vw, (min-width:768px) 30vw, 48vw" priority={priority}
          className={`h-full w-full object-cover object-[50%_46%] transition-transform duration-500 group-hover:scale-[1.04] ${out ? "opacity-60 grayscale-[.4]" : ""}`} />
        <span className="absolute start-2 top-2 flex flex-col gap-1">
          {p.isNew && <span className="rounded-full bg-fg px-2.5 py-1 text-[.8rem] font-bold text-white">{t.newBadge}</span>}
          {inCart > 0 && <span className="lx-bump inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-2.5 py-1 text-[.8rem] font-bold text-white"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500" /></svg>{bt.inCart}</span>}
        </span>
        {out && <span className="absolute inset-x-0 bottom-0 bg-black/55 py-1.5 text-center text-[.9rem] font-bold text-white">{t.outOfStock}</span>}
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-2.5 sm:p-3">
        <p className="truncate text-[.88rem] font-bold text-muted" dir="ltr" style={{ textAlign: locale === "en" ? "left" : "right" }}>{p.brand}</p>
        <h3 className="sf-title text-[1.08rem] font-bold leading-6 text-fg"><Link href={href} className="hover:text-accent">{nameOf(p, locale)}</Link></h3>
        <div className="flex items-center justify-between gap-2">
          <Stars value={p.rating} locale={locale} />
          {p.colors.length > 1 ? (
            <span className="flex items-center gap-1" aria-hidden="true">
              {p.colors.slice(0, 4).map((c) => <i key={c.en} className="block h-3.5 w-3.5 rounded-full border border-black/10" style={{ background: c.hex }} />)}
              {p.colors.length > 4 && <span className="text-[.75rem] text-muted">+{p.colors.length - 4}</span>}
            </span>
          ) : null}
        </div>
        {!out && p.stock <= 5 && <p className="text-[.88rem] font-bold text-[#d1245c]">{t.lastOnes(p.stock)}</p>}
        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          {off > 0 ? <span className="rounded-lg bg-[#e11d63] px-2 py-1 text-[.9rem] font-extrabold text-white">{fmtNum(off, locale)}%</span> : <span />}
          <div className="text-end" dir="ltr">
            <p className={`text-xl font-extrabold leading-none ${out ? "text-muted" : "text-fg"}`}>{fmtPrice(p.price)}</p>
            {off > 0 && p.oldPrice ? <p className="mt-1 text-[.9rem] text-muted line-through">{fmtPrice(p.oldPrice)}</p> : null}
          </div>
        </div>
        <button type="button" onClick={add} disabled={out} className={`sf-add mt-1.5 ${inCart > 0 ? "sf-incart" : ""}`}>
          {out ? t.outOfStock : done ? (<><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500" /></svg>{t.added}</>) : inCart > 0 ? (<><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500" /></svg>{bt.inCart} ({fmtNum(inCart, locale)}) +</>) : (<><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>{t.addToCart}</>)}
        </button>
      </div>
    </article>
  );
}
