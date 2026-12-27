// Mostra a foto do produto. Sem foto, mostra o desenho.

import Image from "next/image";
import type { Produto } from "@/dados/produtos";
import { Ilustracao } from "./Ilustracao";

export function Figura({ produto, tamanho = "10rem" }: { produto: Produto; tamanho?: string }) {
  if (!produto.foto) return <Ilustracao arte={produto.arte} />;
  return <Image src={produto.foto} alt="" width={produto.categoria === "docinhos" ? 360 : 640} height={produto.categoria === "docinhos" ? 360 : 480} sizes={tamanho} />;
}
