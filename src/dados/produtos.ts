// Lista de produtos. Para mudar um preço ou texto, edite aqui.
// Para usar uma foto: salve em public/fotos e preencha  foto: "/fotos/nome.jpg".

export type Categoria = "bolos" | "docinhos" | "kits";

export type Arte =
  | { tipo: "bolo"; massa: string; cobertura: string; topo: string }
  | { tipo: "docinho"; massa: string; granulado: string; forminha: string }
  | { tipo: "kit"; cores: string[] };

export type Produto = {
  id: string; // sem espaço e sem acento, nunca repetido
  nome: string;
  descricao: string;
  categoria: Categoria;
  preco: number; // em reais: 2.5 = R$ 2,50
  unidade: string; // aparece depois do preço
  minimo: number; // menor quantidade por pedido
  passo: number; // de quanto em quanto aumenta
  contem: string;
  arte: Arte;
  foto?: string;
};

export const categorias: { id: Categoria; nome: string; resumo: string }[] = [
  { id: "bolos", nome: "Bolos", resumo: "Cada um serve de 10 a 12 pessoas." },
  { id: "docinhos", nome: "Docinhos", resumo: "A partir de 25 de cada sabor." },
  { id: "kits", nome: "Kits de festa", resumo: "Bolo e docinhos em um pedido só." },
];

export const produtos: Produto[] = [
  {
    id: "bolo-brigadeiro",
    foto: "/fotos/bolo-brigadeiro.webp",
    nome: "Bolo de brigadeiro",
    descricao: "Massa de chocolate, três camadas de brigadeiro e granulado por fora. Serve 12.",
    categoria: "bolos",
    preco: 140,
    unidade: "bolo de 1,5 kg",
    minimo: 1,
    passo: 1,
    contem: "leite, ovo e trigo",
    arte: { tipo: "bolo", massa: "#7a4326", cobertura: "#4a2416", topo: "#ffc93c" },
  },
  {
    id: "bolo-ninho-morango",
    foto: "/fotos/bolo-ninho-morango.webp",
    nome: "Leite em pó com morango",
    descricao: "Massa branca, creme de leite em pó e morango fresco picado. Serve 12.",
    categoria: "bolos",
    preco: 165,
    unidade: "bolo de 1,5 kg",
    minimo: 1,
    passo: 1,
    contem: "leite, ovo e trigo",
    arte: { tipo: "bolo", massa: "#f6d58b", cobertura: "#ffffff", topo: "#e23b4e" },
  },
  {
    id: "bolo-cenoura",
    foto: "/fotos/bolo-cenoura.webp",
    nome: "Cenoura com chocolate",
    descricao: "O de casa de vó: massa fofa e calda que quebra na faca. Serve 10.",
    categoria: "bolos",
    preco: 75,
    unidade: "bolo de 1 kg",
    minimo: 1,
    passo: 1,
    contem: "leite, ovo e trigo",
    arte: { tipo: "bolo", massa: "#f0902f", cobertura: "#5a2c1a", topo: "#f0902f" },
  },
  {
    id: "bolo-limao",
    foto: "/fotos/bolo-limao.webp",
    nome: "Limão com merengue",
    descricao: "Creme de limão azedinho e merengue tostado por cima. Serve 12.",
    categoria: "bolos",
    preco: 130,
    unidade: "bolo de 1,5 kg",
    minimo: 1,
    passo: 1,
    contem: "leite, ovo e trigo",
    arte: { tipo: "bolo", massa: "#f3e08a", cobertura: "#fff7ea", topo: "#9dc13b" },
  },
  {
    id: "brigadeiro",
    foto: "/fotos/brigadeiro.webp",
    nome: "Brigadeiro",
    descricao: "Chocolate 50% cacau, enrolado no dia.",
    categoria: "docinhos",
    preco: 2.5,
    unidade: "unidade",
    minimo: 25,
    passo: 25,
    contem: "leite",
    arte: { tipo: "docinho", massa: "#5b2d1b", granulado: "#2f140b", forminha: "#ffc93c" },
  },
  {
    id: "beijinho",
    foto: "/fotos/beijinho.webp",
    nome: "Beijinho",
    descricao: "Coco fresco ralado e um cravo no topo.",
    categoria: "docinhos",
    preco: 2.5,
    unidade: "unidade",
    minimo: 25,
    passo: 25,
    contem: "leite e coco",
    arte: { tipo: "docinho", massa: "#fff4dc", granulado: "#d9c49a", forminha: "#7ec8c0" },
  },
  {
    id: "bicho-de-pe",
    foto: "/fotos/bicho-de-pe.webp",
    nome: "Bicho-de-pé",
    descricao: "Morango de verdade, passado no açúcar.",
    categoria: "docinhos",
    preco: 2.8,
    unidade: "unidade",
    minimo: 25,
    passo: 25,
    contem: "leite",
    arte: { tipo: "docinho", massa: "#f27f9d", granulado: "#ffffff", forminha: "#c7db4b" },
  },
  {
    id: "cajuzinho",
    foto: "/fotos/cajuzinho.webp",
    nome: "Cajuzinho",
    descricao: "Amendoim torrado na casa, moído na hora.",
    categoria: "docinhos",
    preco: 2.8,
    unidade: "unidade",
    minimo: 25,
    passo: 25,
    contem: "amendoim e leite",
    arte: { tipo: "docinho", massa: "#c98544", granulado: "#f5d9a8", forminha: "#e2542f" },
  },
  {
    id: "olho-de-sogra",
    foto: "/fotos/olho-de-sogra.webp",
    nome: "Olho de sogra",
    descricao: "Ameixa preta recheada com beijinho.",
    categoria: "docinhos",
    preco: 3.2,
    unidade: "unidade",
    minimo: 25,
    passo: 25,
    contem: "leite e coco",
    arte: { tipo: "docinho", massa: "#3a1c33", granulado: "#fff0cf", forminha: "#ffffff" },
  },
  {
    id: "brigadeiro-pistache",
    foto: "/fotos/brigadeiro-pistache.webp",
    nome: "Brigadeiro de pistache",
    descricao: "Pasta de pistache pura e pedacinhos por cima.",
    categoria: "docinhos",
    preco: 4.5,
    unidade: "unidade",
    minimo: 25,
    passo: 25,
    contem: "pistache e leite",
    arte: { tipo: "docinho", massa: "#a8b84a", granulado: "#5f7a24", forminha: "#b79be0" },
  },
  {
    id: "kit-10",
    foto: "/fotos/kit-10.webp",
    nome: "Kit para 10 pessoas",
    descricao: "Bolo de 1 kg à escolha e 40 docinhos de dois sabores.",
    categoria: "kits",
    preco: 180,
    unidade: "kit",
    minimo: 1,
    passo: 1,
    contem: "leite, ovo e trigo. Conforme o sabor: amendoim, coco ou pistache",
    arte: { tipo: "kit", cores: ["#5b2d1b", "#f27f9d", "#fff4dc", "#5b2d1b", "#f27f9d", "#fff4dc"] },
  },
  {
    id: "kit-20",
    foto: "/fotos/kit-20.webp",
    nome: "Kit para 20 pessoas",
    descricao: "Bolo de 2 kg à escolha e 80 docinhos de até quatro sabores.",
    categoria: "kits",
    preco: 340,
    unidade: "kit",
    minimo: 1,
    passo: 1,
    contem: "leite, ovo e trigo. Conforme o sabor: amendoim, coco ou pistache",
    arte: { tipo: "kit", cores: ["#a8b84a", "#5b2d1b", "#c98544", "#fff4dc", "#3a1c33", "#f27f9d"] },
  },
];
