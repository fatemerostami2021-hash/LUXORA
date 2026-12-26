"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { SHOP_TEXT } from "./shop/text";

type Evt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

const T = {
  fa: { title: "اپلیکیشن لوکسورا را نصب کن", text: "سریع‌تر باز می‌شود، روی صفحه‌ی اصلی گوشی‌ات می‌نشیند و بدون نوار آدرس کار می‌کند.", install: "نصب اپلیکیشن", later: "بعداً", ios: "در سافاری دکمه‌ی اشتراک‌گذاری را بزن و گزینه‌ی «Add to Home Screen» را انتخاب کن.", ok: "متوجه شدم" },
  en: { title: "Install the LUXORA app", text: "It opens faster, sits on your home screen and runs without the browser bar.", install: "Install app", later: "Later", ios: "In Safari tap the Share button, then choose “Add to Home Screen”.", ok: "Got it" },
  ar: { title: "ثبّتي تطبيق لوكسورا", text: "يفتح أسرع ويظهر على شاشتك الرئيسية ويعمل دون شريط المتصفح.", install: "تثبيت التطبيق", later: "لاحقاً", ios: "في سفاري اضغطي زر المشاركة ثم اختاري «إضافة إلى الشاشة الرئيسية».", ok: "فهمت" },
} as const;

const get = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const set = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } };
const DAY = 86400000;

// One first-visit popup: cookie choice + "install the app" (Android/desktop prompt, or iOS instructions).
export default function FirstVisitSheet({ locale }: { locale: Locale }) {
  const c = SHOP_TEXT[locale].cookie;
  const t = T[locale];
  const [ready, setReady] = useState(false);       // waits for the New Year splash to finish
  const [needCookie, setNeedCookie] = useState(false);
  const [ev, setEv] = useState<Evt | null>(null);
  const [ios, setIos] = useState(false);
  const [iosHelp, setIosHelp] = useState(false);
  const [installDismissed, setInstallDismissed] = useState(true);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    setNeedCookie(!get("luxora_cookie"));
    const last = Number(get("luxora_pwa_later") || 0); setInstallDismissed(Date.now() - last < 7 * DAY);
    const standalone = window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    setInstalled(standalone);
    const ua = navigator.userAgent; setIos(/iphone|ipad|ipod/i.test(ua) && !/crios|fxios/i.test(ua) ? true : /iphone|ipad|ipod/i.test(ua));
    const before = (e: Event) => { e.preventDefault(); setEv(e as Evt); };
    const done = () => { setInstalled(true); setEv(null); };
    window.addEventListener("beforeinstallprompt", before); window.addEventListener("appinstalled", done);
    // show after the splash (if any) is closed
    let t1 = 0;
    const open = () => { t1 = window.setTimeout(() => setReady(true), 700); };
    const splash = () => !!document.querySelector(".ny-splash");
    if (splash()) { const on = () => open(); window.addEventListener("luxora:splash-closed", on, { once: true }); } else open();
    return () => { window.removeEventListener("beforeinstallprompt", before); window.removeEventListener("appinstalled", done); window.clearTimeout(t1); };
  }, []);

  const canInstall = !installed && !installDismissed && (!!ev || ios);
  const show = ready && (needCookie || canInstall);

  const close = useCallback(() => setReady(false), []);
  const choose = (v: "all" | "essential") => { set("luxora_cookie", v); setNeedCookie(false); if (!canInstall) close(); };
  const install = async () => {
    if (ev) { await ev.prompt(); const r = await ev.userChoice; if (r.outcome === "dismissed") set("luxora_pwa_later", String(Date.now())); setEv(null); close(); }
    else if (ios) setIosHelp(true);
  };
  const later = () => { set("luxora_pwa_later", String(Date.now())); setInstallDismissed(true); if (!needCookie) close(); };

  if (!show) return null;
  return (
    <div role="dialog" aria-label="LUXORA" className="fixed inset-x-3 bottom-[5.6rem] z-[85] mx-auto max-w-xl overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_20px_60px_-15px_rgba(209,46,114,.55)]" style={{ animation: "lx-rise .45s cubic-bezier(.2,.8,.2,1)" }}>
      {canInstall && (
        <div className="flex items-start gap-3 p-4" style={{ background: "linear-gradient(135deg,#ffe3ee,#ffd0e2)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/icon-192.png" alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-2xl shadow" />
          <div className="min-w-0 flex-1">
            <p className="text-lg font-extrabold leading-snug text-fg">{t.title}</p>
            <p className="mt-1 text-base font-semibold leading-6 text-muted">{iosHelp ? t.ios : t.text}</p>
            <div className="mt-3 flex gap-2">
              {iosHelp ? <button type="button" className="sf-add !w-auto px-6" onClick={() => { set("luxora_pwa_later", String(Date.now())); setInstallDismissed(true); setIosHelp(false); if (!needCookie) close(); }}>{t.ok}</button>
                : <><button type="button" className="sf-add !w-auto px-6" onClick={install}>{t.install}</button>
                  <button type="button" className="rounded-full px-4 text-base font-bold text-muted hover:bg-white/60" onClick={later}>{t.later}</button></>}
            </div>
          </div>
        </div>
      )}
      {needCookie && (
        <div className="p-4">
          <p className="text-base font-semibold leading-6 text-fg">{c.text} <Link href={`/${locale}/about`} className="font-extrabold text-accent underline">{c.more}</Link></p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => choose("essential")} className="btn-ghost !h-11 flex-1 justify-center !px-4 text-base">{c.decline}</button>
            <button type="button" onClick={() => choose("all")} className="btn-primary !h-11 flex-1 justify-center !px-4 text-base">{c.accept}</button>
          </div>
        </div>
      )}
    </div>
  );
}
