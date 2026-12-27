"use client";

// Janela do pedido: itens, dados do cliente e a mensagem pronta.

import { useEffect, useRef, useState } from "react";
import { loja } from "@/dados/loja";
import {
  emReais,
  linkDoWhatsApp,
  montarMensagem,
  primeiraData,
  somar,
  type DadosDoPedido,
  type Item,
} from "@/lib/pedido";
import { Figura } from "./Figura";
import { Quantidade } from "./Quantidade";

type Props = {
  itens: Item[];
  mudar: (id: string, quantidade: number) => void;
  esvaziar: () => void;
  fechar: () => void;
};

export function Pedido({ itens, mudar, esvaziar, fechar }: Props) {
  const janela = useRef<HTMLDialogElement>(null);
  const [dados, setDados] = useState<DadosDoPedido>({
    nome: "",
    data: "",
    forma: "Retirada",
    observacao: "",
  });
  const [mensagem, setMensagem] = useState("");
  const [copiado, setCopiado] = useState("");
  const [saindo, setSaindo] = useState(false);

  useEffect(() => {
    janela.current?.showModal();
  }, []);

  // Desce antes de fechar. Sem animação no aparelho, fecha na hora.
  function sair() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) janela.current?.close();
    else setSaindo(true);
  }

  function preparar(evento: React.FormEvent) {
    evento.preventDefault();
    const texto = montarMensagem(loja.nome, itens, dados);
    if (loja.whatsapp) {
      window.open(linkDoWhatsApp(loja.whatsapp, texto), "_blank", "noopener");
    }
    setCopiado("");
    setMensagem(texto);
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensagem);
      setCopiado("Mensagem copiada");
    } catch {
      setCopiado("Não deu para copiar. Selecione o texto acima.");
    }
  }

  return (
    <dialog
      ref={janela}
      className={saindo ? "pedido saindo" : "pedido"}
      aria-labelledby="titulo-pedido"
      onClose={fechar}
      onCancel={(e) => {
        e.preventDefault();
        sair();
      }}
      onClick={(e) => e.target === janela.current && sair()}
      onAnimationEnd={(e) => saindo && e.target === janela.current && janela.current?.close()}
    >
      <div className="pedido-topo">
        <h2 id="titulo-pedido">{mensagem ? "Mensagem pronta" : "Seu pedido"}</h2>
        <button type="button" className="botao-texto" onClick={sair}>
          Fechar
        </button>
      </div>

      {mensagem ? (
        <div className="pedido-corpo">
          {!loja.whatsapp && (
            <p className="nota">
              Na loja de verdade, esta mensagem abriria no WhatsApp da confeitaria. Aqui nada é enviado.
            </p>
          )}
          <p className="balao">{mensagem}</p>
          <div className="acoes">
            <button type="button" className="botao botao-principal" onClick={copiar}>
              Copiar mensagem
            </button>
            <button type="button" className="botao-texto" onClick={() => setMensagem("")}>
              Voltar ao pedido
            </button>
          </div>
          <p role="status" className="nota">
            {copiado}
          </p>
        </div>
      ) : itens.length === 0 ? (
        <div className="pedido-corpo">
          <p>Seu pedido está vazio. Feche esta janela e escolha um bolo ou docinho.</p>
        </div>
      ) : (
        <form className="pedido-corpo" onSubmit={preparar}>
          <ul className="itens">
            {itens.map(({ produto, quantidade }) => (
              <li key={produto.id}>
                <div className="mini">
                  <Figura produto={produto} tamanho="3rem" />
                </div>
                <div className="item-nome">
                  <strong>{produto.nome}</strong>
                  <span>{emReais(somar([{ produto, quantidade }]))}</span>
                </div>
                <Quantidade produto={produto} quantidade={quantidade} mudar={mudar} />
              </li>
            ))}
          </ul>
          <p className="total">
            <span>Total</span>
            <strong>{emReais(somar(itens))}</strong>
          </p>

          <label>
            Seu nome
            <input
              required
              autoComplete="name"
              value={dados.nome}
              onChange={(e) => setDados({ ...dados, nome: e.target.value })}
            />
          </label>
          <label>
            Para que dia
            <input
              required
              type="date"
              min={primeiraData(new Date(), loja.diasDeAntecedencia)}
              value={dados.data}
              onChange={(e) => setDados({ ...dados, data: e.target.value })}
            />
            <small>Pedidos com pelo menos {loja.diasDeAntecedencia} dias de antecedência.</small>
          </label>
          <fieldset>
            <legend>Como quer receber</legend>
            {(["Retirada", "Entrega"] as const).map((forma) => (
              <label key={forma} className="opcao">
                <input
                  type="radio"
                  name="forma"
                  checked={dados.forma === forma}
                  onChange={() => setDados({ ...dados, forma })}
                />
                {forma}
              </label>
            ))}
          </fieldset>
          <label>
            Observação (opcional)
            <textarea
              rows={2}
              placeholder="Sabores do kit, tema da festa, alergias"
              value={dados.observacao}
              onChange={(e) => setDados({ ...dados, observacao: e.target.value })}
            />
          </label>
          <div className="acoes">
            <button type="submit" className="botao botao-principal">
              {loja.whatsapp ? "Pedir pelo WhatsApp" : "Ver mensagem do pedido"}
            </button>
            <button type="button" className="botao-texto" onClick={esvaziar}>
              Esvaziar pedido
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
