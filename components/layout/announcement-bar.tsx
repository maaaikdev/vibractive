"use client";

import { useState } from "react";
import { XIcon } from "lucide-react";

export function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="relative bg-ink text-white">
      <p className="mx-auto max-w-[1240px] px-12 py-2.5 text-center text-[13px] leading-5 sm:text-sm">
        Suscríbete y recibe [TU OFERTA DE BIENVENIDA] en tu primer pedido.{" "}
        <a href="#newsletter" className="font-semibold text-teal underline-offset-4 hover:underline">
          Suscribirme
        </a>
      </p>
      <button
        type="button"
        onClick={() => setOpen(false)}
        className="absolute top-1/2 right-2 grid size-10 -translate-y-1/2 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-teal outline-none sm:right-4"
      >
        <XIcon className="size-4" />
        <span className="sr-only">Cerrar anuncio</span>
      </button>
    </div>
  );
}
