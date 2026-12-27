"use client";

// Tela inicial: toque em um docinho e ele vai para a caixa. É o começo do pedido.

import { useLayoutEffect, useRef, useState } from "react";
import { produtos } from "@/dados/produtos";
import { arrumar, LUGARES, pacotes, type Lugar } from "@/lib/caixa";
import { aumentar, diminuir, emReais, listarItens, somar } from "@/lib/pedido";
import { useSacola } from "@/lib/useSacola";
import { Figura } from "./Figura";

const docinhos = produtos.filter((p) => p.categoria === "docinhos");
const VAZIA: Lugar[] = Array(LUGARES).fill(null);

export function Caixa() {
  const { sacola, mudar } = useSacola();
  const [lugares, setLugares] = useState<Lugar[]>(VAZIA);
  const caixa = useRef<HTMLUListElement>(null);
  const saida = useRef<DOMRect | null>(null); // de onde o docinho sai voando

  const certa = arrumar(lugares, docinhos, sacola);
  if (certa.some((id, i) => id !== lugares[i])) setLugares(certa);

  const anterior = useRef<Lugar[]>(VAZIA);
  useLayoutEffect(() => {
    const de = saida.current;
    const novo = lugares.findIndex((id, i) => id && id !== anterior.current[i]);
    anterior.current = lugares;
    saida.current = null;
    if (!de || novo === -1 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const doce = caixa.current?.children[novo]?.querySelector("svg, img");
    if (!doce) return;
    const ate = doce.getBoundingClientRect();
    const x = de.left + de.width / 2 - (ate.left + ate.width / 2);
    const y = de.top + de.height / 2 - (ate.top + ate.height / 2);
    doce.animate(
      [
        { transform: `translate(${x}px, ${y}px) scale(${de.width / ate.width})`, easing: "cubic-bezier(.2,.7,.3,1)" },
        { transform: "translate(0, 0) scale(1.08)", offset: 0.8, easing: "ease-out" },
        { transform: "none" },
      ],
      { duration: 340 },
    );
  }, [lugares]);

  const itens = listarItens(sacola, docinhos);
  const total = itens.reduce((soma, item) => soma + item.quantidade, 0);
  const fora = docinhos.reduce((soma, p) => soma + pacotes(p, sacola), 0) - lugares.filter(Boolean).length;

  return (
    <div className="montar">
      <div className="caixa">
        <div className="tampa" aria-hidden="true" />
        <ul ref={caixa} aria-label="Docinhos na caixa">
          {lugares.map((id, i) => {
            const doce = docinhos.find((p) => p.id === id);
            return (
              <li key={i}>
                {doce && (
                  <button
                    type="button"
                    aria-label={`Tirar ${doce.passo} de ${doce.nome}`}
                    onClick={() => mudar(doce.id, diminuir(doce, sacola[doce.id] ?? 0))}
                  >
                    <Figura produto={doce} tamanho="6rem" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        <p className="conta" role="status">
          {total === 0 ? (
            "Cada docinho na caixa vale 25 unidades"
          ) : (
            <>
              <strong>{total} docinhos</strong>
              {fora > 0 && <span>{fora * 25} em outra caixa</span>}
              <strong>{emReais(somar(itens))}</strong>
            </>
          )}
        </p>
      </div>

      <ul className="sabores" aria-label="Sabores">
        {docinhos.map((doce) => (
          <li key={doce.id}>
            <button
              type="button"
              aria-label={`Pôr ${doce.passo} de ${doce.nome} na caixa, ${emReais(doce.preco)} cada`}
              onClick={(e) => {
                saida.current = e.currentTarget.querySelector("svg, img")?.getBoundingClientRect() ?? null;
                mudar(doce.id, aumentar(doce, sacola[doce.id] ?? 0));
              }}
            >
              <Figura produto={doce} tamanho="6rem" />
              <span className="sabor">{doce.nome}</span>
              <span className="valor">{emReais(doce.preco)}</span>
            </button>
          </li>
        ))}
      </ul>
      <a className="atalho" href="#catalogo">
        Ver bolos e kits de festa
      </a>
    </div>
  );
}
