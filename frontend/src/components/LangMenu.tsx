"use client";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { Flag, LANG_NAMES } from "./Flags";
import LangList from "./LangList";

// Header language button: current flag + name, opens a labelled list of all three languages.
export default function LangMenu({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const down = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", down); document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, []);
  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-haspopup="listbox" className="flex h-11 items-center gap-2 rounded-full border border-[var(--hdr-line)] bg-white/60 px-3 text-base font-extrabold text-fg transition-colors hover:bg-[var(--accent-soft)]">
        <Flag locale={locale} size={24} />
        <span>{LANG_NAMES[locale]}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" className={`transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {open && <div className="lx-pop absolute end-0 top-[calc(100%+.6rem)] z-[80] w-72 rounded-3xl border border-line bg-surface p-3 shadow-[var(--shadow)]"><LangList locale={locale} onPick={() => setOpen(false)} /></div>}
    </div>
  );
}
