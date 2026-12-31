import { getImageProps } from "next/image";
import Image from "next/image";
import { Caixa } from "@/componentes/Caixa";
import { Catalogo } from "@/componentes/Catalogo";
import { Topo } from "@/componentes/Topo";
import { loja } from "@/dados/loja";
import { produtos } from "@/dados/produtos";

const passos = [
  ["Escolha", "Toque nos docinhos, some um bolo ou pegue um kit pronto. O preço aparece na hora."],
  ["Mande o pedido", "A mensagem sai escrita, com sabores, quantidades, dia e total. É só enviar no WhatsApp."],
  ["Receba", `Retire na loja ou combine a entrega. Peça com ${loja.diasDeAntecedencia} dias de antecedência.`],
];

function FotoDaCapa() {
  if (!loja.fotoDeFundo) return null;
  const comum = { alt: "", sizes: "100vw", quality: 75 };
  const { props: largo } = getImageProps({ ...comum, src: loja.fotoDeFundo.computador, width: 1600, height: 814 });
  const { props: alto } = getImageProps({ ...comum, src: loja.fotoDeFundo.celular, width: 1024, height: 1536 });
  return (
    <picture>
      <source media="(min-width: 960px)" srcSet={largo.srcSet} sizes="100vw" />
      <img {...alto} className="capa-foto" alt="" loading="eager" fetchPriority="high" />
    </picture>
  );
}

export default function Pagina() {
  const menor = (c: string) =>
    Math.min(...produtos.filter((p) => p.categoria === c).map((p) => p.preco)).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  return (
    <>
      {loja.avisoDemonstracao && <p className="aviso">{loja.avisoDemonstracao}</p>}
      <Topo
        marca={loja.nome}
        links={[["Monte a caixa", "#caixa"], ["Bolos", "#bolos"], ["Docinhos", "#docinhos"], ["Kits de festa", "#kits"], ["Como pedir", "#como"]]}
        acao={["Fazer pedido", "#caixa"]}
      />

      <header className="capa" id="inicio">
        <FotoDaCapa />
        <Image className="capa-bolo" src="/fotos/bolo-ninho-morango.webp" alt="" width={640} height={480} sizes="(max-width: 959px) 80vw, 46vw" loading="eager" />
        <div className="capa-texto">
          <h1 className="capa-titulo">
            {loja.chamada[0]} <span>{loja.chamada[1]}</span>
          </h1>
          <p className="capa-frase">{loja.apresentacao}</p>
          <p className="capa-preco">Docinho a partir de <strong>{menor("docinhos")}</strong> · Bolo a partir de <strong>{menor("bolos")}</strong></p>
          <div className="capa-botoes">
            <a href="#caixa">Montar minha caixa</a>
          </div>
        </div>
      </header>

      <main>
        <section className="abertura" id="caixa">
          <div className="abertura-texto surge">
            <p className="rotulo">Monte a caixa</p>
            <h2>Toque no docinho, ele vai para a caixa</h2>
            <p>Cada docinho na caixa vale 25 unidades. Toque nele de novo para tirar.</p>
          </div>
          <Caixa />
        </section>
        <Catalogo />
        <section className="como" id="como">
          <p className="rotulo surge">Como pedir</p>
          <h2 className="surge">Da tela até a mesa da festa</h2>
          <ol>
            {passos.map(([titulo, texto]) => (
              <li key={titulo} className="surge">
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="rodape">
        <p className="cima-marca">{loja.nome}</p>
        <p>Endereço, horário e Instagram da loja entram aqui.</p>
        <p className="autor">
          Site criado por <a href={loja.autor.link}>{loja.autor.nome}</a>
        </p>
      </footer>
    </>
  );
}
