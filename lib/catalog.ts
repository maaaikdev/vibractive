/**
 * Vibractive catalog — single source of truth for products, disciplines and site copy.
 *
 * Rules for this file:
 * - Photos are the brand's own, served from /public/images.
 * - Values in [BRACKETS] are placeholders the store owner must fill in.
 * - `price: null` renders "[PRECIO]"; no `rating` renders "Sin reseñas aún".
 *   Never put made-up ratings or prices here.
 */

export type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL" | "XXXL" | "Única";

export type Product = {
  id: string;
  name: string;
  collection: "mujer" | "hombre";
  /** First image is the main one; a second image is shown on hover. */
  images: { src: string; alt: string; position?: string }[];
  /** Price in Colombian pesos. `null` until the owner sets it. */
  price: number | null;
  /** Short fit / technical-fabric note, from the product's own description. */
  tech: string;
  /** Colour or variant line shown under the name. */
  detail: string;
  sizes: Size[];
  /** Average 0–5 and number of reviews, only when real reviews exist. */
  rating?: { value: number; count: number };
};

const DEFAULT_SIZES: Size[] = ["XS", "S", "M", "L", "XL"];

export const products: Product[] = [
  {
    id: "shorts-sin-costuras",
    name: "Shorts sin costuras de tiro alto",
    collection: "mujer",
    images: [{ src: "/images/women-1.jpeg", alt: "Shorts sin costuras de tiro alto en verde azulado" }],
    price: null,
    tech: "Sin costuras · tiro alto",
    detail: "Verde azulado profundo",
    sizes: DEFAULT_SIZES,
  },
  {
    id: "conjunto-short-plisado",
    name: "Conjunto short 2 en 1 plisado",
    collection: "mujer",
    images: [{ src: "/images/women-2.jpeg", alt: "Conjunto de short 2 en 1 plisado en verde neón" }],
    price: null,
    tech: "Ligero y transpirable",
    detail: "Verde neón",
    sizes: DEFAULT_SIZES,
  },
  {
    id: "top-tiras-cruzadas",
    name: "Top deportivo de tiras cruzadas",
    collection: "mujer",
    images: [{ src: "/images/women-3.jpeg", alt: "Top deportivo azul de tiras cruzadas" }],
    price: null,
    tech: "Soporte con espalda cruzada",
    detail: "Azul petróleo",
    sizes: DEFAULT_SIZES,
  },
  {
    id: "camiseta-sin-mangas",
    name: "Camiseta sin mangas de entrenamiento",
    collection: "hombre",
    images: [
      {
        src: "/images/man-1.jpeg",
        alt: "Camiseta sin mangas de entrenamiento para hombre en verde salvia, gris y negro",
        position: "top",
      },
    ],
    price: 65000,
    tech: "Corte sin mangas",
    detail: "Verde salvia, gris y negro",
    sizes: DEFAULT_SIZES,
  },
  {
    id: "shorts-2-en-1",
    name: "Shorts de entrenamiento 2 en 1",
    collection: "hombre",
    images: [
      {
        src: "/images/man-3.jpeg",
        alt: "Shorts de entrenamiento 2 en 1 para hombre en azul marino, negro, azul y arena",
      },
    ],
    price: 65000,
    tech: "2 en 1 · capa interior",
    detail: "4 colores",
    sizes: ["S", "M", "L", "XL", "XXL", "XXXL"],
  },
  {
    id: "shorts-compresion-negros",
    name: "Shorts negros de compresión",
    collection: "hombre",
    images: [{ src: "/images/IMG_4243.jpeg", alt: "Shorts negros de entrenamiento 2 en 1 para hombre" }],
    price: null,
    tech: "Capa interior integrada",
    detail: "Negro",
    sizes: DEFAULT_SIZES,
  },
  {
    id: "gafas-deportivas",
    name: "Gafas deportivas",
    collection: "hombre",
    images: [{ src: "/images/man-2.jpeg", alt: "Gafas deportivas con lente espejo azul" }],
    price: null,
    tech: "Lente espejo",
    detail: "Azul",
    sizes: ["Única"],
  },
];

const byId = (ids: string[]) => ids.map((id) => products.find((p) => p.id === id)!).filter(Boolean);

/** Proposal — confirm which pieces are actually new. */
export const newArrivals = byId([
  "conjunto-short-plisado",
  "top-tiras-cruzadas",
  "shorts-compresion-negros",
  "gafas-deportivas",
]);

/** Proposal — replace with real sales data. */
export const bestSellers = byId(["camiseta-sin-mangas", "shorts-2-en-1", "shorts-sin-costuras"]);

export type Discipline = {
  id: string;
  name: string;
  href: string;
  image: { src: string; alt: string; position?: string };
  /** Bento span on desktop: "wide" takes 2 of 3 columns. */
  span: "narrow" | "wide";
};

export const disciplines: Discipline[] = [
  {
    id: "running",
    name: "Running",
    href: "#novedades",
    image: { src: "/images/man-2.jpeg", alt: "Gafas deportivas con lente espejo azul", position: "center 40%" },
    span: "narrow",
  },
  {
    id: "gym",
    name: "Gym",
    href: "#hombre",
    image: { src: "/images/man-1.jpeg", alt: "Hombre en el gimnasio con camiseta sin mangas", position: "center 15%" },
    span: "wide",
  },
  {
    id: "athleisure",
    name: "Athleisure",
    href: "#mujer",
    image: { src: "/images/women-2.jpeg", alt: "Conjunto de short plisado en verde neón", position: "center 60%" },
    span: "wide",
  },
  {
    id: "funcional",
    name: "Entrenamiento funcional",
    href: "#hombre",
    image: { src: "/images/IMG_4243.jpeg", alt: "Shorts negros de compresión", position: "center 45%" },
    span: "narrow",
  },
];

export const navLinks = [
  { label: "Hombre", href: "#hombre" },
  { label: "Mujer", href: "#mujer" },
  { label: "Colecciones", href: "#disciplinas" },
  { label: "Novedades", href: "#novedades" },
];

export const footerColumns = [
  {
    title: "Comprar",
    links: [
      { label: "Mujer", href: "#mujer" },
      { label: "Hombre", href: "#hombre" },
      { label: "Novedades", href: "#novedades" },
      { label: "Más vendidos", href: "#mas-vendidos" },
    ],
  },
  {
    title: "Ayuda",
    links: [
      { label: "Guía de tallas", href: "#guia-de-tallas" },
      { label: "Envíos", href: "#envios" },
      { label: "Cambios y devoluciones", href: "#devoluciones" },
      { label: "Contacto", href: "#contacto" },
    ],
  },
  {
    title: "Vibractive",
    links: [
      { label: "Por qué Vibractive", href: "#por-que" },
      { label: "Disciplinas", href: "#disciplinas" },
      { label: "Newsletter", href: "#newsletter" },
    ],
  },
];

/** Proposal — keep only the methods the store really accepts. */
export const paymentMethods = ["Visa", "Mastercard", "PSE", "Nequi"];

export function formatPrice(price: number | null) {
  if (price === null) return "[PRECIO]";
  return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(price);
}
