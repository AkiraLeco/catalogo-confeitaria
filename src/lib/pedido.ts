// Contas do pedido e texto que vai para o WhatsApp.

import type { Produto } from "../dados/produtos.ts";

// Quantidade de cada produto: { "brigadeiro": 50, "kit-10": 1 }
export type Sacola = Record<string, number>;

export type Item = { produto: Produto; quantidade: number };

export type DadosDoPedido = {
  nome: string;
  data: string; // vem do campo de data: 2027-01-30
  forma: "Retirada" | "Entrega";
  observacao: string;
};

const formatoReal = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function emReais(valor: number) {
  return formatoReal.format(valor).replace(/\u00a0/g, " ");
}

export function listarItens(sacola: Sacola, produtos: Produto[]): Item[] {
  return produtos
    .filter((produto) => sacola[produto.id] > 0)
    .map((produto) => ({ produto, quantidade: sacola[produto.id] }));
}

export function somar(itens: Item[]) {
  // Soma em centavos para não errar nos decimais.
  const centavos = itens.reduce(
    (total, item) => total + Math.round(item.produto.preco * 100) * item.quantidade,
    0,
  );
  return centavos / 100;
}

// Maior quantidade de um mesmo produto por pedido.
export const MAXIMO = 1000;

// Ignora quantidade estranha guardada no navegador: negativa, quebrada, texto ou grande demais.
export function limparSacola(lida: unknown): Sacola {
  if (!lida || typeof lida !== "object") return {};
  return Object.fromEntries(
    Object.entries(lida).filter(([, q]) => Number.isInteger(q) && q > 0 && q <= MAXIMO),
  );
}

export function aumentar(produto: Produto, atual: number) {
  return atual === 0 ? produto.minimo : Math.min(atual + produto.passo, MAXIMO);
}

export function diminuir(produto: Produto, atual: number) {
  const nova = atual - produto.passo;
  return nova < produto.minimo ? 0 : nova;
}

// 2027-01-30 vira 30/01/2027
export function dataBrasileira(data: string) {
  return data.split("-").reverse().join("/");
}

// Primeira data que o cliente pode escolher, no formato do campo de data.
export function primeiraData(hoje: Date, dias: number) {
  const data = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + dias);
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${data.getFullYear()}-${mes}-${dia}`;
}

export function montarMensagem(loja: string, itens: Item[], dados: DadosDoPedido) {
  const linhas = itens.map(
    ({ produto, quantidade }) =>
      `${quantidade}x ${produto.nome}: ${emReais(somar([{ produto, quantidade }]))}`,
  );
  const texto = [
    `Oi! Quero fazer um pedido na ${loja}.`,
    "",
    ...linhas,
    "",
    `Total: ${emReais(somar(itens))}`,
    `Nome: ${dados.nome.trim()}`,
    `Data: ${dataBrasileira(dados.data)}`,
    `Forma: ${dados.forma}`,
  ];
  if (dados.observacao.trim()) texto.push(`Observação: ${dados.observacao.trim()}`);
  return texto.join("\n");
}

export function linkDoWhatsApp(numero: string, mensagem: string) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

// Tira acentos e maiúsculas, para "pe" achar "Bicho-de-pé".
export function normalizar(texto: string) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
