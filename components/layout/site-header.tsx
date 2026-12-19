"use client";

import { useState } from "react";
import { MenuIcon, SearchIcon } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { useCart } from "@/components/cart/cart-context";
import { CartSheet } from "@/components/cart/cart-sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navLinks } from "@/lib/catalog";
import { cn } from "@/lib/utils";

function SearchField({ className, id }: { className?: string; id: string }) {
  return (
    <form role="search" className={cn("relative", className)} onSubmit={(e) => e.preventDefault()}>
      <label htmlFor={id} className="sr-only">
        Buscar productos
      </label>
      <SearchIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-ink-muted" />
      <Input id={id} type="search" placeholder="Buscar leggings, shorts, tops…" className="h-11 border-transparent bg-tile pl-11 text-[15px] hover:border-line" />
    </form>
  );
}

export function SiteHeader() {
  const { count } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center gap-3 px-5 md:h-20 md:gap-8 md:px-8">
        {/* Mobile menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="-ml-2 lg:hidden">
              <MenuIcon className="size-6" />
              <span className="sr-only">Abrir menú</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetTitle>
              <Logo className="text-xl" markClassName="h-7 w-10" />
            </SheetTitle>
            <SheetDescription className="sr-only">Navegación principal</SheetDescription>
            <nav aria-label="Principal" className="mt-6 flex flex-col">
              {navLinks.map((l) => (
                <SheetClose asChild key={l.href}>
                  <a href={l.href} className="border-b border-line py-4 font-display text-2xl font-bold transition-colors hover:text-pink">
                    {l.label}
                  </a>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        <a href="#top" aria-label="Vibractive, inicio" className="shrink-0">
          <Logo className="text-xl md:text-2xl" markClassName="h-7 w-10 md:h-[34px] md:w-[46px]" />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="relative py-3 text-[15px] font-medium text-ink transition-colors hover:text-pink">
              {l.label}
            </a>
          ))}
        </nav>

        <SearchField id="search-desktop" className="ml-auto hidden w-full max-w-[420px] md:block" />

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-expanded={searchOpen}
            aria-controls="search-mobile-row"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <SearchIcon className="size-[22px]" />
            <span className="sr-only">Buscar</span>
          </Button>
          <CartSheet />
        </div>
      </div>

      <div id="search-mobile-row" hidden={!searchOpen} className="border-t border-line px-5 py-3 md:hidden">
        <SearchField id="search-mobile" />
      </div>
      <p className="sr-only" aria-live="polite">
        {count > 0 ? `Carrito: ${count} ${count === 1 ? "producto" : "productos"}` : ""}
      </p>
    </header>
  );
}
