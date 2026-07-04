"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { AlertCircle, ArrowLeft, Check, Eye, EyeOff, ImagePlus, KeyRound, Leaf, Loader2, LogOut, Package, Pencil, Plus, Save, Search, ShieldCheck, Trash2, X } from "lucide-react";
import type { Session } from "@supabase/supabase-js";
import { makeProductId, productToRow, rowToProduct, type ProductRow } from "@/lib/catalog";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase";
import { formatPrice } from "@/lib/utils";
import { siteConfig, type Product } from "@/site.config";

const DEMO_KEY = "bulbos-donaire-demo-products-v1";

const emptyProduct = (): Product => ({
  id: "",
  name: "",
  category: "Tulipanes",
  price: 0,
  unit: "unidad",
  image: "/images/bulbos-mesa.png",
  description: "",
  planting: "Consultar",
  light: "Consultar",
  stock: 0,
  colors: [],
  isActive: true,
  sortOrder: 0,
});

function demoSeed(): Product[] {
  const initialProducts = siteConfig.products as readonly Product[];
  return initialProducts.map((product, index) => ({ ...product, stock: product.stock ?? 12, isActive: true, sortOrder: index + 1 }));
}

export function AdminDashboard() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);
  const [accessDenied, setAccessDenied] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    if (!isSupabaseConfigured) {
      const stored = window.localStorage.getItem(DEMO_KEY);
      setProducts(stored ? JSON.parse(stored) as Product[] : demoSeed());
      setLoading(false);
      return;
    }
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase!.from("products").select("*").order("sort_order").order("name");
    if (!error && data) setProducts((data as ProductRow[]).map(rowToProduct));
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      const timer = window.setTimeout(() => void loadProducts(), 0);
      return () => window.clearTimeout(timer);
    }
    const supabase = getSupabaseBrowserClient()!;
    void supabase.auth.getSession().then(async ({ data }) => {
      setSession(data.session);
      if (data.session) {
        const { data: admin } = await supabase.from("admins").select("user_id").eq("user_id", data.session.user.id).maybeSingle();
        setAccessDenied(!admin);
        if (admin) await loadProducts();
      }
      setAuthLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthLoading(false);
    });
    return () => listener.subscription.unsubscribe();
  }, [loadProducts]);

  const persistDemo = (next: Product[], message: string) => {
    setProducts(next);
    window.localStorage.setItem(DEMO_KEY, JSON.stringify(next));
    setNotice(message);
    window.setTimeout(() => setNotice(null), 2600);
  };

  const saveProduct = async (product: Product, imageFile: File | null) => {
    let finalProduct = { ...product, id: product.id || makeProductId(product.name) };
    if (!isSupabaseConfigured) {
      const next = products.some((item) => item.id === finalProduct.id)
        ? products.map((item) => item.id === finalProduct.id ? finalProduct : item)
        : [...products, finalProduct];
      persistDemo(next, "Producto guardado en la demostración");
      setEditing(null);
      return;
    }
    const supabase = getSupabaseBrowserClient()!;
    if (imageFile) {
      const extension = imageFile.name.split(".").pop()?.toLowerCase() || "jpg";
      const path = `${finalProduct.id}/${Date.now()}.${extension}`;
      const { error: uploadError } = await supabase.storage.from("product-images").upload(path, imageFile, { upsert: false, contentType: imageFile.type });
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from("product-images").getPublicUrl(path);
      finalProduct = { ...finalProduct, image: data.publicUrl };
    }
    const { error } = await supabase.from("products").upsert(productToRow(finalProduct));
    if (error) throw error;
    await loadProducts();
    setNotice("Cambios publicados correctamente");
    setEditing(null);
    window.setTimeout(() => setNotice(null), 2600);
  };

  const toggleActive = async (product: Product) => {
    const updated = { ...product, isActive: !(product.isActive ?? true) };
    if (!isSupabaseConfigured) {
      persistDemo(products.map((item) => item.id === product.id ? updated : item), updated.isActive ? "Producto visible" : "Producto oculto");
      return;
    }
    const { error } = await getSupabaseBrowserClient()!.from("products").update({ is_active: updated.isActive }).eq("id", product.id);
    if (!error) await loadProducts();
  };

  const removeProduct = async (id: string) => {
    if (!isSupabaseConfigured) {
      persistDemo(products.filter((item) => item.id !== id), "Producto eliminado");
    } else {
      const { error } = await getSupabaseBrowserClient()!.from("products").delete().eq("id", id);
      if (!error) await loadProducts();
    }
    setDeleteId(null);
  };

  const filtered = useMemo(() => products.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase())), [products, search]);
  const activeCount = products.filter((product) => product.isActive ?? true).length;
  const lowStock = products.filter((product) => (product.stock ?? 0) <= 3).length;

  if (authLoading) return <FullPageLoading />;
  if (isSupabaseConfigured && !session) return <LoginPanel onSession={async (next) => { setSession(next); setAuthLoading(true); window.location.reload(); }} />;
  if (accessDenied) return <AccessDenied />;

  return (
    <main className="min-h-screen bg-[#eee9dd] text-ink">
      <header className="border-b border-ink/10 bg-white">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 py-4 sm:px-7">
          <div className="flex items-center gap-3"><Image src={siteConfig.logo} alt="" width={48} height={48} className="rounded-full border border-ink/10" /><div><p className="font-display text-xl font-bold leading-none">Mi catálogo</p><p className="mt-1 text-[10px] font-bold uppercase tracking-[.16em] text-ink/50">Bulbos C. Donaire</p></div></div>
          <div className="flex items-center gap-2"><Link href="/" className="flex h-11 items-center gap-2 rounded-full border border-ink/15 px-4 text-sm font-bold"><ArrowLeft size={17} /><span className="hidden sm:inline">Ver tienda</span></Link>{isSupabaseConfigured && <button onClick={() => void getSupabaseBrowserClient()!.auth.signOut({ scope: "local" }).then(() => window.location.reload())} className="flex h-11 items-center gap-2 rounded-full border border-ink/15 px-4 text-sm font-bold"><LogOut size={17} /><span className="hidden sm:inline">Salir</span></button>}</div>
        </div>
      </header>

      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:py-10">
        {!isSupabaseConfigured && <div className="mb-7 flex gap-3 rounded-2xl border border-[#c89442]/35 bg-[#fff5df] p-4 text-sm leading-6 text-[#6e4b17]"><AlertCircle className="mt-0.5 shrink-0" size={20} /><div><strong className="block">Modo demostración</strong>Los cambios se guardan únicamente en este navegador. Al conectar Supabase, este mismo panel publicará los cambios para todos.</div></div>}
        {notice && <div className="fixed right-5 top-24 z-50 flex items-center gap-2 rounded-full bg-olive px-5 py-3 text-sm font-bold text-white shadow-xl"><Check size={18} />{notice}</div>}

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-wine">Administración sencilla</p><h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Productos y stock</h1><p className="mt-2 text-sm text-ink/60">Agrega variedades, cambia valores y decide qué aparece en la tienda.</p></div><button onClick={() => setEditing(emptyProduct())} className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-wine px-7 text-sm font-bold text-white shadow-lg"><Plus size={20} />Agregar producto</button></div>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <Stat icon={<Package />} value={products.length} label="Productos cargados" />
          <Stat icon={<Eye />} value={activeCount} label="Visibles en la tienda" />
          <Stat icon={<AlertCircle />} value={lowStock} label="Con poco stock" warning={lowStock > 0} />
        </section>

        <section className="mt-8 overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-[0_20px_60px_rgba(37,45,28,.08)]">
          <div className="flex flex-col gap-3 border-b border-ink/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"><div className="relative w-full max-w-md"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" size={19} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar por nombre o categoría" className="h-12 w-full rounded-full border border-ink/15 bg-cream pl-12 pr-4 text-sm outline-none focus:border-wine" /></div><p className="text-xs font-semibold text-ink/50">{filtered.length} resultados</p></div>
          {loading ? <div className="flex min-h-64 items-center justify-center"><Loader2 className="animate-spin text-wine" /></div> : filtered.length === 0 ? <div className="min-h-64 p-12 text-center"><Leaf className="mx-auto text-ink/25" size={42} /><h2 className="mt-4 font-display text-2xl font-bold">No encontramos productos</h2><p className="mt-2 text-sm text-ink/55">Prueba otra búsqueda o agrega una nueva variedad.</p></div> : <div className="divide-y divide-ink/10">{filtered.map((product) => <ProductRowCard key={product.id} product={product} confirmingDelete={deleteId === product.id} onEdit={() => setEditing(product)} onToggle={() => void toggleActive(product)} onDelete={() => deleteId === product.id ? void removeProduct(product.id) : setDeleteId(product.id)} onCancelDelete={() => setDeleteId(null)} />)}</div>}
        </section>
      </div>
      {editing && <ProductEditor product={editing} onClose={() => setEditing(null)} onSave={saveProduct} />}
    </main>
  );
}

