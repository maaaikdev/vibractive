"use client";

import { MailIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * Set this to your email provider's form endpoint (Mailchimp, Klaviyo, Brevo…).
 * While it is empty the form validates but does not send anything.
 */
const NEWSLETTER_ACTION = "";

export function Newsletter() {
  return (
    // Upper half white, lower half the footer's colour: the block straddles both (Shop.co pattern).
    <section id="newsletter" aria-labelledby="newsletter-title" className="scroll-mt-24 bg-[linear-gradient(to_bottom,#fff_50%,var(--tile)_50%)] px-5 md:px-8">
      <div className="mx-auto grid max-w-[1240px] gap-8 rounded-[24px] bg-ink px-6 py-10 text-white md:rounded-[28px] md:px-16 md:py-14 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16">
        <div>
          <h2 id="newsletter-title" className="text-[clamp(2rem,4.4vw,3rem)] leading-[1.02] font-bold tracking-[-0.03em]">
            Únete al equipo Vibractive
          </h2>
          <p className="mt-4 max-w-md text-on-dark">Sé el primero en enterarte de lanzamientos y ofertas. [TU OFERTA DE BIENVENIDA]</p>
        </div>
        <form
          action={NEWSLETTER_ACTION || undefined}
          method="post"
          onSubmit={(e) => {
            if (!NEWSLETTER_ACTION) e.preventDefault();
          }}
          className="flex flex-col gap-3"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Correo electrónico
          </label>
          <div className="relative">
            <MailIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-ink-muted" />
            <Input id="newsletter-email" name="email" type="email" required autoComplete="email" placeholder="Tu correo electrónico" className="pl-13" />
          </div>
          <Button type="submit" className="w-full">
            Suscribirme
          </Button>
        </form>
      </div>
    </section>
  );
}
