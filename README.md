# Demo Bulbos C. Donaire

Sitio comercial premium para venta asistida de bulbos de flores. Construido con Next.js App Router, React, TypeScript y Tailwind CSS.

## Ejecutar localmente

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Verificación de producción

```bash
npm run lint
npm run build
npm start
```

## Contenido editable

La información del negocio está centralizada en `site.config.ts`: nombre, logo, colores, textos, productos, categorías, datos de contacto, testimonios, preguntas frecuentes e identificadores reservados para futuras integraciones.

## Flujo comercial

- El catálogo permite filtrar y acumular productos.
- El botón de confirmación genera un pedido detallado y abre WhatsApp.
- Los valores y el stock son referenciales y se confirman con el negocio.
- `config/integrations.ts` deja preparada la activación futura de Shopify, Mercado Pago, Meta Pixel y Google Analytics, sin conectarlos en esta demo.

## Despliegue en Vercel

Importa el repositorio en Vercel. El framework se detecta automáticamente; no se requieren variables de entorno para esta versión.

## Antes de publicar

Confirma precios, testimonios, correo, horarios, políticas de despacho y dominio definitivo con el cliente. El WhatsApp y la dirección fueron tomados del perfil público de Instagram indicado para la demo.
