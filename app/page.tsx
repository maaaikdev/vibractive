import { CatalogSection } from "@/components/home/catalog-section";
import { DisciplineGrid } from "@/components/home/discipline-grid";
import { Hero } from "@/components/home/hero";
import { WhySection } from "@/components/home/why-section";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Newsletter } from "@/components/layout/newsletter";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProductSection } from "@/components/product/product-section";
import { bestSellers, newArrivals } from "@/lib/catalog";

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Hero />
        <ProductSection id="novedades" title="Nuevos lanzamientos" intro="Lo último para entrenar, correr y moverte todo el día." products={newArrivals} />
        <hr className="mx-auto max-w-[1176px] border-line" />
        <ProductSection id="mas-vendidos" title="Más vendidos" products={bestSellers} />
        <DisciplineGrid />
        <CatalogSection />
        <WhySection />
        <div className="h-16 md:h-24" />
        <Newsletter />
      </main>
      <SiteFooter />
    </>
  );
}
