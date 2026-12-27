import { Caixa } from "@/componentes/Caixa";
import { Catalogo } from "@/componentes/Catalogo";
import { Fundo } from "@/componentes/Fundo";
import { loja } from "@/dados/loja";

export default function Pagina() {
  return (
    <>
      {loja.avisoDemonstracao && <p className="aviso">{loja.avisoDemonstracao}</p>}

      <header className="abertura">
        <Fundo />
        <div className="abertura-texto">
          <p className="marca">{loja.nome}</p>
          <h1>{loja.chamada}</h1>
          <p>{loja.apresentacao}</p>
        </div>
        <Caixa />
      </header>

      <main>
        <Catalogo />
      </main>

      <footer className="rodape">
        <h2>Peça com {loja.diasDeAntecedencia} dias de antecedência</h2>
        <p>Você escolhe retirada ou entrega e combina os detalhes pelo WhatsApp.</p>
        <p className="autor">
          Site criado por <a href={loja.autor.link}>{loja.autor.nome}</a>
        </p>
      </footer>
    </>
  );
}
