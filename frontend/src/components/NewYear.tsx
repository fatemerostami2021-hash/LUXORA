"use client";
import { useCallback, useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import Snow from "./Snow";
import { GREETING, isFestiveNow } from "./festive";

const KEY = "luxora_ny2027";
const SHOW_MS = 6500;

// First-visit welcome (once per browser session) + light snow over the site during the campaign window.
export default function NewYear({ locale }: { locale: Locale }) {
  const g = GREETING[locale];
  const [festive, setFestive] = useState(false);
  const [splash, setSplash] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!isFestiveNow()) return;
    setFestive(true);
    let seen = false; try { seen = sessionStorage.getItem(KEY) === "1"; } catch { /* storage blocked */ }
    if (!seen) setSplash(true);
  }, []);

  const close = useCallback(() => {
    try { sessionStorage.setItem(KEY, "1"); } catch { /* ignore */ }
    setLeaving(true); window.setTimeout(() => { setSplash(false); setLeaving(false); window.dispatchEvent(new Event("luxora:splash-closed")); }, 600);
  }, []);

  useEffect(() => {
    if (!splash) return;
    document.documentElement.style.overflow = "hidden";
    const t = window.setTimeout(close, SHOW_MS);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape" || e.key === "Enter") close(); };
    window.addEventListener("keydown", key);
    return () => { document.documentElement.style.overflow = ""; window.clearTimeout(t); window.removeEventListener("keydown", key); };
  }, [splash, close]);

  if (!festive) return null;
  return (
    <>
      {/* light snow over the whole site, never blocks clicks */}
      {!splash && <Snow count={32} minR={1.5} maxR={4.5} opacity={0.95} className="fixed inset-0 z-[55] h-full w-full" />}
      {splash && (
        <div role="dialog" aria-modal="true" aria-label={g.top} onClick={close} className={`ny-splash fixed inset-0 z-[120] grid cursor-pointer place-items-center overflow-hidden px-6 text-center ${leaving ? "ny-leave" : ""}`}>
          <Snow count={110} minR={2} maxR={11} opacity={1} className="absolute inset-0 h-full w-full" />
          <div className="relative z-10 flex flex-col items-center">
            <p className="ny-rise text-base font-extrabold uppercase tracking-[.3em] text-white/90 sm:text-xl" style={{ animationDelay: ".1s" }}>LUXORA</p>
            <h2 className="ny-rise mt-4 text-[clamp(2.4rem,9vw,5.5rem)] font-extrabold leading-[1.1] text-white drop-shadow-[0_6px_30px_rgba(120,20,70,.5)]" style={{ animationDelay: ".3s", fontFamily: locale === "en" ? "var(--font-display)" : "var(--font-sans)" }}>{g.title}</h2>
            <p className="ny-year ny-rise -mt-[.12em] text-[clamp(5rem,26vw,15rem)] font-extrabold leading-none" style={{ animationDelay: ".55s" }} dir="ltr">{g.year}</p>
            <p className="ny-rise mt-5 max-w-xl text-lg font-bold text-white/95 sm:text-2xl" style={{ animationDelay: ".85s" }}>{g.sub}</p>
            <button type="button" onClick={(e) => { e.stopPropagation(); close(); }} className="ny-rise mt-8 rounded-full bg-white px-9 py-4 text-lg font-extrabold text-[var(--accent)] shadow-[0_14px_40px_-10px_rgba(0,0,0,.45)] transition-transform hover:scale-105" style={{ animationDelay: "1.1s" }}>{g.enter}</button>
          </div>
          <span className="ny-bar absolute inset-x-0 bottom-0 h-1.5 origin-left bg-white/80" style={{ animationDuration: `${SHOW_MS}ms` }} aria-hidden="true" />
        </div>
      )}
    </>
  );
}
