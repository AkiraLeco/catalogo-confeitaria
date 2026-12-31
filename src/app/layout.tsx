import type { Metadata, Viewport } from "next";
import "@fontsource/bagel-fat-one/400.css";
import "@fontsource-variable/onest";
import "./globals.css";
import "./estilo.css";
import "./noite.css";
import "./proposta.css";
import { loja } from "@/dados/loja";

export const metadata: Metadata = {
  title: `${loja.nome}: bolos e docinhos por encomenda`,
  description: `${loja.chamada.join(" ")}. ${loja.apresentacao}`,
  // Imagem que aparece quando o link é enviado no WhatsApp. Troque o endereço no site de verdade.
  metadataBase: new URL("https://forminha-six.vercel.app"),
  openGraph: {
    title: `${loja.nome}: bolos e docinhos por encomenda`,
    description: `${loja.chamada.join(" ")}. ${loja.apresentacao}`,
    images: [{ url: "/compartilhar.jpg", width: 1200, height: 630 }],
    locale: "pt_BR",
    type: "website",
  },
  // Demonstração não aparece no Google. Troque para true na loja de verdade.
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#b3164a" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