function Stat({ icon, value, label, warning = false }: { icon: React.ReactNode; value: number; label: string; warning?: boolean }) {
  return <div className={`flex items-center gap-4 rounded-3xl border p-5 ${warning ? "border-[#c89442]/30 bg-[#fff5df]" : "border-ink/10 bg-white"}`}><span className={warning ? "text-[#a46718]" : "text-wine"}>{icon}</span><div><strong className="font-display text-3xl">{value}</strong><p className="text-xs text-ink/55">{label}</p></div></div>;
}

function ProductRowCard({ product, confirmingDelete, onEdit, onToggle, onDelete, onCancelDelete }: { product: Product; confirmingDelete: boolean; onEdit: () => void; onToggle: () => void; onDelete: () => void; onCancelDelete: () => void }) {
  const visible = product.isActive ?? true;
  return <article className={`grid gap-4 p-4 sm:grid-cols-[80px_1fr_auto] sm:items-center sm:p-5 ${visible ? "" : "bg-ink/[.035] opacity-65"}`}><div className="relative h-20 w-20 overflow-hidden rounded-2xl bg-sage/20"><Image src={product.image} alt="" fill sizes="80px" className="object-cover" /></div><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h2 className="font-display text-xl font-bold sm:text-2xl">{product.name}</h2>{!visible && <span className="rounded-full bg-ink/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">Oculto</span>}{(product.stock ?? 0) === 0 && <span className="rounded-full bg-wine/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-wine">Agotado</span>}</div><div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink/55"><span>{product.category}</span><span>{formatPrice(product.price)} · {product.unit}</span><span className={(product.stock ?? 0) <= 3 ? "font-bold text-[#a46718]" : ""}>{product.stock ?? 0} disponibles</span></div></div><div className="flex flex-wrap items-center gap-2 sm:justify-end">{confirmingDelete ? <><span className="text-xs font-bold text-wine">¿Eliminar?</span><button onClick={onDelete} className="rounded-full bg-wine px-4 py-2.5 text-xs font-bold text-white">Sí, eliminar</button><button onClick={onCancelDelete} className="rounded-full border border-ink/15 px-3 py-2.5 text-xs font-bold">Cancelar</button></> : <><button onClick={onToggle} className="flex h-11 items-center gap-2 rounded-full border border-ink/15 px-4 text-xs font-bold">{visible ? <EyeOff size={16} /> : <Eye size={16} />}{visible ? "Ocultar" : "Mostrar"}</button><button onClick={onEdit} className="flex h-11 items-center gap-2 rounded-full bg-olive px-4 text-xs font-bold text-white"><Pencil size={16} />Editar</button><button onClick={onDelete} className="flex h-11 w-11 items-center justify-center rounded-full border border-wine/20 text-wine" aria-label={`Eliminar ${product.name}`}><Trash2 size={17} /></button></>}</div></article>;
}

function ProductEditor({ product, onClose, onSave }: { product: Product; onClose: () => void; onSave: (product: Product, file: File | null) => Promise<void> }) {
  const [form, setForm] = useState(product);
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const update = <K extends keyof Product>(key: K, value: Product[K]) => setForm((current) => ({ ...current, [key]: value }));
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.category.trim() || !form.unit.trim()) { setError("Completa el nombre, la categoría y el tipo de venta."); return; }
    if (form.price < 0 || (form.stock ?? 0) < 0) { setError("El precio y el stock no pueden ser negativos."); return; }
    if (file && file.size > 5 * 1024 * 1024) { setError("La fotografía debe pesar menos de 5 MB."); return; }
    setSaving(true); setError(null);
    try { await onSave({ ...form, colors: form.colors?.filter(Boolean) }, file); }
    catch (caught) { setError(caught instanceof Error ? caught.message : "No pudimos guardar el producto."); setSaving(false); }
  };
  return <div className="fixed inset-0 z-50 flex justify-end bg-ink/55"><button onClick={onClose} className="absolute inset-0" aria-label="Cerrar editor" /><aside className="relative h-full w-full max-w-2xl overflow-y-auto bg-cream shadow-2xl" role="dialog" aria-modal="true" aria-label="Editor de producto"><div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink/10 bg-cream/95 px-5 py-4 backdrop-blur"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-wine">{product.id ? "Editar producto" : "Nuevo producto"}</p><h2 className="font-display text-3xl font-bold">{form.name || "Nueva variedad"}</h2></div><button onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15" aria-label="Cerrar"><X /></button></div><form onSubmit={submit} className="space-y-7 p-5 pb-32 sm:p-7"><fieldset className="grid gap-5 sm:grid-cols-2"><Field label="Nombre del producto" className="sm:col-span-2"><input required value={form.name} onChange={(e) => update("name", e.target.value)} className="admin-input" placeholder="Ej: Tulipán Saigón Doble" /></Field><Field label="Categoría"><input required value={form.category} onChange={(e) => update("category", e.target.value)} className="admin-input" list="categories" /><datalist id="categories">{siteConfig.categories.filter((item) => item !== "Todos").map((item) => <option key={item} value={item} />)}</datalist></Field><Field label="Tipo de venta"><input required value={form.unit} onChange={(e) => update("unit", e.target.value)} className="admin-input" placeholder="unidad, pack de 5…" /></Field><Field label="Precio actual"><input required min="0" step="1" type="number" value={form.price} onChange={(e) => update("price", Number(e.target.value))} className="admin-input" /></Field><Field label="Precio anterior (oferta)"><input min="0" step="1" type="number" value={form.compareAtPrice ?? ""} onChange={(e) => update("compareAtPrice", e.target.value ? Number(e.target.value) : undefined)} className="admin-input" placeholder="Opcional" /></Field><Field label="Cantidad disponible"><input required min="0" step="1" type="number" value={form.stock ?? 0} onChange={(e) => update("stock", Number(e.target.value))} className="admin-input" /></Field><Field label="Etiqueta"><input value={form.badge ?? ""} onChange={(e) => update("badge", e.target.value || undefined)} className="admin-input" placeholder="Oferta, nuevo, favorito…" /></Field><Field label="Colores" className="sm:col-span-2"><input value={(form.colors ?? []).join(", ")} onChange={(e) => update("colors", e.target.value.split(",").map((item) => item.trim()))} className="admin-input" placeholder="Rojo, blanco, rosado" /><span className="mt-1 block text-[11px] text-ink/45">Separa cada color con una coma.</span></Field><Field label="Descripción" className="sm:col-span-2"><textarea value={form.description} onChange={(e) => update("description", e.target.value)} rows={4} className="admin-input h-auto py-3" /></Field><Field label="Época de plantación"><input value={form.planting} onChange={(e) => update("planting", e.target.value)} className="admin-input" /></Field><Field label="Luz recomendada"><input value={form.light} onChange={(e) => update("light", e.target.value)} className="admin-input" /></Field><Field label="Orden en la tienda"><input type="number" value={form.sortOrder ?? 0} onChange={(e) => update("sortOrder", Number(e.target.value))} className="admin-input" /></Field><label className="flex min-h-14 items-center gap-3 rounded-2xl border border-ink/15 bg-white px-4 text-sm font-bold"><input type="checkbox" checked={form.isActive ?? true} onChange={(e) => update("isActive", e.target.checked)} className="h-5 w-5 accent-wine" />Visible en la tienda</label></fieldset><section><h3 className="flex items-center gap-2 font-display text-2xl font-bold"><ImagePlus size={21} />Fotografía</h3><div className="mt-4 grid gap-4 sm:grid-cols-[140px_1fr] sm:items-center"><div className="relative aspect-square overflow-hidden rounded-2xl bg-sage/20"><Image src={file ? URL.createObjectURL(file) : form.image} alt="Vista previa" fill sizes="140px" className="object-cover" /></div><div><label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink/20 bg-white px-5 py-3 text-sm font-bold"><ImagePlus size={18} />Elegir fotografía<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="sr-only" onChange={(e) => setFile(e.target.files?.[0] ?? null)} /></label><p className="mt-3 text-xs leading-5 text-ink/50">JPG, PNG, WebP o AVIF. Máximo 5 MB. Si no eliges otra, se conserva la fotografía actual.</p></div></div></section>{error && <p className="flex gap-2 rounded-2xl bg-wine/10 p-4 text-sm font-semibold text-wine"><AlertCircle className="shrink-0" size={19} />{error}</p>}<button disabled={saving} type="submit" className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-wine px-7 text-sm font-bold text-white disabled:opacity-50">{saving ? <Loader2 className="animate-spin" /> : <Save size={20} />}{saving ? "Guardando…" : "Guardar y publicar"}</button></form></aside></div>;
}

