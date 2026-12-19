import Image from "next/image";

import { disciplines } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function DisciplineGrid() {
  return (
    <section id="disciplinas" aria-labelledby="disciplinas-title" className="scroll-mt-24 px-5 md:px-8">
      <div className="mx-auto max-w-[1240px] rounded-[32px] bg-tile px-5 py-12 md:rounded-[40px] md:px-14 md:py-16">
        <h2 id="disciplinas-title" className="text-center text-[clamp(2.25rem,5vw,3.5rem)] leading-none font-bold tracking-[-0.03em]">
          Explora por disciplina
        </h2>
        <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-5">
          {disciplines.map((d) => (
            <li key={d.id} className={cn(d.span === "wide" && "md:col-span-2")}>
              <a
                href={d.href}
                className="group/tile relative block h-[190px] overflow-hidden rounded-[20px] bg-white outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 md:h-[289px]"
              >
                <Image
                  src={d.image.src}
                  alt=""
                  fill
                  sizes={d.span === "wide" ? "(min-width: 768px) 700px, 100vw" : "(min-width: 768px) 350px, 100vw"}
                  className="object-cover transition-transform duration-500 ease-out group-hover/tile:scale-[1.04]"
                  style={{ objectPosition: d.image.position ?? "center" }}
                />
                <span className="absolute top-4 left-4 rounded-full bg-white px-5 py-2.5 font-display text-xl font-bold tracking-tight text-ink shadow-card transition-colors duration-200 group-hover/tile:bg-ink group-hover/tile:text-white md:top-6 md:left-6 md:text-2xl">
                  {d.name}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
