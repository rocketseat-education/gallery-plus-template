
# Gallery Plus

Uma galeria de imagens moderna construída com React, Vite e Fastify.

## Estrutura do Projeto

```
.
├── data/                # Base de dados local (db.json)
├── public/              # Arquivos públicos (imagens, favicon)
├── server/              # Backend Fastify (main.ts, models.ts, etc)
├── src/                 # Frontend React (componentes, estilos)
├── index.html           # HTML principal
├── package.json         # Dependências e scripts
└── ...
```

## Tecnologias Utilizadas

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Tailwind Variants](https://www.tailwind-variants.com/)
- [tw-animate-css](https://www.npmjs.com/package/tw-animate-css)
- [Fastify](https://fastify.dev/)
- [SWC](https://swc.rs/) (compilação rápida)
- [ESLint](https://eslint.org/) + [TypeScript ESLint](https://typescript-eslint.io/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
- [TanStack React Query](https://tanstack.com/query/latest)
- [Radix UI](https://www.radix-ui.com/)
- [React Router](https://reactrouter.com/)
- [Axios](https://axios-http.com/)
- [Classnames](https://www.npmjs.com/package/classnames)
- [Nuqs](https://nuqs.dev/)
- [Sonner](https://sonner.emilkowal.ski/)

## Uso de Variáveis de Ambiente

O projeto utiliza um arquivo `.env` na raiz para configurar variáveis de ambiente. Variáveis que precisam ser acessadas no frontend devem obrigatoriamente ter o prefixo `VITE_`. Por exemplo:

```env
VITE_API_URL=http://localhost:5799
VITE_IMAGES_URL=http://localhost:5799/images
```

Essas variáveis podem ser acessadas no código React via `import.meta.env.VITE_API_URL`.

> **Nota:** Após alterar o `.env`, reinicie o servidor de desenvolvimento para aplicar as mudanças.

## Instalação

1. Instale as dependências:

   ```sh
   pnpm install
   ```

2. Inicie o servidor backend:

   ```sh
   pnpm dev-server
   ```

3. Em outro terminal, inicie o frontend:

   ```sh
   pnpm dev
   ```

4. Acesse em [http://localhost:5173](http://localhost:5173)

5. (Opcional) Para testar o backend, importe a collection do Postman que está na raiz deste repositório (`Gallery+.postman_collection.json`).

## Scripts Disponíveis

- `pnpm dev` — Inicia o frontend em modo desenvolvimento
- `pnpm dev-server` — Inicia o backend Fastify em modo watch
- `pnpm run-server` — Executa o backend já buildado
- `pnpm build-server` — Builda apenas o backend
- `pnpm build` — Builda backend e frontend para produção
- `pnpm preview` — Sobe o frontend já buildado para preview
- `pnpm lint` — Executa o ESLint em todo o projeto

## Observações

- O backend utiliza o diretório `data/` para armazenar dados.
- As imagens públicas ficam em `public/images/`.
- O projeto utiliza ESLint e Tailwind CSS para padronização e estilos.
- Certifique-se de ter o [pnpm](https://pnpm.io/) instalado para gerenciar as dependências.
