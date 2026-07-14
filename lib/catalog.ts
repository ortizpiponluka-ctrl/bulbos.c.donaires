import type { Product } from "@/site.config";

const catalogImageByName: Record<string, string> = {
  "Tulipanes": "/catalogo/tulipanes.jpg",
  "Dalias": "/catalogo/dalias.jpg",
  "Flor de lis": "/catalogo/flor-de-lis.jpg",
  "Gladiolos": "/catalogo/gladiolos.jpg",
  "Lilium LA dobles fragantes": "/catalogo/lilium-dobles.jpg",
  "Lilium LA sencillos fragantes": "/catalogo/lilium-sencillos.jpg",
  "Polianthes fragantes · Nardos": "/catalogo/nardos.jpg",
  "Peonías": "/catalogo/peonias.jpg",
  "Narcisos": "/catalogo/narcisos.jpg",
};

export type ProductRow = {
  id: string;
  name: string;
  category: string;
  price: number;
  compare_at_price: number | null;
  unit: string;
  stock: number;
  colors: string[];
  image_url: string;
  badge: string | null;
  description: string;
  planting: string;
  light: string;
  is_active: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
};

export const rowToProduct = (row: ProductRow): Product => ({
  id: row.id,
  name: row.name,
  category: row.category,
  price: row.price,
  compareAtPrice: row.compare_at_price ?? undefined,
  unit: row.unit,
  stock: row.stock,
  colors: row.colors ?? [],
  image: row.image_url === "/images/bulbos-mesa.png"
    ? catalogImageByName[row.name] ?? row.image_url
    : row.image_url,
  badge: row.badge ?? undefined,
  description: row.description,
  planting: row.planting,
  light: row.light,
  isActive: row.is_active,
  sortOrder: row.sort_order,
});

export const productToRow = (product: Product): ProductRow => ({
  id: product.id,
  name: product.name,
  category: product.category,
  price: product.price,
  compare_at_price: product.compareAtPrice ?? null,
  unit: product.unit,
  stock: product.stock ?? 0,
  colors: product.colors ?? [],
  image_url: product.image,
  badge: product.badge ?? null,
  description: product.description,
  planting: product.planting,
  light: product.light,
  is_active: product.isActive ?? true,
  sort_order: product.sortOrder ?? 0,
});

export const makeProductId = (name: string) => {
  const base = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return `${base || "producto"}-${Date.now().toString(36)}`;
};