function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) { return <label className={className}><span className="mb-2 block text-xs font-bold text-ink/65">{label}</span>{children}</label>; }

function LoginPanel({ onSession }: { onSession: (session: Session) => Promise<void> }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setNotice(null);
    const { data, error: authError } = await getSupabaseBrowserClient()!.auth.signInWithPassword({ email: email.trim(), password });
    if (authError || !data.session) {
      const message = authError?.message.toLowerCase() ?? "";
      setError(message.includes("confirm") ? "Debes confirmar el correo antes de ingresar." : message.includes("invalid login") ? "El correo o la contraseña no coinciden. Puedes recuperar tu contraseña abajo." : `No pudimos iniciar sesión: ${authError?.message ?? "respuesta desconocida"}.`);
      setLoading(false);
      return;
    }
    await onSession(data.session);
  };

  const sendRecovery = async () => {
    if (!email.trim()) {
      setError("Escribe primero tu correo electrónico.");
      return;
    }
    setResetLoading(true);
    setError(null);
    setNotice(null);
    const { error: resetError } = await getSupabaseBrowserClient()!.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/admin/reset-password` });
    if (resetError) setError(`No pudimos enviar el correo de recuperación: ${resetError.message}.`);
    else setNotice("Te enviamos un enlace para crear una contraseña nueva. Revisa también Spam.");
    setResetLoading(false);
  };

  return <main className="grid min-h-screen bg-cream lg:grid-cols-2"><div className="relative hidden overflow-hidden bg-ink lg:block"><Image src="/images/hero-tulipanes.png" alt="" fill priority className="object-cover opacity-60" /><div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" /><div className="absolute bottom-14 left-14 max-w-lg text-cream"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#e8cfa6]">Panel privado</p><h1 className="mt-4 font-display text-6xl font-semibold leading-none">Tu catálogo,<br />siempre al día.</h1></div></div><div className="flex items-center justify-center p-6"><form onSubmit={submit} className="w-full max-w-md"><Image src={siteConfig.logo} alt="" width={72} height={72} className="rounded-full border border-ink/10" /><h1 className="mt-7 font-display text-5xl font-semibold">Bienvenida</h1><p className="mt-3 text-sm leading-6 text-ink/60">Ingresa con el correo autorizado para administrar productos y stock.</p><div className="mt-8 space-y-5"><Field label="Correo electrónico"><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="admin-input" autoComplete="email" /></Field><Field label="Contraseña"><div className="relative"><input required type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className="admin-input pr-12" autoComplete="current-password" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-ink/50" aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}>{showPassword ? <EyeOff size={19} /> : <Eye size={19} />}</button></div></Field></div>{error && <p className="mt-4 rounded-2xl bg-wine/10 p-4 text-sm font-semibold text-wine">{error}</p>}{notice && <p className="mt-4 rounded-2xl bg-olive/10 p-4 text-sm font-semibold text-olive">{notice}</p>}<button disabled={loading} className="mt-7 flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-wine text-sm font-bold text-white disabled:opacity-60">{loading ? <Loader2 className="animate-spin" /> : <ShieldCheck size={20} />}Ingresar de forma segura</button><button type="button" onClick={() => void sendRecovery()} disabled={resetLoading} className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-ink/15 bg-white text-sm font-bold text-ink disabled:opacity-60">{resetLoading ? <Loader2 className="animate-spin" size={18} /> : <KeyRound size={18} />}Olvidé mi contraseña</button><Link href="/" className="mt-5 flex items-center justify-center gap-2 text-sm font-bold text-ink/55"><ArrowLeft size={17} />Volver a la tienda</Link></form></div></main>;
}

function FullPageLoading() { return <main className="flex min-h-screen items-center justify-center bg-cream"><div className="text-center"><Loader2 className="mx-auto animate-spin text-wine" size={32} /><p className="mt-4 text-sm font-semibold text-ink/60">Preparando tu catálogo…</p></div></main>; }
function AccessDenied() { return <main className="flex min-h-screen items-center justify-center bg-cream p-6"><div className="max-w-md text-center"><AlertCircle className="mx-auto text-wine" size={46} /><h1 className="mt-5 font-display text-4xl font-bold">Acceso no autorizado</h1><p className="mt-3 text-sm leading-6 text-ink/60">La cuenta existe, pero no está habilitada para administrar este catálogo.</p><button onClick={() => void getSupabaseBrowserClient()!.auth.signOut().then(() => window.location.reload())} className="mt-7 rounded-full bg-wine px-6 py-3 text-sm font-bold text-white">Cerrar sesión</button></div></main>; }
