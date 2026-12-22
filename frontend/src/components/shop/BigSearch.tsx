"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { SearchIcon, CloseIcon } from "@/components/Icons";
import { shopProducts } from "@/data/shop";
import { SHOP_TEXT } from "./text";
import { fmtPrice, imgOf, matchesQuery, nameOf } from "./lib";

export default function BigSearch({ locale, value, onSubmit }: { locale: Locale; value: string; onSubmit: (q: string) => void }) {
  const t = SHOP_TEXT[locale];
  const [q, setQ] = useState(value);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLFormElement>(null);
  useEffect(() => setQ(value), [value]);
  useEffect(() => {
    const on = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", on); return () => document.removeEventListener("mousedown", on);
  }, []);
  const hits = useMemo(() => (q.trim().length >= 1 ? shopProducts.filter((p) => matchesQuery(p, q)).slice(0, 6) : []), [q]);
  const submit = (term: string) => { setOpen(false); onSubmit(term.trim()); };
  return (
    <form ref={box} role="search" onSubmit={(e) => { e.preventDefault(); submit(q); }} className="relative mx-auto w-full max-w-3xl">
      <div className="flex items-center gap-2 rounded-[1.4rem] border-2 border-[var(--accent)] bg-surface p-1.5 shadow-[var(--shadow)] focus-within:ring-4 focus-within:ring-[var(--accent-soft)]">
        <SearchIcon width={24} height={24} className="mx-2 shrink-0 text-accent" />
        <input value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} type="search" inputMode="search" enterKeyHint="search" autoComplete="off"
          placeholder={t.searchPlaceholder} aria-label={t.searchPlaceholder} className="h-12 min-w-0 flex-1 bg-transparent text-base text-fg outline-none placeholder:text-muted sm:h-14 sm:text-lg" />
        {q && <button type="button" aria-label="Clear" onClick={() => { setQ(""); submit(""); }} className="icon-btn !h-9 !w-9 shrink-0 !border-transparent text-muted"><CloseIcon width={16} height={16} /></button>}
        <button type="submit" className="btn-primary !h-12 shrink-0 !px-6 text-base sm:!h-14 sm:!px-9">{t.searchBtn}</button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow)]">
          {q.trim() ? (
            hits.length ? (
              <>
                <p className="px-4 pt-3 text-[.9rem] font-bold text-muted">{t.suggestions}</p>
                <ul>
                  {hits.map((p) => (
                    <li key={p.id}>
                      <Link href={`/${locale}/product/${p.id}`} className="flex items-center gap-3 px-4 py-2.5 hover:bg-[var(--accent-soft)]" onClick={() => setOpen(false)}>
                        <Image src={imgOf(p)} alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                        <span className="min-w-0 flex-1"><span className="block truncate text-base font-bold text-fg">{nameOf(p, locale)}</span><span className="block text-[.9rem] text-muted" dir="ltr" style={{ textAlign: locale === "en" ? "left" : "right" }}>{p.brand}</span></span>
                        <span className="text-base font-extrabold text-accent" dir="ltr">{fmtPrice(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <button type="submit" className="w-full border-t border-line px-4 py-3 text-start text-base font-bold text-accent hover:bg-[var(--accent-soft)]">{t.searchResultsFor} «{q}»</button>
              </>
            ) : <p className="px-4 py-5 text-base text-muted">{t.noSuggestions}</p>
          ) : (
            <div className="p-4">
              <p className="text-[.9rem] font-bold text-muted">{t.trending}</p>
              <div className="mt-3 flex flex-wrap gap-2">{t.trendingItems.map((x) => <button key={x} type="button" className="chip" style={{ color: "var(--fg)" }} onClick={() => { setQ(x); submit(x); }}>{x}</button>)}</div>
            </div>
          )}
        </div>
      )}
    </form>
  );
}
