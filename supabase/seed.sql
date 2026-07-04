-- Ejecutar después de 001_catalog.sql para cargar el catálogo inicial de la demo.
insert into public.products (id, name, category, price, compare_at_price, unit, stock, colors, image_url, badge, description, planting, light, is_active, sort_order)
values
('tulipan-saigon', 'Tulipán Saigón Doble', 'Tulipanes', 6990, null, 'pack de bulbos', 12, array['Púrpura'], '/instagram/saigon-doble.webp', 'Favorito', 'Flor doble de tono púrpura intenso, ideal para macetas y bordes protagonistas.', 'Otoño–invierno', 'Sol suave', true, 1),
('mix-tulipanes', 'Mix de tulipanes', 'Tulipanes', 7990, null, 'pack surtido', 10, array['Vino','Rosa','Crema'], '/images/hero-tulipanes.png', 'De temporada', 'Una combinación armónica de colores para una floración abundante y variada.', 'Otoño–invierno', 'Sol a semisombra', true, 2),
('amarilis-bicolor', 'Amarilis bicolor', 'Amarilis', 10990, null, 'bulbo seleccionado', 8, array['Rojo','Rosado'], '/images/amarillis.png', 'Gran floración', 'Bulbo de gran calibre, apreciado por sus tallos altos y flores espectaculares.', 'Primavera', 'Luz abundante', true, 3),
('lirio-blanco', 'Lirio blanco doble', 'Lirios', 7490, null, 'pack de bulbos', 7, array['Blanco'], '/instagram/lirio-blanco.webp', null, 'Flores blancas de gran presencia y perfume delicado para espacios luminosos.', 'Otoño–primavera', 'Sol a semisombra', true, 4),
('ixias', 'Ixias surtidas', 'Otros bulbos', 5490, null, 'pack de bulbos', 15, array['Rosado','Amarillo','Naranjo'], '/instagram/ixias.webp', null, 'Espigas alegres y coloridas, fáciles de combinar en jardineras y macizos.', 'Otoño', 'Pleno sol', true, 5),
('kit-inicio', 'Kit primera floración', 'Otros bulbos', 14990, 17990, 'kit completo', 5, array[]::text[], '/images/bulbos-mesa.png', 'Oferta', 'Selección de bulbos, guía básica y recomendación de cultivo para partir sin dudas.', 'Según variedad', 'Incluye orientación', true, 6)
on conflict (id) do update set
name = excluded.name, category = excluded.category, price = excluded.price,
compare_at_price = excluded.compare_at_price, unit = excluded.unit, stock = excluded.stock,
colors = excluded.colors, image_url = excluded.image_url, badge = excluded.badge,
description = excluded.description, planting = excluded.planting, light = excluded.light,
is_active = excluded.is_active, sort_order = excluded.sort_order;
