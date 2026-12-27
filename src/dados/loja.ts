// Dados da loja. Troque aqui o nome, os textos e os contatos.

export const loja = {
  nome: "Forminha",
  chamada: "Monte a caixa da festa",
  apresentacao:
    "Toque nos docinhos, veja o preço na hora e mande o pedido pelo WhatsApp.",

  // Número com 55 + DDD, só dígitos. Exemplo: "5511900000000".
  // Vazio = modo demonstração: o site mostra a mensagem, mas não abre o WhatsApp.
  whatsapp: "",

  // Foto de fundo da tela inicial. Salve em public/fotos. Vazio = só as cores.
  fotoDeFundo: "",

  // Quantos dias antes o cliente precisa pedir.
  diasDeAntecedencia: 3,

  // Aviso do topo. Deixe vazio ("") quando a loja for de verdade.
  avisoDemonstracao:
    "Confeitaria fictícia. Este site é uma demonstração e não recebe pedidos.",

  autor: { nome: "Leandro Akira", link: "https://github.com/AkiraLeco" },
};
