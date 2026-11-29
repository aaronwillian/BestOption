# BestOption — Loja de eletrônicos usados

Loja virtual de eletrônicos seminovos, com catálogo público, carrinho, checkout e painel administrativo.

## Funcionalidades

- **Catálogo:** listagem de produtos com página de detalhes, condição do aparelho e imagens
- **Carrinho e checkout:** carrinho no navegador e finalização de pedido
- **Contas:** cadastro, login e área "Minha conta" com os pedidos do cliente
- **Painel administrativo:** cadastro de produtos e categorias, gestão de pedidos e histórico de status
- **Controle de acesso:** rotas de administração protegidas por papel (`ADMIN`)

## Tecnologias

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Prisma 7 · PostgreSQL · NextAuth · Zod · React Hook Form · Zustand

## Como rodar localmente

Pré-requisitos: Node.js 20+ e Docker.

```bash
# 1. Suba o PostgreSQL
docker compose up -d

# 2. Configure as variáveis de ambiente
cp .env.example .env   # ajuste DATABASE_URL e NEXTAUTH_SECRET

# 3. Instale as dependências e prepare o banco
npm install
npx prisma migrate dev
npx prisma db seed

# 4. Inicie o servidor
npm run dev
```

Acesse http://localhost:3000. O seed cria um usuário administrador **apenas para desenvolvimento** (veja `prisma/seed.ts`).
