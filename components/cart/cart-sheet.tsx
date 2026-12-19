"use client";

import Image from "next/image";
import { MessageCircleIcon, ShoppingBagIcon } from "lucide-react";

import { useCart } from "@/components/cart/cart-context";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { formatPrice, products } from "@/lib/catalog";
import { whatsappHref } from "@/lib/whatsapp";

export function CartSheet() {
  const { lines, count } = useCart();
  const items = lines.map((l) => ({ ...l, product: products.find((p) => p.id === l.productId)! }));
  const allPriced = items.every((i) => i.product.price !== null);
  const total = items.reduce((sum, i) => sum + (i.product.price ?? 0) * i.qty, 0);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <ShoppingBagIcon className="size-[22px]" />
          <span className="sr-only">
            Carrito, {count} {count === 1 ? "producto" : "productos"}
          </span>
          {count > 0 && (
            <span
              aria-hidden="true"
              className="absolute top-1 right-0.5 grid min-w-5 place-items-center rounded-full bg-pink px-1 text-[11px] leading-5 font-bold text-white animate-in zoom-in-50 duration-150"
            >
              {count}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="gap-0 p-0">
        <div className="border-b border-line px-6 py-6">
          <SheetTitle className="text-2xl">Tu carrito</SheetTitle>
          <SheetDescription>
            {count === 0 ? "Todavía no has añadido nada." : `${count} ${count === 1 ? "producto" : "productos"}`}
          </SheetDescription>
        </div>

        {count === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-5 px-6">
            <p className="text-ink-soft">Elige una talla en cualquier producto y añádelo aquí.</p>
            <SheetClose asChild>
              <Button asChild>
                <a href="#novedades">Ver novedades</a>
              </Button>
            </SheetClose>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {items.map((i) => (
                <li key={`${i.productId}-${i.size}`} className="flex gap-4 py-5">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-tile">
                    <Image src={i.product.images[0].src} alt="" fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="leading-snug font-semibold">{i.product.name}</p>
                    <p className="mt-1 text-sm text-ink-muted">
                      Talla {i.size} · Cantidad {i.qty}
                    </p>
                    <p className="mt-1 font-display font-bold">{formatPrice(i.product.price)}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line px-6 py-6">
              <div className="flex items-baseline justify-between">
                <span className="text-ink-soft">Subtotal</span>
                <span className="font-display text-2xl font-bold">{allPriced ? formatPrice(total) : "[PRECIO]"}</span>
              </div>
              <Button asChild className="mt-5 w-full">
                <a href={whatsappHref(items)} target="_blank" rel="noopener noreferrer">
                  <MessageCircleIcon className="size-5" />
                  Finalizar compra por WhatsApp
                  <span className="sr-only">(se abre en otra pestaña)</span>
                </a>
              </Button>
              <p className="mt-3 text-center text-[13px] text-ink-muted">
                Te enviamos tu pedido por WhatsApp para confirmar disponibilidad, envío y pago.
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
