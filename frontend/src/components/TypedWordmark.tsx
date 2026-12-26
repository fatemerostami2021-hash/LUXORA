"use client";
import { useEffect, useState } from "react";

// Small italic brand name that types itself, holds, erases and types again. Width is reserved so nothing jumps.
export default function TypedWordmark({ text = "LUXORA" }: { text?: string }) {
  const [n, setN] = useState(text.length);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, dir = 1, timer = 0;
    setN(0);
    const step = () => {
      i += dir; setN(i);
      if (dir === 1 && i >= text.length) { dir = -1; timer = window.setTimeout(step, 3200); return; }
      if (dir === -1 && i <= 0) { dir = 1; timer = window.setTimeout(step, 650); return; }
      timer = window.setTimeout(step, dir === 1 ? 130 : 70);
    };
    timer = window.setTimeout(step, 500);
    return () => window.clearTimeout(timer);
  }, [text]);
  return (
    <span className="tw-word" dir="ltr" aria-hidden="true">
      <span className="tw-ghost">{text}</span>
      <span className="tw-live">{text.slice(0, n)}<i className="tw-caret" /></span>
    </span>
  );
}
