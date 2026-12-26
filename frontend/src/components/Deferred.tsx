"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

const ChatWidget = dynamic(() => import("./ChatWidget"), { ssr: false });
const FirstVisitSheet = dynamic(() => import("./FirstVisitSheet"), { ssr: false });
const NewYear = dynamic(() => import("./NewYear"), { ssr: false });
const PwaRegister = dynamic(() => import("./PwaRegister"), { ssr: false });

// Loads after the page is interactive (browser idle), so these never compete with the first paint.
export default function Deferred({ locale }: { locale: Locale }) {
  const [go, setGo] = useState(false);
  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(() => setGo(true), { timeout: 2500 }); else window.setTimeout(() => setGo(true), 1200);
  }, []);
  if (!go) return null;
  return (<><ChatWidget locale={locale} /><NewYear locale={locale} /><FirstVisitSheet locale={locale} /><PwaRegister /></>);
}
