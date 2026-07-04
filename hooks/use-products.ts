"use client";

import { useCallback, useEffect, useState } from "react";
import { rowToProduct, type ProductRow } from "@/lib/catalog";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase";
import { siteConfig, type Product } from "@/site.config";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([...siteConfig.products]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [usingLiveCatalog, setUsingLiveCatalog] = useState(false);

  const load = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true });
    if (!error && data) {
      setProducts((data as ProductRow[]).map(rowToProduct));
      setUsingLiveCatalog(true);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const timer = window.setTimeout(() => void load(), 0);
    const supabase = getSupabaseBrowserClient();
    const channel = supabase
      ?.channel("public-products")
      .on("postgres_changes", { event: "*", schema: "public", table: "products" }, () => void load())
      .subscribe();
    return () => { window.clearTimeout(timer); if (channel && supabase) void supabase.removeChannel(channel); };
  }, [load]);

  return { products, loading, usingLiveCatalog, refresh: load };
}
