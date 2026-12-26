import { Catalogo } from "@/componentes/Catalogo";
import { Ilustracao } from "@/componentes/Ilustracao";
import { loja } from "@/dados/loja";
import { produtos } from "@/dados/produtos";

export default function Pagina() {
  const docinhos = produtos.filter((p) => p.categoria === "docinhos");
  // A bandeja repete os docinhos, começando em outro ponto na segunda metade.
  const bandeja = [...docinhos, ...docinhos.slice(3), ...docinhos.slice(0, 3)];

  return (
    <>
      {loja.avisoDemonstracao && <p className="aviso">{loja.avisoDemonstracao}</p>}

      <header className="abertura">
        <div className="abertura-texto">
          <p className="marca">{loja.nome}</p>
          <h1>{loja.chamada}</h1>
          <p>{loja.apresentacao}</p>
          <a className="botao botao-claro" href="#catalogo">
            Escolher os doces
          </a>
        </div>
        <ul className="bandeja" aria-label="Docinhos da casa">
          {bandeja.map((produto, i) => (
            <li key={i} aria-hidden={i >= docinhos.length}>
              <a href={`#${produto.id}`} tabIndex={i >= docinhos.length ? -1 : undefined} aria-label={produto.nome}>
                <Ilustracao arte={produto.arte} />
              </a>
            </li>
          ))}
        </ul>
      </header>

      <main>
        <Catalogo />
      </main>

      <footer className="rodape">
        <p>
          Site criado por <a href={loja.autor.link}>{loja.autor.nome}</a>
        </p>
      </footer>
    </>
  );
}
