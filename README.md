# Forminha: catálogo de confeitaria

**No ar:** https://forminha-six.vercel.app

Catálogo de uma confeitaria **fictícia**, com busca, filtro e pedido que vira uma mensagem de WhatsApp. É um projeto de demonstração: não recebe pedidos nem pagamentos.

Feito com Next.js, React e TypeScript, com apoio de inteligência artificial.

## Rodar no computador

Precisa do Node.js 22 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000. O site atualiza sozinho quando você salva um arquivo.

## O que trocar e onde

| Quero mudar | Arquivo |
| --- | --- |
| Nome, textos, WhatsApp e antecedência | `src/dados/loja.ts` |
| Produtos, preços e quantidade mínima | `src/dados/produtos.ts` |
| Cores e letras | começo de `src/app/globals.css` |
| Fotos | pasta `public/fotos` |

### Trocar um preço

Em `src/dados/produtos.ts`, ache o produto e mude `preco`. Use ponto nos centavos: `2.5` é R$ 2,50.

### Usar uma foto

1. Salve a foto em `public/fotos`, com nome sem espaço nem acento, como `brigadeiro.jpg`.
2. No produto, acrescente `foto: "/fotos/brigadeiro.jpg",`.

A foto entra no lugar do desenho na lista. A bandeja do topo continua com os desenhos.

### Ligar o WhatsApp

Em `src/dados/loja.ts`, preencha `whatsapp` com 55, DDD e número, só dígitos. Vazio, o site só mostra a mensagem.

## Usar com um cliente de verdade

- Deixe `avisoDemonstracao` vazio (`""`).
- Em `src/app/layout.tsx`, troque `index: false` por `index: true`, para aparecer no Google.
- Confira com o cliente preços, alérgenos, prazos e contatos.
- Em `src/lib/useSacola.ts`, troque o nome em `CHAVE`.
- Use uma hospedagem que permita uso comercial.

## Como o código está dividido

- `src/app/page.tsx`: a página, com a abertura e a bandeja.
- `src/componentes/Catalogo.tsx`: busca, filtro e lista.
- `src/componentes/Pedido.tsx`: a janela do pedido.
- `src/componentes/Ilustracao.tsx`: os desenhos dos doces.
- `src/lib/pedido.ts`: contas e mensagem do WhatsApp.

## Conferir antes de publicar

```bash
npm test
npm run lint
npm run build
```

## Fotos

As fotos desta demonstração foram feitas com IA. Os prompts estão em `PROMPTS-IMAGENS.md`. Em site de cliente, troque pelas fotos reais em `public/fotos`.
