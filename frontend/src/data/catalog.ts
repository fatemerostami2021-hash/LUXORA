import { shopCategories, shopProducts } from "./shop";

// The cart / admin / account pages still use this shape; it is now built from the cosmetics catalog in shop.ts.
export type Product = {
  id: string;
  image: string;
  category: number;
  price: number;
  stock: number;
  name: { en: string; fa: string; ar: string };
  description: { en: string; fa: string; ar: string };
};

export const catalog: Product[] = shopProducts.map((p) => ({
  id: p.id,
  image: `/images/shop/products/${p.id}.webp`,
  category: Math.max(0, shopCategories.findIndex((c) => c.id === p.category)),
  price: p.price,
  stock: p.stock,
  name: { en: p.name.en, fa: p.name.fa, ar: p.name.ar },
  description: { en: p.description.en, fa: p.description.fa, ar: p.description.ar },
}));
