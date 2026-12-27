// Mostra a foto do produto. Sem foto, mostra o desenho.

import Image from "next/image";
import type { Produto } from "@/dados/produtos";
import { Ilustracao } from "./Ilustracao";

export function Figura({ produto, tamanho = "10rem" }: { produto: Produto; tamanho?: string }) {
  if (!produto.foto) return <Ilustracao arte={produto.arte} />;
  return <Image src={produto.foto} alt="" width={600} height={600} sizes={tamanho} />;
}
