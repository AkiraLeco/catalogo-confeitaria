// Dados da loja. Troque aqui o nome, os textos e os contatos.

export const loja = {
  nome: "Forminha",
  chamada: ["Bolos e docinhos", "por encomenda"], // a segunda parte sai colorida
  apresentacao:
    "Kits de festa também. Monte o pedido na tela e mande pelo WhatsApp.",

  // Número com 55 + DDD, só dígitos. Exemplo: "5511900000000".
  // Vazio = modo demonstração: o site mostra a mensagem, mas não abre o WhatsApp.
  whatsapp: "",

  // Foto de fundo da tela inicial. Salve em public/fotos. null = só as cores.
  fotoDeFundo: { celular: "/fotos/fundo-celular.webp", computador: "/fotos/fundo-computador.webp" } as
    | { celular: string; computador: string }
    | null,

  // Quantos dias antes o cliente precisa pedir.
  diasDeAntecedencia: 3,

  // Aviso do topo. Deixe vazio ("") quando a loja for de verdade.
  avisoDemonstracao:
    "Demonstração: confeitaria fictícia, fotos feitas com IA. Não recebe pedidos.",

  autor: { nome: "Leandro Akira", link: "https://leandroakira.netlify.app" },
};
