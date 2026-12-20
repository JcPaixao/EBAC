# Catálogo de Livros (React + TypeScript)

Aplicação desenvolvida em **React + TypeScript + Vite** que consome uma API REST real via [crudcrud.com](https://crudcrud.com/) utilizando `axios`.

## Funcionalidades

- **Listagem (`GET`)**: busca os livros da API com `useEffect` no componente `BookList`
- **Cadastro (`POST`)**: adiciona novos livros (título, autor e status `"Lido"` / `"Não lido"`) pelo componente `BookForm`
- **Atualização de status (`PUT`)**: alterna o status entre `"Lido"` e `"Não lido"` pelo componente `BookItem`
- **Remoção (`DELETE`)**: exclui um livro da API pelo componente `BookItem`
- **Tipagem completa em TypeScript**: interfaces/types para o livro (`Book`, `BookStatus`, `NewBook`), estado de formulário (`BookFormState`), props dos componentes e eventos (`ChangeEvent`, `FormEvent`)
- **Tratamento de erros**: todas as requisições usam `try/catch` com feedback visual na interface

## Estrutura de pastas

```text
src/
├── components/
│   ├── BookForm.tsx    # Formulário de cadastro (POST)
│   ├── BookItem.tsx    # Card de livro com atualização (PUT) e remoção (DELETE)
│   └── BookList.tsx    # Listagem e busca inicial via useEffect (GET)
├── services/
│   └── bookApi.ts      # Cliente Axios e funções tipadas para a API crudcrud.com
├── types/
│   └── book.ts         # Interfaces e types do domínio e das props
├── App.css
├── App.tsx
├── index.css
└── main.tsx
```

## Como executar localmente

O projeto funciona **imediatamente** mesmo sem configurar uma API externa (com fallback automático em `localStorage` caso o `crudcrud.com` esteja indisponível).

1. Instale as dependências e inicie o servidor:
   ```bash
   npm install
   npm run dev
   ```

### Conectando a uma API REST externa (crudcrud.com ou MockAPI)

1. Copie o arquivo `.env.example` para `.env`:
   ```bash
   cp .env.example .env
   ```
2. Edite o `.env` com a URL do seu endpoint:
   ```env
   VITE_CRUDCRUD_API_URL=https://crudcrud.com/api/<SEU_ID>/livros
   ```
   *(Ou use uma URL equivalente do [MockAPI](https://mockapi.io/), já que o serviço normaliza automaticamente `id` e `_id`.)*
3. Reinicie o servidor de desenvolvimento (`npm run dev`).

> **Observação:** URLs gratuitas do `crudcrud.com` expiram após 24 horas ou 100 requisições (e podem ficar temporariamente fora do ar). Sem `.env` configurado, o catálogo continua operando normalmente em modo local com os mesmos fluxos de listagem, criação, atualização de status e remoção.

## Scripts disponíveis

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: executa a checagem de tipos (`tsc -b`) e gera o build de produção
- `npm run preview`: pré-visualiza o build de produção
- `npm run lint`: executa o linter (`oxlint`)
