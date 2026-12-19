# Vibractive

Tienda de ropa deportiva para mujer y hombre. Next.js 15 (App Router), Tailwind CSS v4 y shadcn/ui.

## Desarrollo

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Productos, precios, tallas, disciplinas, enlaces, métodos de pago | `lib/catalog.ts` |
| Número y mensaje de WhatsApp | `lib/whatsapp.ts` (`WHATSAPP_NUMBER`) |
| Colores y tipografía de la marca | `app/globals.css` |
| Fotos | `public/images/` |
| Formulario del newsletter | `components/layout/newsletter.tsx` (`NEWSLETTER_ACTION`) |

Los textos entre corchetes (`[PRECIO]`, `[TU OFERTA DE BIENVENIDA]`…) son marcadores pendientes de completar.

## Despliegue

Conectado a Vercel: cada push a `main` publica una nueva versión.

## Versión anterior

`index.html`, `css/` e `images/` son la landing estática original. No intervienen en la app de Next.js.
