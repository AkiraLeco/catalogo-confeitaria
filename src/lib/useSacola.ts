"use client";

// Guarda o pedido no navegador, para não sumir se a pessoa recarregar a página.

import { useSyncExternalStore } from "react";
import { limparSacola, type Sacola } from "./pedido";

const CHAVE = "forminha-sacola";
const VAZIA: Sacola = {};

let sacola: Sacola | null = null;
const ouvintes = new Set<() => void>();

function ler(): Sacola {
  if (sacola) return sacola;
  let lida: Sacola = VAZIA;
  try {
    lida = limparSacola(JSON.parse(localStorage.getItem(CHAVE) ?? "{}"));
  } catch {
    // Navegador sem armazenamento ou texto inválido: começa vazia.
  }
  sacola = lida;
  return lida;
}

function gravar(nova: Sacola) {
  sacola = nova;
  try {
    localStorage.setItem(CHAVE, JSON.stringify(nova));
  } catch {
    // Sem armazenamento, o pedido vale só até fechar a página.
  }
  ouvintes.forEach((avisar) => avisar());
}

function ouvir(avisar: () => void) {
  ouvintes.add(avisar);
  return () => {
    ouvintes.delete(avisar);
  };
}

export function useSacola() {
  const atual = useSyncExternalStore(ouvir, ler, () => VAZIA);
  return {
    sacola: atual,
    mudar: (id: string, quantidade: number) => gravar({ ...ler(), [id]: quantidade }),
    esvaziar: () => gravar({}),
  };
}
