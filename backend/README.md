# Gym Tracker — Backend

API REST em Node.js + Express + TypeScript + Prisma + PostgreSQL.

## Estrutura

```
src/
├── config/          # env, conexão com Prisma
├── middlewares/      # auth (JWT), validação (zod), tratamento de erros
├── modules/
│   ├── auth/          # registro, login, logout, "esqueci a senha"
│   ├── muscleGroups/   # listagem de grupos musculares
│   ├── exercises/     # biblioteca de exercícios (CRUD)
│   ├── workoutSheets/  # fichas de treino, dias, exercícios do treino, treinos prontos
│   └── history/       # histórico de treinos realizados + evolução de carga
├── routes/           # agregador de rotas (/api/...)
├── app.ts            # configuração do Express (middlewares globais)
└── server.ts          # ponto de entrada (sobe o servidor HTTP)
prisma/
├── schema.prisma      # modelagem do banco
└── seed.ts             # grupos musculares, exercícios e treinos prontos
```

Cada módulo segue o padrão `routes → controller → service → prisma`
(ver explicação completa no README raiz do projeto).

## Pré-requisitos

- Node.js 18+
- PostgreSQL 14+ rodando localmente (ou em um container)

## Como rodar

```bash
cd backend
cp .env.example .env      # ajuste DATABASE_URL e os segredos JWT
npm install
npx prisma migrate dev --name init   # cria as tabelas no banco
npm run db:seed                       # popula grupos musculares, exercícios e treinos prontos
npm run dev                            # sobe a API em http://localhost:3333
```

Se preferir subir um Postgres rápido via Docker:

```bash
docker run --name gym-tracker-db -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=gym_tracker -p 5432:5432 -d postgres:16
```

## Endpoints principais

Todas as rotas privadas exigem o header `Authorization: Bearer <token>`.

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/auth/register` | Cadastro de usuário |
| POST | `/api/auth/login` | Login (retorna JWT) |
| POST | `/api/auth/logout` | Logout (invalida no client) |
| GET  | `/api/auth/me` | Dados do usuário logado |
| POST | `/api/auth/forgot-password` | Gera link de recuperação de senha |
| POST | `/api/auth/reset-password` | Define nova senha a partir do token |
| GET  | `/api/muscle-groups` | Lista grupos musculares |
| GET/POST/PUT/DELETE | `/api/exercises` | Biblioteca de exercícios |
| GET  | `/api/workout-sheets` | Fichas do usuário logado |
| GET  | `/api/workout-sheets/system` | Treinos prontos (somente leitura) |
| POST | `/api/workout-sheets` | Cria ficha |
| POST | `/api/workout-sheets/:id/copy` | Copia ficha (própria ou pronta) para edição |
| POST | `/api/workout-sheets/:id/days` | Adiciona dia à ficha |
| POST | `/api/workout-sheets/:id/days/:dayId/exercises` | Adiciona exercício ao dia |
| GET/POST | `/api/history` | Histórico de treinos realizados |
| GET  | `/api/history/evolution/:exerciseId` | Evolução de carga de um exercício |

## Sobre o catálogo de exercícios

O seed popula mais de 80 exercícios cobrindo os 11 grupos musculares, com
nomes/descrições/execução em português. Cada exercício recebe automaticamente
um `videoUrl` apontando para uma busca do YouTube pelo nome do exercício
(já que não há uma base de vídeos verificados por exercício) — é esse link
que alimenta o botão "Ver vídeo" no frontend. Para usar um vídeo específico
em vez da busca genérica, basta editar o exercício (`PUT /exercises/:id`)
com a URL desejada em `videoUrl`.

## Sobre a recuperação de senha

Não há um provedor de e-mail configurado neste projeto. O endpoint
`/api/auth/forgot-password` gera e persiste um token de reset e devolve o
link pronto no campo `resetLinkDev` da resposta (apenas para desenvolvimento).
Em produção, troque esse `return` em `auth.service.ts` por um envio de
e-mail real (SES, SendGrid, Resend etc.) e pare de expor o token na resposta.
