"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { useStore } from "./StoreProvider";
import LangList from "./LangList";
import { Flag } from "./Flags";
import { BAR_TEXT } from "./shop/barText";
import { fmtNum } from "./shop/lib";

const I = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };

// Always-visible bar: shop, filters, language, cart (with live count), back to top. Also shows the "added to cart" toast.
export default function BottomBar({ locale }: { locale: Locale }) {
  const t = BAR_TEXT[locale];
  const router = useRouter();
  const pathname = usePathname() ?? "";
  const { cart, total, products } = useStore();
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const [bump, setBump] = useState(false);
  const [toast, setToast] = useState<{ id: string; name: string; image: string } | null>(null);
  const [lang, setLang] = useState(false);
  const [tip, setTip] = useState<string | null>(null);
  const tipTimer = useRef<number | undefined>(undefined);
  const showTip = (k: string) => { setTip(k); window.clearTimeout(tipTimer.current); tipTimer.current = window.setTimeout(() => setTip(null), 1600); };
  const [showTop, setShowTop] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const isHome = pathname === `/${locale}`;

  useEffect(() => {
    const on = (e: Event) => {
      const id = (e as CustomEvent<{ id: string }>).detail.id;
      const p = products.find((x) => x.id === id);
      setBump(true); window.setTimeout(() => setBump(false), 600);
      if (p) setToast({ id, name: p.name[locale], image: p.image });
      window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setToast(null), 3200);
    };
    window.addEventListener("luxora:added", on); return () => window.removeEventListener("luxora:added", on);
  }, [products, locale]);
  useEffect(() => { const on = () => setShowTop(window.scrollY > 700); on(); window.addEventListener("scroll", on, { passive: true }); return () => window.removeEventListener("scroll", on); }, []);
  useEffect(() => { setLang(false); }, [pathname]);
  useEffect(() => { const on = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest?.("[data-langpop]")) setLang(false); }; document.addEventListener("mousedown", on); return () => document.removeEventListener("mousedown", on); }, []);

  const openFilters = () => { if (isHome) window.dispatchEvent(new Event("luxora:filters")); else router.push(`/${locale}?filters=1#store`); };
  const item = "group relative grid h-12 min-w-0 flex-1 place-items-center rounded-2xl text-fg transition-colors hover:bg-[var(--accent-soft)] active:scale-95";

  return (
    <>
      {toast && (
        <div role="status" aria-live="polite" className="lx-toast fixed inset-x-3 bottom-[5rem] z-[75] mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-line bg-surface p-3 shadow-[var(--shadow)]">
          <Image src={toast.image} alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-xl object-cover" />
          <div className="min-w-0 flex-1"><p className="flex items-center gap-1.5 text-[.95rem] font-extrabold leading-tight text-accent" style={{ whiteSpace: "nowrap" }}><svg {...I} width={18} height={18} strokeWidth={2.6}><path d="m5 12.500 4.500 4.500L19 7.500" /></svg><span className="min-w-0 truncate">{t.addedToast}</span></p><p className="truncate text-sm font-semibold text-muted">{toast.name}</p></div>
          <Link href={`/${locale}/cart`} className="btn-primary !h-9 shrink-0 !px-3 !text-[.85rem]">{t.viewCart}</Link>
        </div>
      )}
      <nav aria-label="Quick actions" className="luxora-bar fixed inset-x-3 bottom-3 z-[70] mx-auto flex max-w-sm items-center gap-0.5 rounded-full border border-line p-1.5 shadow-[0_10px_40px_-8px_rgba(209,46,114,.45)] backdrop-blur-xl" style={{ paddingBottom: "calc(.375rem + env(safe-area-inset-bottom))", background: "color-mix(in srgb, var(--surface) 96%, transparent)" }}>
        <Link href={`/${locale}`} className={item} aria-label={t.shop} title={t.shop} aria-current={isHome ? "page" : undefined} onClick={() => showTip("shop")}>
          <svg {...I}><path d="M3 10.500 12 3l9 7.500V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9.500Z" /></svg>
          <span className={`lx-tip ${tip === "shop" ? "lx-tip-on" : ""}`} aria-hidden="true">{t.shop}</span>
        </Link>
        <button type="button" onClick={() => { showTip("filters"); openFilters(); }} className={item} aria-label={t.filters} title={t.filters}>
          <svg {...I}><path d="M4 6h16M7 12h10M10 18h4" /></svg>
          <span className={`lx-tip ${tip === "filters" ? "lx-tip-on" : ""}`} aria-hidden="true">{t.filters}</span>
        </button>
        <div className="flex min-w-0 flex-1" data-langpop>
          <button type="button" onClick={() => { showTip("lang"); setLang((v) => !v); }} aria-expanded={lang} aria-haspopup="dialog" aria-label={t.language} title={t.language} className={item + " w-full"}>
            <Flag locale={locale} size={26} />
            <span className={`lx-tip ${tip === "lang" && !lang ? "lx-tip-on" : ""}`} aria-hidden="true">{t.language}</span>
          </button>
          {lang && (
            <>
              <button type="button" aria-label="Close" className="fixed inset-0 z-[71] cursor-default bg-black/25" onClick={() => setLang(false)} />
              <div role="dialog" aria-label={t.language} className="lx-pop fixed inset-x-3 bottom-[5.3rem] z-[72] mx-auto max-w-sm rounded-3xl border border-line bg-surface p-4 shadow-[var(--shadow)]">
                <p className="mb-3 text-center text-base font-extrabold text-fg">{t.pickLanguage}</p>
                <LangList locale={locale} onPick={() => setLang(false)} />
              </div>
            </>
          )}
        </div>
        <Link href={`/${locale}/cart`} className={item} aria-label={`${t.cart} (${count})`} title={t.cart} onClick={() => showTip("cart")}>
          <span className={`relative ${bump ? "lx-bump" : ""}`}>
            <svg {...I}><path d="M3 4h2.200l2.100 11h10.400l2-8H6.200M9 20.500a.9.9 0 1 0 0-.1M17 20.500a.9.9 0 1 0 0-.1" /></svg>
            {count > 0 && <span className="absolute -end-2.5 -top-2 grid h-[1.15rem] min-w-[1.15rem] place-items-center rounded-full bg-[#e11d63] px-1 text-[.7rem] font-extrabold leading-none text-white" aria-hidden="true">{fmtNum(count, locale)}</span>}
          </span>
          <span className={`lx-tip ${tip === "cart" ? "lx-tip-on" : ""}`} aria-hidden="true">{t.cart}</span>
        </Link>
        <button type="button" onClick={() => { showTip("top"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={`${item} ${showTop ? "" : "pointer-events-none opacity-35"}`} aria-label={t.top} title={t.top} disabled={!showTop}>
          <svg {...I}><path d="m6 14 6-6 6 6M12 8v12" /></svg>
          <span className={`lx-tip ${tip === "top" ? "lx-tip-on" : ""}`} aria-hidden="true">{t.top}</span>
        </button>
      </nav>
    </>
  );
}
