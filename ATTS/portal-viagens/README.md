# ViajaMais - Portal de Viagens

Portal de viagens desenvolvido com **Next.js (App Router)**, **TypeScript** e **CSS Modules**.

## Funcionalidades

- Página inicial (`/`) com apresentação do portal e link para a listagem de destinos
- Página `/destinos` exibindo 6 destinos turísticos com `CardDestino` e `.map()`
- Rota dinâmica `/destinos/[id]` com detalhes de cada destino
- Componente `Layout` reutilizado em todas as páginas com cabeçalho, navegação via `next/link` e rodapé
- Estilização encapsulada com CSS Modules

## Como executar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.
