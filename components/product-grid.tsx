"use client";

import Image from "next/image";
import { CalendarDays, Plus, Sun } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/site.config";
import { useCart } from "@/hooks/use-cart";
import { cn, formatPrice } from "@/lib/utils";

export function ProductGrid() {
  const [category, setCategory] = useState("Todos");
  const { add } = useCart();
  const products = category === "Todos" ? siteConfig.products : siteConfig.products.filter((product) => product.category === category);
  return (
    <div>
      <div className="mb-10 flex gap-2 overflow-x-auto pb-2" aria-label="Filtrar productos">
        {siteConfig.categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={cn("shrink-0 rounded-full border px-5 py-3 text-sm font-bold transition", category === item ? "border-olive bg-olive text-white" : "border-ink/20 bg-white hover:border-olive")}>{item}</button>)}
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <article key={product.id} className="group overflow-hidden rounded-leaf border border-ink/10 bg-white shadow-[0_12px_40px_rgba(37,45,28,.06)]">
            <div className="relative aspect-[5/4] overflow-hidden bg-sage/20">
              <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.035]" />
              {product.badge && <span className="absolute left-4 top-4 rounded-full bg-cream px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-olive shadow">{product.badge}</span>}
            </div>
            <div className="p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-wine">{product.category}</p>
              <h3 className="mt-2 font-display text-3xl font-semibold leading-none">{product.name}</h3>
              <p className="mt-4 min-h-[52px] text-sm leading-6 text-ink/65">{product.description}</p>
              <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold text-ink/65"><span className="flex items-center gap-1.5"><CalendarDays size={15} />{product.planting}</span><span className="flex items-center gap-1.5"><Sun size={15} />{product.light}</span></div>
              <div className="mt-6 flex items-end justify-between gap-4 border-t border-ink/10 pt-5">
                <div><span className="block font-display text-3xl font-bold">{formatPrice(product.price)}</span><span className="text-xs text-ink/55">{product.unit}</span></div>
                <button onClick={() => add(product)} className="flex h-12 items-center gap-2 rounded-full bg-wine px-5 text-sm font-bold text-white transition hover:bg-olive focus:outline-none focus:ring-4 focus:ring-wine/20"><Plus size={18} />Agregar</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
