"use client";
import { useEffect, useRef } from "react";

type Flake = { x: number; y: number; r: number; vy: number; vx: number; ph: number; a: number };

// Soft round "snowballs" with a radial glow. Pauses when the tab is hidden and never runs for reduced-motion users.
export default function Snow({ count = 60, minR = 1.5, maxR = 6, opacity = 0.9, className = "" }: { count?: number; minR?: number; maxR?: number; opacity?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    let w = 0, h = 0, raf = 0, t = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const flakes: Flake[] = [];
    const resize = () => { w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const make = (initial: boolean): Flake => { const r = minR + Math.random() ** 2 * (maxR - minR); return { x: Math.random() * w, y: initial ? Math.random() * h : -r * 2, r, vy: 0.35 + r * 0.16 + Math.random() * 0.4, vx: (Math.random() - 0.5) * 0.3, ph: Math.random() * 6.28, a: 0.45 + Math.random() * 0.55 }; };
    resize(); for (let i = 0; i < count; i++) flakes.push(make(true));
    const tick = () => {
      t += 0.012; ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy; f.x += f.vx + Math.sin(t + f.ph) * 0.35;
        if (f.y > h + f.r * 2) Object.assign(f, make(false)); if (f.x < -10) f.x = w + 10; if (f.x > w + 10) f.x = -10;
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        g.addColorStop(0, `rgba(255,255,255,${f.a * opacity})`); g.addColorStop(0.55, `rgba(255,255,255,${f.a * opacity * 0.75})`); g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(tick); };
    document.addEventListener("visibilitychange", vis); window.addEventListener("resize", resize); raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("visibilitychange", vis); window.removeEventListener("resize", resize); };
  }, [count, minR, maxR, opacity]);
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
