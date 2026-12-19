import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/catalog";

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

        <ul className="rail -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-5 sm:gap-y-12 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {products.map((p) => (
            <li key={p.id} className="flex w-[76%] shrink-0 snap-start sm:w-auto">
              <ProductCard product={p} className="w-full" />
            </li>
          ))}
          {products.length % 4 !== 0 && (
            <li className="hidden lg:flex">
              <a
                href={viewAllHref}
                className="flex aspect-[4/5] w-full flex-col justify-end rounded-[20px] bg-mint p-7 transition-colors duration-200 hover:bg-mint-strong"
              >
                <span className="font-display text-3xl leading-tight font-bold tracking-tight">Ver todo el catálogo</span>
                <span className="mt-2 text-sm text-ink-soft">Mujer y hombre, todas las tallas</span>
              </a>
            </li>
          )}
        </ul>

        <div className="mt-10 flex justify-center lg:hidden">
          <Button asChild variant="outline" className="w-full sm:w-auto sm:px-14">
            <a href={viewAllHref}>Ver todo</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
