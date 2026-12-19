"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { CheckIcon, MessageCircleIcon } from "lucide-react";

import { useCart } from "@/components/cart/cart-context";
import { RatingStars } from "@/components/product/rating-stars";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { formatPrice, type Product } from "@/lib/catalog";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const { add } = useCart();
  const oneSize = product.sizes.length === 1;
  const [size, setSize] = useState<string>(oneSize ? product.sizes[0] : "");
  const [added, setAdded] = useState(false);
  const sizeLabelId = useId();
  const [main, alt] = product.images;

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <article className={cn("group/card flex flex-col", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-tile sm:rounded-[20px]">
        <Image
          src={main.src}
          alt={main.alt}
          fill
          sizes="(min-width: 1024px) 280px, 50vw"
          className={cn(
            "object-cover transition-[transform,opacity] duration-500 ease-out group-hover/card:scale-[1.03]",
            alt && "group-hover/card:opacity-0",
          )}
          style={{ objectPosition: main.position ?? "center" }}
        />
        {alt && (
          <Image
            src={alt.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 280px, 50vw"
            className="object-cover opacity-0 transition-opacity duration-500 ease-out group-hover/card:opacity-100"
            style={{ objectPosition: alt.position ?? "center" }}
          />
        )}
      </div>

      <div className="flex flex-1 flex-col px-0.5 pt-3 sm:px-1 sm:pt-4">
        <p className="text-xs font-medium text-pink-deep sm:text-[13px]">{product.tech}</p>
        <h3 className="mt-1 text-[15px] leading-snug font-bold text-ink sm:text-lg">{product.name}</h3>
        <p className="mt-0.5 text-[13px] text-ink-muted sm:text-sm">{product.detail}</p>
        <RatingStars rating={product.rating} className="mt-2" />
        <p className="mt-2.5 font-display text-lg sm:mt-3 sm:text-[22px] font-bold tracking-tight text-ink">{formatPrice(product.price)}</p>

        <div className="mt-3 flex flex-1 flex-col justify-end gap-2.5 sm:mt-4 sm:gap-3">
          <div>
            <p id={sizeLabelId} className="sr-only">
              Talla
            </p>
            <ToggleGroup
              type="single"
              value={size}
              onValueChange={(v) => v && setSize(v)}
              aria-labelledby={sizeLabelId}
              className="gap-1 sm:gap-1.5"
            >
              {product.sizes.map((s) => (
                <ToggleGroupItem
                  key={s}
                  value={s}
                  aria-label={`Talla ${s}`}
                  className="h-8 min-w-7 px-1 text-xs sm:h-9 sm:min-w-10 sm:px-3 sm:text-[13px]"
                >
                  {s}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          <div className="flex gap-1.5 sm:gap-2">
            <Button
              variant={added ? "secondary" : "ink"}
              size="sm"
              className="h-11 min-w-0 flex-1 px-3 text-[13px] sm:px-5 sm:text-sm"
              disabled={!size}
              onClick={() => {
                add(product.id, size);
                setAdded(true);
              }}
            >
              {added ? (
                <>
                  <CheckIcon /> Añadido<span className="hidden sm:inline"> · {size}</span>
                </>
              ) : size ? (
                <>
                  Añadir<span className="hidden sm:inline"> · talla {size}</span>
                  <span className="sr-only sm:hidden"> talla {size}</span>
                </>
              ) : (
                <>
                  Elige<span className="hidden sm:inline"> tu</span> talla
                </>
              )}
            </Button>
            {size ? (
              <Button asChild variant="outline" size="icon" className="border-2">
                <a
                  href={whatsappHref([{ product, size, qty: 1 }])}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Pedir por WhatsApp"
                >
                  <MessageCircleIcon className="size-5" />
                  <span className="sr-only">
                    Pedir {product.name}, talla {size}, por WhatsApp (se abre en otra pestaña)
                  </span>
                </a>
              </Button>
            ) : (
              <Button variant="outline" size="icon" className="border-2" disabled title="Elige una talla para pedir por WhatsApp">
                <MessageCircleIcon className="size-5" />
                <span className="sr-only">Pedir por WhatsApp: primero elige una talla</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
