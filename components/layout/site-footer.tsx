import { Logo } from "@/components/brand/logo";
import { footerColumns, paymentMethods } from "@/lib/catalog";

export function SiteFooter() {
  return (
    <footer className="bg-tile">
      <div className="mx-auto max-w-[1240px] px-5 pt-14 pb-10 md:px-8 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ink-muted">
              Ropa deportiva para mujer y hombre, hecha para seguirte el ritmo.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {footerColumns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="font-display text-base font-bold">{col.title}</h2>
                <ul className="mt-4 space-y-1">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="inline-block py-1.5 text-[15px] text-ink-muted transition-colors hover:text-pink">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-ink/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-muted">© 2026 Vibractive. Todos los derechos reservados.</p>
          <div className="flex items-center gap-3">
            <span className="text-sm text-ink-muted">Pagos</span>
            <ul className="flex flex-wrap gap-2" aria-label="Métodos de pago">
              {paymentMethods.map((m) => (
                <li key={m} className="rounded-md border border-line bg-white px-2.5 py-1 text-xs font-semibold text-ink">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
