import { formatPrice, type Product } from "@/lib/catalog";

/**
 * Número de WhatsApp de la tienda, en formato internacional, solo dígitos
 * (código de país + número, sin "+", espacios ni guiones). Ej.: "573001234567".
 * Mientras esté vacío, el enlace abre WhatsApp para elegir el contacto a mano.
 */
export const WHATSAPP_NUMBER = "";

export type OrderLine = { product: Product; size: string; qty: number };

export function buildOrderMessage(lines: OrderLine[]) {
  const items = lines.map(
    (l) => `• ${l.product.name} — Talla ${l.size} — Cantidad ${l.qty} — ${formatPrice(l.product.price)}`,
  );
  const priced = lines.every((l) => l.product.price !== null);
  const total = lines.reduce((sum, l) => sum + (l.product.price ?? 0) * l.qty, 0);

  return [
    "Hola Vibractive, quiero hacer este pedido:",
    "",
    ...items,
    "",
    priced ? `Subtotal: ${formatPrice(total)}` : "Subtotal: por confirmar",
    "",
    "¿Me confirman disponibilidad, envío y forma de pago?",
  ].join("\n");
}

export function whatsappHref(lines: OrderLine[]) {
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");
  const text = encodeURIComponent(buildOrderMessage(lines));
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
}
