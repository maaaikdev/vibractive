import Image from "next/image";

import { Button } from "@/components/ui/button";
import { products } from "@/lib/catalog";

const facts = [
  { value: String(products.length), label: "piezas en el catálogo" },
  { value: "XS–XXXL", label: "tallas para mujer y hombre" },
  { value: "[N]+", label: "[TU MÉTRICA: clientes, pedidos…]" },
];

export function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-mint">
      <div className="mx-auto grid max-w-[1240px] items-end gap-10 px-5 pt-12 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pt-20">
        <div className="pb-2 lg:pb-24">
          <h1 className="text-[clamp(3rem,7.4vw,6rem)] leading-[0.95] font-bold tracking-[-0.035em] text-ink">
            Muévete con
            <br />
            tu vibra.
          </h1>
          <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-ink-soft md:text-[19px]">
            Ropa de alto rendimiento que sigue tu ritmo en cada repetición, carrera y movimiento.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href="#novedades">Ver catálogo</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="hidden sm:inline-flex">
              <a href="#disciplinas">Elegir disciplina</a>
            </Button>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-ink/10 pt-7 sm:max-w-xl md:gap-8">
            {facts.map((f) => (
              <div key={f.label} className="flex min-w-0 flex-col-reverse justify-end gap-2">
                <dt className="text-[13px] leading-snug text-ink-muted md:text-sm">{f.label}</dt>
                <dd className="font-display text-[clamp(1.5rem,3.2vw,2.5rem)] leading-none font-bold tracking-tight text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] lg:mr-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[28px] bg-mint-strong lg:rounded-t-[36px]">
            <Image
              src="/images/model.jpeg"
              alt="Deportista con top rosado y shorts negros, con gafas deportivas y medalla de finalista"
              fill
              priority
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover object-[center_30%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
