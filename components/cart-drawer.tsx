"use client";

import Image from "next/image";
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { formatPrice, whatsappUrl } from "@/lib/utils";
import { siteConfig } from "@/site.config";

export function CartDrawer() {
  const { items, total, isOpen, setIsOpen, add, decrease, remove } = useCart();
  const message = items.length
    ? `Hola, quisiera confirmar disponibilidad de este pedido:\n\n${items.map((item) => `• ${item.quantity} × ${item.name}`).join("\n")}\n\nTotal referencial: ${formatPrice(total)}\n\n¿Me ayudan a coordinar?`
    : "Hola, quisiera orientación para elegir bulbos de flores.";
  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!isOpen}>
      <button onClick={() => setIsOpen(false)} className={`absolute inset-0 bg-ink/55 transition ${isOpen ? "opacity-100" : "opacity-0"}`} aria-label="Cerrar pedido" />
      <aside className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl transition duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`} role="dialog" aria-modal="true" aria-label="Mi pedido">
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5"><div className="flex items-center gap-3"><ShoppingBag size={21} /><h2 className="font-display text-3xl font-semibold">Mi pedido</h2></div><button onClick={() => setIsOpen(false)} className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20" aria-label="Cerrar"><X /></button></div>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {!items.length ? <div className="flex h-full flex-col items-center justify-center text-center"><ShoppingBag size={42} className="text-ink/25" /><h3 className="mt-5 font-display text-3xl font-semibold">Tu selección está vacía</h3><p className="mt-3 max-w-xs text-sm leading-6 text-ink/60">Agrega tus variedades favoritas o escríbenos para recibir una recomendación.</p></div> : items.map((item) => (
            <div key={item.id} className="flex gap-4 border-b border-ink/10 py-5">
              <Image src={item.image} alt="" width={84} height={84} className="h-[84px] w-[84px] rounded-2xl object-cover" />
              <div className="min-w-0 flex-1"><h3 className="font-display text-xl font-bold leading-tight">{item.name}</h3><p className="mt-1 text-sm font-bold text-wine">{formatPrice(item.price)}</p><div className="mt-3 flex items-center justify-between"><div className="flex items-center rounded-full border border-ink/20"><button onClick={() => decrease(item.id)} className="p-2" aria-label={`Disminuir ${item.name}`}><Minus size={15} /></button><span className="w-7 text-center text-sm font-bold">{item.quantity}</span><button onClick={() => add(item)} className="p-2" aria-label={`Aumentar ${item.name}`}><Plus size={15} /></button></div><button onClick={() => remove(item.id)} className="p-2 text-ink/45 hover:text-wine" aria-label={`Eliminar ${item.name}`}><Trash2 size={17} /></button></div></div>
            </div>
          ))}
        </div>
        <div className="border-t border-ink/10 bg-white p-6"><div className="mb-4 flex justify-between"><span className="font-semibold">Total referencial</span><strong className="font-display text-2xl">{formatPrice(total)}</strong></div><a href={whatsappUrl(siteConfig.contact.whatsapp, message)} target="_blank" rel="noreferrer" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1f7a45] px-6 py-4 text-sm font-bold text-white transition hover:bg-olive"><MessageCircle size={20} />Confirmar por WhatsApp</a><p className="mt-3 text-center text-[11px] leading-5 text-ink/50">Stock, despacho y forma de pago se confirman al conversar.</p></div>
      </aside>
    </div>
  );
}
