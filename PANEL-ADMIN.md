# Activación del panel de administración

El panel está disponible en `/admin`. Sin credenciales de Supabase funciona como una demostración local y conserva los cambios únicamente en el navegador actual. Al completar estos pasos, los cambios se guardan en línea y aparecen en el catálogo público.

## 1. Crear el proyecto

1. Crea un proyecto en [Supabase](https://supabase.com/dashboard).
2. Guarda la contraseña de base de datos en un gestor seguro. No se incorpora al repositorio.
3. En **SQL Editor**, ejecuta el contenido de `supabase/migrations/001_catalog.sql`.
4. Ejecuta `supabase/seed.sql` para cargar los seis productos iniciales.

## 2. Crear la administradora

1. En **Authentication → Users**, crea la usuaria con su correo real y una contraseña temporal segura.
2. En **SQL Editor**, ejecuta esta instrucción reemplazando el correo:

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'correo-real@dominio.cl';
```

Solo las cuentas agregadas a `public.admins` pueden modificar productos o fotografías. No se habilitó registro público.

## 3. Conectar el sitio

1. En **Project Settings → API Keys**, copia la URL del proyecto y la clave pública o `publishable key`.
2. Copia `.env.example` como `.env.local`.
3. Completa:

```env
NEXT_PUBLIC_SUPABASE_URL=https://TU-PROYECTO.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_TU_CLAVE
```

Nunca uses ni publiques la `service_role key` en estas variables.

## 4. Configurar Vercel

En **Project Settings → Environment Variables**, agrega las mismas dos variables y vuelve a desplegar el proyecto. La ruta `/admin` mostrará el inicio de sesión real en lugar del modo demostración.

En Supabase, abre **Authentication → URL Configuration** y configura:

```text
Site URL: https://bulbos-c-donaires.vercel.app
Redirect URL: https://bulbos-c-donaires.vercel.app/admin/reset-password
```

Esto permite que la administradora recupere su contraseña mediante el botón disponible en el ingreso.

## Funciones disponibles

- Crear, editar y eliminar productos.
- Cambiar precio, precio anterior y oferta.
- Definir venta por unidad, pack u otra presentación.
- Actualizar cantidad disponible.
- Indicar colores, categoría, plantación y luz.
- Subir fotografías de hasta 5 MB.
- Ocultar productos sin eliminarlos.
- Marcar automáticamente un artículo agotado cuando el stock llega a cero.
- Actualización del catálogo público mediante eventos en tiempo real.

## Seguridad implementada

- Autenticación por correo y contraseña con Supabase Auth.
- Recuperación segura de contraseña mediante enlace enviado por correo.
- Row Level Security en productos, administradores y archivos.
- Lectura pública limitada a productos visibles.
- Escritura limitada a usuarios incluidos en la tabla de administradores.
- Archivos restringidos por tipo y por un máximo de 5 MB.
- La clave administrativa de Supabase no se utiliza en el navegador.
- La página no almacena tarjetas, pagos ni conversaciones de WhatsApp.

## Respaldo

El catálogo inicial permanece en `site.config.ts` como respaldo visual cuando Supabase no está configurado. Los datos en línea se gestionan en la tabla `products` una vez activado el servicio.
