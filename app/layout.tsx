import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import { CartProvider } from "@/components/cart/cart-context";

import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vibractive – Ropa deportiva para mujer y hombre",
  description: "Ropa de alto rendimiento que sigue tu ritmo en cada repetición, carrera y movimiento.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
