import test from "node:test";
import assert from "node:assert/strict";
import { produtos } from "../src/dados/produtos.ts";
import {
  aumentar,
  dataBrasileira,
  diminuir,
  linkDoWhatsApp,
  listarItens,
  montarMensagem,
  normalizar,
  primeiraData,
  somar,
} from "../src/lib/pedido.ts";

const brigadeiro = produtos.find((p) => p.id === "brigadeiro")!;

test("nenhum id de produto se repete", () => {
  assert.equal(new Set(produtos.map((p) => p.id)).size, produtos.length);
});

test("soma o pedido e ignora produto zerado ou que não existe", () => {
  const itens = listarItens({ brigadeiro: 50, cajuzinho: 25, beijinho: 0, sumiu: 3 }, produtos);
  assert.equal(itens.length, 2);
  assert.equal(somar(itens), 195);
});

test("respeita a quantidade mínima", () => {
  assert.equal(aumentar(brigadeiro, 0), 25);
  assert.equal(aumentar(brigadeiro, 25), 50);
  assert.equal(diminuir(brigadeiro, 25), 0);
});

test("datas viram o mês e o ano certos", () => {
  assert.equal(primeiraData(new Date(2026, 11, 30), 3), "2027-01-02");
  assert.equal(dataBrasileira("2027-01-02"), "02/01/2027");
});

test("monta a mensagem e o link", () => {
  const itens = listarItens({ brigadeiro: 25 }, produtos);
  const texto = montarMensagem("Forminha", itens, {
    nome: " Ana ",
    data: "2027-01-30",
    forma: "Retirada",
    observacao: "",
  });
  assert.match(texto, /25x Brigadeiro: R\$ 62,50/);
  assert.match(texto, /Nome: Ana\n/);
  assert.doesNotMatch(texto, /Observação/);
  assert.ok(linkDoWhatsApp("5511900000000", "a & b").endsWith("a%20%26%20b"));
});

test("busca sem acento", () => {
  assert.ok(normalizar("Bicho-de-pé").includes("pe"));
});

test("caixa acompanha o pedido sem trocar os docinhos de lugar", async () => {
  const { arrumar, LUGARES } = await import("../src/lib/caixa.ts");
  const doces = produtos.filter((p) => p.categoria === "docinhos");
  let caixa = arrumar([], doces, { brigadeiro: 50, beijinho: 25 });
  assert.deepEqual(caixa.slice(0, 4), ["brigadeiro", "brigadeiro", "beijinho", null]);
  caixa = arrumar(caixa, doces, { brigadeiro: 25, beijinho: 25 });
  assert.deepEqual(caixa.slice(0, 3), ["brigadeiro", null, "beijinho"]);
  caixa = arrumar(caixa, doces, { brigadeiro: 25, beijinho: 25, cajuzinho: 25 });
  assert.equal(caixa[1], "cajuzinho");
  assert.equal(arrumar([], doces, { brigadeiro: 25 * 40 }).length, LUGARES);
});

test("quantidade estranha guardada no navegador é ignorada", async () => {
  const { limparSacola } = await import("../src/lib/pedido.ts");
  assert.deepEqual(limparSacola({ a: -5, b: 1e9, c: "<img>", d: 2.5, e: 25 }), { e: 25 });
  assert.deepEqual(limparSacola(null), {});
});
