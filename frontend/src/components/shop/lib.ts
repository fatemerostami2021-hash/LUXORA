import { shopCategories, shopProducts, type ShopProduct } from "@/data/shop";
import type { Locale } from "@/lib/i18n";

export type Sort = "relevant" | "popular" | "new" | "cheap" | "expensive" | "rating" | "discount";
export type Filters = { q: string; cat: string; brands: string[]; min: number | null; max: number | null; rating: number; deal: boolean; stock: boolean; isNew: boolean; colors: string[]; sort: Sort };
export const EMPTY: Filters = { q: "", cat: "", brands: [], min: null, max: null, rating: 0, deal: false, stock: false, isNew: false, colors: [], sort: "relevant" };

export const nameOf = (p: ShopProduct, l: Locale) => (l === "fa" ? p.name.fa : p.name.en);
export const descOf = (p: ShopProduct, l: Locale) => (l === "fa" ? p.description.fa : p.description.en);
export const catLabel = (id: string, l: Locale) => { const c = shopCategories.find((x) => x.id === id); return c ? c[l] : id; };
export const imgOf = (p: ShopProduct, n: 1 | 2 = 1) => `/images/shop/products/${p.id}${n === 2 ? "-2" : ""}.webp`;
export const discountOf = (p: ShopProduct) => (p.oldPrice && p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);
export const priceBounds = { min: Math.floor(Math.min(...shopProducts.map((p) => p.price))), max: Math.ceil(Math.max(...shopProducts.map((p) => p.price))) };

const DIG: Record<string, string> = { "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4", "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9", "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9" };
export const norm = (s: string) => s.toLowerCase().replace(/[۰-۹٠-٩]/g, (d) => DIG[d]).replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\u200c\u064b-\u065f]/g, "").replace(/\s+/g, " ").trim();
export const toNum = (s: string) => { const n = parseFloat(norm(s)); return Number.isFinite(n) ? n : null; };

const haystack = new Map<string, string>();
for (const p of shopProducts) {
  const cat = shopCategories.find((c) => c.id === p.category);
  haystack.set(p.id, norm([p.name.fa, p.name.en, p.brand, p.description.fa, p.description.en, cat?.fa, cat?.en, cat?.ar, ...p.colors.flatMap((c) => [c.fa, c.en]), ...p.tags].join(" ")));
}
export const matchesQuery = (p: ShopProduct, q: string) => { const h = haystack.get(p.id) ?? ""; return norm(q).split(" ").filter(Boolean).every((t) => h.includes(t)); };

export function applyFilters(f: Filters, skip?: keyof Filters): ShopProduct[] {
  let list = shopProducts.filter((p) => {
    if (skip !== "q" && f.q && !matchesQuery(p, f.q)) return false;
    if (skip !== "cat" && f.cat && p.category !== f.cat) return false;
    if (skip !== "brands" && f.brands.length && !f.brands.includes(p.brand)) return false;
    if (skip !== "min" && f.min !== null && p.price < f.min) return false;
    if (skip !== "max" && f.max !== null && p.price > f.max) return false;
    if (skip !== "rating" && f.rating && p.rating < f.rating) return false;
    if (skip !== "deal" && f.deal && !discountOf(p)) return false;
    if (skip !== "stock" && f.stock && p.stock <= 0) return false;
    if (skip !== "isNew" && f.isNew && !p.isNew) return false;
    if (skip !== "colors" && f.colors.length && !p.colors.some((c) => f.colors.includes(c.en))) return false;
    return true;
  });
  const s = f.sort;
  list = [...list];
  if (s === "popular") list.sort((a, b) => b.sold - a.sold);
  else if (s === "new") list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.sold - a.sold);
  else if (s === "cheap") list.sort((a, b) => a.price - b.price);
  else if (s === "expensive") list.sort((a, b) => b.price - a.price);
  else if (s === "rating") list.sort((a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount);
  else if (s === "discount") list.sort((a, b) => discountOf(b) - discountOf(a));
  else if (f.q) list.sort((a, b) => Number(norm(nameOf(b, "en") + nameOf(b, "fa")).includes(norm(f.q))) - Number(norm(nameOf(a, "en") + nameOf(a, "fa")).includes(norm(f.q))) || b.sold - a.sold);
  else list.sort((a, b) => b.sold * (b.stock > 0 ? 1 : 0.2) - a.sold * (a.stock > 0 ? 1 : 0.2));
  return list;
}

export function parseFilters(sp: { get(k: string): string | null }): Filters {
  const sort = (sp.get("sort") as Sort) || "relevant";
  const list = (k: string) => (sp.get(k) ? sp.get(k)!.split("|").filter(Boolean) : []);
  return {
    q: sp.get("q") ?? "", cat: sp.get("cat") ?? "", brands: list("brand"), min: sp.get("min") ? toNum(sp.get("min")!) : null, max: sp.get("max") ? toNum(sp.get("max")!) : null,
    rating: sp.get("rating") ? toNum(sp.get("rating")!) ?? 0 : 0, deal: sp.get("deal") === "1", stock: sp.get("stock") === "1", isNew: sp.get("new") === "1", colors: list("color"),
    sort: ["relevant", "popular", "new", "cheap", "expensive", "rating", "discount"].includes(sort) ? sort : "relevant",
  };
}
export function filtersToQuery(f: Filters): string {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q); if (f.cat) p.set("cat", f.cat); if (f.brands.length) p.set("brand", f.brands.join("|"));
  if (f.min !== null) p.set("min", String(f.min)); if (f.max !== null) p.set("max", String(f.max)); if (f.rating) p.set("rating", String(f.rating));
  if (f.deal) p.set("deal", "1"); if (f.stock) p.set("stock", "1"); if (f.isNew) p.set("new", "1"); if (f.colors.length) p.set("color", f.colors.join("|"));
  if (f.sort !== "relevant") p.set("sort", f.sort);
  return p.toString();
}
export const hasAny = (f: Filters) => filtersToQuery(f) !== "";

export const allBrands = Array.from(new Set(shopProducts.map((p) => p.brand))).sort();
export const colorFacets = (() => {
  const m = new Map<string, { en: string; fa: string; hex: string; n: number }>();
  for (const p of shopProducts) for (const c of p.colors) { const e = m.get(c.en); if (e) e.n++; else m.set(c.en, { ...c, n: 1 }); }
  return Array.from(m.values()).sort((a, b) => b.n - a.n).slice(0, 14);
})();

export const fmtNum = (n: number, l: Locale, d = 0) => n.toLocaleString(l === "fa" ? "fa-IR" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
export const fmtPrice = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
