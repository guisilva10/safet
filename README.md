# Safety

Um projeto moderno de autenticação e gerenciamento de usuários construído com as tecnologias mais recentes do ecossistema Web.

## 🚀 Tecnologias

Este projeto utiliza:

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Autenticação**: [Better Auth](https://www.better-auth.com/)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Banco de Dados**: PostgreSQL (Neon)
- **Criptografia**: [Argon2](https://github.com/napi-rs/node-rs/tree/main/packages/argon2) via `@node-rs/argon2`
- **Estilização**: Tailwind CSS & Shadcn UI
- **Formulários**: React Hook Form & Zod
- **Gerenciamento de Estado**: TanStack Query (React Query)

## ✨ Funcionalidades

- [x] **Autenticação Completa**: Cadastro e Login via Email/Senha.
- [x] **Segurança Avançada**: Senhas criptografadas com Argon2id.
- [x] **Rotas Protegidas**: Middleware de proxy para proteção de rotas privadas.
- [x] **Sessões Persistentes**: Gerenciamento de sessões via cookies com Better Auth.
- [x] **Interface Responsiva**: Design moderno e dark mode nativo.

## 🛠️ Configuração

1. **Instale as dependências**:

   ```bash
   pnpm install
   ```

2. **Configure as variáveis de ambiente**:
   Crie um arquivo `.env` na raiz do projeto com as seguintes chaves:

   ```env
   DATABASE_URL="sua_url_do_postgresql"
   BETTER_AUTH_SECRET="seu_secret"
   BETTER_AUTH_URL="http://localhost:3000"
   SESSION_COOKIE_NAME="safet-session"
   ```

3. **Sincronize o banco de dados**:

   ```bash
   npx prisma db push
   ```

4. **Inicie o servidor de desenvolvimento**:
   ```bash
   pnpm dev
   ```

## 📂 Estrutura do Projeto

- `src/app`: Rotas e páginas da aplicação.
- `src/features`: Lógica de negócio organizada por funcionalidades (ex: `auth`).
- `src/lib`: Configurações de bibliotecas (Better Auth, Prisma Client).
- `src/services`: Serviços de infraestrutura (Banco de dados).
- `prisma`: Schema e migrações do banco de dados.

---
