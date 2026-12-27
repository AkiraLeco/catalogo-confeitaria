import type { Produto } from "@/dados/produtos";
import { aumentar, diminuir } from "@/lib/pedido";

type Props = {
  produto: Produto;
  quantidade: number;
  mudar: (id: string, quantidade: number) => void;
};

export function Quantidade({ produto, quantidade, mudar }: Props) {
  if (quantidade === 0) {
    return (
      <button
        type="button"
        className="botao botao-adicionar"
        onClick={() => mudar(produto.id, aumentar(produto, 0))}
        aria-label={`Adicionar ${produto.nome}`}
      >
        Adicionar{produto.minimo > 1 ? ` ${produto.minimo}` : ""}
      </button>
    );
  }
  return (
    <div className="quantidade" role="group" aria-label={`Quantidade de ${produto.nome}`}>
      <button
        type="button"
        onClick={() => mudar(produto.id, diminuir(produto, quantidade))}
        aria-label={`Diminuir ${produto.nome}`}
      >
        −
      </button>
      <span aria-live="polite">
        <b key={quantidade}>{quantidade}</b>
      </span>
      <button
        type="button"
        onClick={() => mudar(produto.id, aumentar(produto, quantidade))}
        aria-label={`Aumentar ${produto.nome}`}
      >
        +
      </button>
    </div>
  );
}
