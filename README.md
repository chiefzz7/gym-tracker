# Gym Tracker — Sistema de Gerenciamento de Treinos de Academia

> 🚀 **Quer só rodar o projeto?** Vá direto para [`COMO_RODAR.md`](./COMO_RODAR.md) — passo a passo completo, do zero.

Monorepo com **backend** (Node + Express + TypeScript + Prisma + PostgreSQL) e
**frontend** (React + Vite + TypeScript + TailwindCSS).

```
gym-tracker/
├── backend/     API REST, autenticação JWT, banco de dados
└── frontend/    SPA React (dashboard, fichas, biblioteca de exercícios...)
```

Cada pasta tem seu próprio `README.md` com instruções específicas de setup.
Veja `backend/README.md` e `frontend/README.md`.

## Por que essa arquitetura

**Monorepo com dois projetos independentes** (em vez de fullstack num único
`package.json`): backend e frontend têm ciclos de vida, deploy e dependências
diferentes (ex: o backend pode ir para um serviço Node e o frontend para um
CDN/estático). Mantê-los separados, mas no mesmo repositório, facilita
desenvolvimento local sem acoplar o build de um ao do outro.

**Backend organizado por módulos de domínio** (`src/modules/auth`,
`src/modules/exercises`, `src/modules/workoutSheets`...) em vez de por tipo de
arquivo (`controllers/`, `services/`, `routes/` soltos na raiz). Cada módulo
contém seu controller, service, rotas e schema de validação. Isso escala bem:
para adicionar uma feature nova, você cria uma pasta nova sem tocar nas
existentes, e cada módulo é fácil de entender isoladamente (baixo
acoplamento).

**Camadas dentro de cada módulo**: `routes → controller → service → prisma`.
- `routes`: só define endpoints e middlewares.
- `controller`: lê request, chama o service, formata a resposta HTTP.
- `service`: regra de negócio pura, não sabe o que é `req`/`res`. Isso permite
  testar a lógica sem subir um servidor HTTP.

**Prisma como ORM**: schema único e tipado (`prisma/schema.prisma`) gera
tipos TypeScript automaticamente, evitando divergência entre banco e código.

**Frontend por feature** dentro de `pages/`, com `components/ui` (componentes
"burros" reutilizáveis: Button, Card, Input...) separados de
`components/exercises` e `components/workouts` (componentes de domínio,
compostos a partir dos componentes de `ui`).

**Context API para autenticação** em vez de Redux: o estado de auth é
pequeno (usuário logado + token) e muda pouco, não justifica uma lib de
state management maior. Ficas de treino/exercícios usam `fetch` direto nas
páginas com hooks simples — dá para trocar por React Query depois sem
redesenhar nada, a camada `src/api/*` já isola essa troca.

## Modelagem do banco (resumo)

```
User 1───N WorkoutSheet 1───N WorkoutDay 1───N WorkoutExercise N───1 Exercise
                                                                        │
MuscleGroup 1──N Exercise (grupo principal)                            │
MuscleGroup N──N Exercise (músculos secundários, tabela implícita)     │
User 1───N TrainingHistory 1───N TrainingHistoryExercise ──────────────┘
```

Detalhes completos em `backend/prisma/schema.prisma` (com comentários).

## Ordem sugerida para rodar o projeto

1. `backend/`: configurar `.env`, subir Postgres, `prisma migrate dev`,
   `prisma db seed`, `npm run dev`.
2. `frontend/`: configurar `.env`, `npm run dev`.

Veja os dois READMEs internos para os comandos exatos.
