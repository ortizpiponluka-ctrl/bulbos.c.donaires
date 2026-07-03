"use client";

import Image from "next/image";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/site.config";
import { useCart } from "@/hooks/use-cart";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, setIsOpen } = useCart();
  return (
    <>
      <div className="bg-olive px-4 py-2.5 text-center text-[11px] font-bold uppercase tracking-[.16em] text-cream sm:text-xs">{siteConfig.announcement}</div>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/95 backdrop-blur-lg">
        <div className="mx-auto flex h-[78px] max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <a href="#inicio" className="flex items-center gap-3" aria-label="Ir al inicio">
            <Image src={siteConfig.logo} alt={`Logo de ${siteConfig.name}`} width={54} height={54} className="h-12 w-12 rounded-full border border-ink/10 object-cover" priority />
            <div><span className="block font-display text-xl font-bold leading-none sm:text-2xl">Bulbos C. Donaire</span><span className="mt-1 hidden text-[10px] font-bold uppercase tracking-[.18em] text-ink/60 sm:block">Bulbos · plantas · kokedama</span></div>
          </a>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
            {siteConfig.navigation.map((item) => <a key={item.href} href={item.href} className="text-sm font-semibold text-ink/75 transition hover:text-wine">{item.label}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setIsOpen(true)} className="relative flex h-12 items-center gap-2 rounded-full border border-ink/20 px-4 text-sm font-bold transition hover:border-wine hover:text-wine" aria-label={`Abrir pedido, ${count} productos`}>
              <ShoppingBag size={19} /><span className="hidden sm:inline">Mi pedido</span>{count > 0 && <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-wine px-1 text-xs text-white">{count}</span>}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 lg:hidden" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}>{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menuOpen && <nav className="border-t border-ink/10 bg-cream px-5 py-5 lg:hidden">{siteConfig.navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="block border-b border-ink/10 py-4 text-lg font-semibold last:border-0">{item.label}</a>)}</nav>}
      </header>
    </>
  );
}
