"use client";

import { useEffect, useState } from "react";

import { ProductCard } from "@/components/product/product-card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { products } from "@/lib/catalog";

type Filter = "todo" | "mujer" | "hombre";

const filters: { value: Filter; label: string }[] = [
  { value: "todo", label: "Todo" },
  { value: "mujer", label: "Mujer" },
  { value: "hombre", label: "Hombre" },
];

/** Full catalog. The nav's #mujer / #hombre links land here and set the filter. */
export function CatalogSection() {
  const [filter, setFilter] = useState<Filter>("todo");

  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.slice(1);
      if (h === "mujer" || h === "hombre") setFilter(h);
      if (h === "catalogo") setFilter("todo");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const shown = filter === "todo" ? products : products.filter((p) => p.collection === filter);

  return (
    <section id="catalogo" aria-labelledby="catalogo-title" className="relative scroll-mt-24 py-16 md:py-24">
      {/* Anchors for the nav links */}
      <span id="mujer" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
      <span id="hombre" className="absolute top-0 scroll-mt-24" aria-hidden="true" />

      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="catalogo-title" className="text-[clamp(2.25rem,5vw,3.5rem)] leading-none font-bold tracking-[-0.03em]">
            Catálogo
          </h2>
          <ToggleGroup
            type="single"
            value={filter}
            onValueChange={(v) => v && setFilter(v as Filter)}
            aria-label="Filtrar por colección"
            className="rounded-full bg-tile p-1"
          >
            {filters.map((f) => (
              <ToggleGroupItem key={f.value} value={f.value} className="h-10 border-0 bg-transparent px-5 text-sm data-[state=on]:bg-white data-[state=on]:text-ink data-[state=on]:shadow-card">
                {f.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <p className="mt-4 text-sm text-ink-muted" aria-live="polite">
          {shown.length} {shown.length === 1 ? "producto" : "productos"}
        </p>

        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-4">
          {shown.map((p) => (
            <li key={p.id} className="flex min-w-0">
              <ProductCard product={p} className="w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
