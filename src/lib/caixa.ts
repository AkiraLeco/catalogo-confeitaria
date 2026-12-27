// Regras da caixa da tela inicial: cada lugar guarda um pacote (25 docinhos).

import type { Produto } from "../dados/produtos.ts";
import type { Sacola } from "./pedido.ts";

export const LUGARES = 12;

export type Lugar = string | null; // id do docinho ou lugar vazio

export function pacotes(produto: Produto, sacola: Sacola) {
  return Math.ceil((sacola[produto.id] ?? 0) / produto.passo);
}

// Deixa a caixa igual ao pedido sem mudar de lugar o que já estava nela.
export function arrumar(atual: Lugar[], docinhos: Produto[], sacola: Sacola): Lugar[] {
  const falta = new Map(docinhos.map((p) => [p.id, pacotes(p, sacola)]));
  const nova: Lugar[] = Array.from({ length: LUGARES }, (_, i) => {
    const id = atual[i] ?? null;
    const resta = id ? (falta.get(id) ?? 0) : 0;
    if (!id || resta === 0) return null;
    falta.set(id, resta - 1);
    return id;
  });
  for (const [id, quantos] of falta) {
    for (let n = 0; n < quantos; n++) {
      const vazio = nova.indexOf(null);
      if (vazio === -1) return nova;
      nova[vazio] = id;
    }
  }
  return nova;
}
