-- Ejecutar en Supabase > SQL Editor una sola vez.
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id text primary key,
  name text not null check (char_length(name) between 2 and 120),
  category text not null,
  price integer not null check (price >= 0),
  compare_at_price integer check (compare_at_price is null or compare_at_price >= price),
  unit text not null default 'unidad',
  stock integer not null default 0 check (stock >= 0),
  colors text[] not null default '{}',
  image_url text not null,
  badge text,
  description text not null default '',
  planting text not null default 'Consultar',
  light text not null default 'Consultar',
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.admins enable row level security;
alter table public.products enable row level security;

create or replace function public.is_catalog_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.admins where user_id = (select auth.uid())); $$;

revoke all on function public.is_catalog_admin() from public;
grant execute on function public.is_catalog_admin() to authenticated;

create policy "Admins can read own access" on public.admins
for select to authenticated using (user_id = (select auth.uid()));

create policy "Anyone can read active products" on public.products
for select to anon, authenticated using (is_active = true or public.is_catalog_admin());

create policy "Catalog admins can insert products" on public.products
for insert to authenticated with check (public.is_catalog_admin());
create policy "Catalog admins can update products" on public.products
for update to authenticated using (public.is_catalog_admin()) with check (public.is_catalog_admin());
create policy "Catalog admins can delete products" on public.products
for delete to authenticated using (public.is_catalog_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy "Public can view product images" on storage.objects
for select to public using (bucket_id = 'product-images');
create policy "Catalog admins can upload product images" on storage.objects
for insert to authenticated with check (bucket_id = 'product-images' and public.is_catalog_admin());
create policy "Catalog admins can update product images" on storage.objects
for update to authenticated using (bucket_id = 'product-images' and public.is_catalog_admin());
create policy "Catalog admins can delete product images" on storage.objects
for delete to authenticated using (bucket_id = 'product-images' and public.is_catalog_admin());

alter publication supabase_realtime add table public.products;

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end; $$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at before update on public.products
for each row execute function public.set_updated_at();

-- Después de crear la usuaria en Authentication > Users, reemplaza el correo y ejecuta:
-- insert into public.admins (user_id) select id from auth.users where email = 'correo@ejemplo.cl';
