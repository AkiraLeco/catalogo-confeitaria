import type { Metadata, Viewport } from "next";
import "@fontsource/bagel-fat-one/400.css";
import "@fontsource-variable/onest";
import "./globals.css";
import "./estilo.css";
import "./noite.css";
import { loja } from "@/dados/loja";

export const metadata: Metadata = {
  title: `${loja.nome}: bolos e docinhos por encomenda`,
  description: loja.apresentacao,
  // Demonstração não aparece no Google. Troque para true na loja de verdade.
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#0f0b0d" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
