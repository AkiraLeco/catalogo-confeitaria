"use client";

// Busca, filtro, lista de produtos e barra do pedido.

import { useState } from "react";
import { categorias, produtos, type Categoria } from "@/dados/produtos";
import { emReais, listarItens, normalizar, somar } from "@/lib/pedido";
import { useSacola } from "@/lib/useSacola";
import { Figura } from "./Figura";
import { Pedido } from "./Pedido";
import { Quantidade } from "./Quantidade";

const rotulos: Record<Categoria, string> = { bolos: "Para cortar", docinhos: "Para a mesa", kits: "Tudo pronto" };

export function Catalogo() {
  const { sacola, mudar, esvaziar } = useSacola();
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<Categoria | "tudo">("tudo");
  const [pedidoAberto, setPedidoAberto] = useState(false);

  const termo = normalizar(busca.trim());
  const visiveis = produtos.filter(
    (p) =>
      (filtro === "tudo" || p.categoria === filtro) &&
      normalizar(`${p.nome} ${p.descricao}`).includes(termo),
  );
  const itens = listarItens(sacola, produtos);

  return (
    <>
      <section className="catalogo" id="catalogo" aria-label="Catálogo">
        <div className="filtros">
          <input
            type="search"
            aria-label="Buscar doce ou bolo"
            placeholder="Buscar doce ou bolo"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          <div className="categorias" role="group" aria-label="Filtrar por categoria">
            {[{ id: "tudo" as const, nome: "Tudo" }, ...categorias].map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filtro === c.id}
                onClick={() => setFiltro(c.id)}
              >
                {c.nome}
              </button>
            ))}
          </div>
        </div>

        {visiveis.length === 0 && (
          <div className="vazio">
            <p>Nenhum produto com esse nome.</p>
            <button
              type="button"
              className="botao botao-adicionar"
              onClick={() => {
                setBusca("");
                setFiltro("tudo");
              }}
            >
              Mostrar tudo
            </button>
          </div>
        )}

        {categorias.map((categoria) => {
          const lista = visiveis.filter((p) => p.categoria === categoria.id);
          if (lista.length === 0) return null;
          return (
            <div key={categoria.id} id={categoria.id} className={`grupo grupo-${categoria.id}`}>
              <p className="rotulo">{rotulos[categoria.id]}</p>
              <h2>{categoria.nome}</h2>
              <p className="resumo">{categoria.resumo}</p>
              <ul>
                {lista.map((produto) => (
                  <li key={produto.id} id={produto.id} className="produto surge">
                    <div className="figura">
                      <Figura produto={produto} tamanho="(max-width: 760px) 50vw, 280px" />
                    </div>
                    <div className="texto">
                      <h3>{produto.nome}</h3>
                      <p>{produto.descricao}</p>
                      <p className="contem">Contém {produto.contem}</p>
                      <div className="compra">
                        <p className="preco">
                          <strong>{emReais(produto.preco)}</strong> <span>{produto.unidade}</span>
                        </p>
                        <Quantidade
                          produto={produto}
                          quantidade={sacola[produto.id] ?? 0}
                          mudar={mudar}
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      {itens.length > 0 && (
        <button type="button" className="barra" onClick={() => setPedidoAberto(true)}>
          <span>Ver pedido</span>
          <strong>{emReais(somar(itens))}</strong>
        </button>
      )}

      {pedidoAberto && (
        <Pedido
          itens={itens}
          mudar={mudar}
          esvaziar={esvaziar}
          fechar={() => setPedidoAberto(false)}
        />
      )}
    </>
  );
}
