"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { SHOP_TEXT } from "./text";

const BANNERS = [
  { file: "maybelline-nyx-gift", href: "?brand=NYX%20Professional%20Makeup#store" },
  { file: "maybelline-vinyl-ink", href: "?cat=lips#store" },
  { file: "ibra-sponges", href: "?cat=tools#store" },
  { file: "mehron-sale", href: "?deal=1#store" },
  { file: "gosh-mini-mascara", href: "?cat=eyes#store" },
];
// order matches SHOP_TEXT.banners.alt
const ALT_ORDER = [2, 1, 0, 3, 4];

export default function BannerSlider({ locale }: { locale: Locale }) {
  const t = SHOP_TEXT[locale];
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);
  const n = BANNERS.length;
  const timer = useRef<number | undefined>(undefined);
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);
  // Warm the browser cache with every slide right after the first paint, so no slide is ever blank when it slides in.
  useEffect(() => { const id = window.setTimeout(() => BANNERS.forEach((b) => { const im = new window.Image(); im.src = `/images/shop/banners/${b.file}.webp`; }), 300); return () => window.clearTimeout(id); }, []);
  useEffect(() => { setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (paused || reduce) return;
    timer.current = window.setInterval(() => setI((v) => (v + 1) % n), 5200);
    return () => window.clearInterval(timer.current);
  }, [paused, reduce, n]);
  return (
    <section aria-roledescription="carousel" aria-label="Promotions" className="relative w-full" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="relative aspect-[16/9] overflow-hidden bg-[var(--accent-soft)] sm:aspect-[1500/337]" dir="ltr">
        <div className="flex h-full transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ transform: `translateX(-${i * 100}%)` }}>
          {BANNERS.map((b, k) => (
            <Link key={b.file} href={`/${locale}${b.href}`} className="block h-full w-full shrink-0" aria-hidden={k !== i} tabIndex={k === i ? 0 : -1} aria-label={t.banners.alt[ALT_ORDER[k]]}>
              <span className="relative block h-full w-full">
                <Image src={`/images/shop/banners/${b.file}.webp`} alt={t.banners.alt[ALT_ORDER[k]]} width={1500} height={337} sizes="100vw" priority={k === 0} fetchPriority={k === 0 ? "high" : "auto"} unoptimized loading={k < 2 ? "eager" : "lazy"} className="h-full w-full object-cover object-[50%_50%]" />
                <span dir="auto" className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent px-4 pb-8 pt-12 text-lg font-extrabold leading-snug text-white sm:hidden">{t.banners.alt[ALT_ORDER[k]]}</span>
              </span>
            </Link>
          ))}
        </div>
        <button type="button" aria-label="Previous" onClick={() => go(i - 1)} className="icon-btn absolute start-2 top-1/2 max-sm:!hidden -translate-y-1/2 !border-white/60 bg-white/85 text-fg backdrop-blur">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
        </button>
        <button type="button" aria-label="Next" onClick={() => go(i + 1)} className="icon-btn absolute end-2 top-1/2 max-sm:!hidden -translate-y-1/2 !border-white/60 bg-white/85 text-fg backdrop-blur">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
        </button>
      </div>
      <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-0.5 max-sm:bottom-1" role="tablist" aria-label="Slides">
        {BANNERS.map((b, k) => (
          <button key={b.file} type="button" role="tab" aria-selected={k === i} aria-label={`${k + 1}`} onClick={() => go(k)} className={`h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-[var(--accent)]" : "w-2.5 bg-white/80"}`} />
        ))}
      </div>
    </section>
  );
}
