import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/**
 * Shop.co-style catalog block: big heading, 4-up grid on desktop,
 * a native horizontal snap rail on phones, and one "Ver todo" action.
 */
export function ProductSection({
  id,
  title,
  intro,
  products,
  viewAllHref = "#catalogo",
}: {
  id: string;
  title: string;
  intro?: string;
  products: Product[];
  viewAllHref?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 id={`${id}-title`} className="text-[clamp(2.25rem,5vw,3.5rem)] leading-none font-bold tracking-[-0.03em]">
            {title}
          </h2>
          {intro && <p className="max-w-sm text-base text-ink-muted">{intro}</p>}
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:mt-10 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-4">
          {products.map((p) => (
            <li key={p.id} className="flex min-w-0">
              <ProductCard product={p} className="w-full" />
            </li>
          ))}
          {/* Fill the empty slot of the last row: odd count on 2 columns, non-multiple of 4 on desktop */}
          {(products.length % 2 !== 0 || products.length % 4 !== 0) && (
            <li
              className={cn(
                "flex",
                products.length % 2 === 0 && "hidden lg:flex",
                products.length % 4 === 0 && "lg:hidden",
              )}
            >
              <a
                href={viewAllHref}
                className="flex aspect-[4/5] w-full flex-col justify-end rounded-[14px] bg-mint p-4 transition-colors duration-200 hover:bg-mint-strong sm:rounded-[20px] sm:p-7"
              >
                <span className="font-display text-xl leading-tight font-bold tracking-tight sm:text-3xl">Ver todo el catálogo</span>
                <span className="mt-2 text-[13px] text-ink-soft sm:text-sm">Mujer y hombre, todas las tallas</span>
              </a>
            </li>
          )}
        </ul>

        {/* On 2 columns an odd count already shows the "Ver todo" tile */}
        <div className={cn("mt-10 flex justify-center lg:hidden", products.length % 2 !== 0 && "hidden")}>
          <Button asChild variant="outline" className="w-full sm:w-auto sm:px-14">
            <a href={viewAllHref}>Ver todo</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
