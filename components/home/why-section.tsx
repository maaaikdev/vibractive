const points = [
  {
    title: "Telas transpirables",
    body: "Materiales ligeros que absorben la humedad y te mantienen fresco en cada sesión.",
  },
  {
    title: "Ajuste que favorece",
    body: "Cortes diseñados para mujer y hombre, con elasticidad y soporte donde los necesitas.",
  },
  {
    title: "Envíos y devoluciones fáciles",
    body: "[TU POLÍTICA DE ENVÍOS Y DEVOLUCIONES]",
  },
];

export function WhySection() {
  return (
    <section id="por-que" aria-labelledby="por-que-title" className="scroll-mt-24 bg-ink text-white">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <h2 id="por-que-title" className="text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.02] font-bold tracking-[-0.03em]">
          Hechos para moverse, hechos para durar.
        </h2>
        <dl className="divide-y divide-white/12">
          {points.map((p) => (
            <div key={p.title} className="grid gap-2 py-6 first:pt-0 last:pb-0 sm:grid-cols-[14rem_1fr] sm:gap-8">
              <dt className="font-display text-xl font-bold text-teal">{p.title}</dt>
              <dd className="leading-relaxed text-on-dark">{p.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
