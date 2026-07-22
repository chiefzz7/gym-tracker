# Gym Tracker — Frontend

SPA em React + Vite + TypeScript + TailwindCSS.

## Estrutura

```
src/
├── api/            camada HTTP (axios) — um arquivo por recurso da API
├── components/
│   ├── ui/           componentes reutilizáveis "burros" (Button, Input, Card, Modal, Badge...)
│   ├── layout/        AuthLayout (telas de login/cadastro) e DashboardLayout (sidebar + área logada)
│   ├── exercises/     componentes de domínio da biblioteca de exercícios
│   └── workouts/      componentes de domínio de fichas de treino
├── context/          AuthContext (sessão do usuário)
├── pages/            uma pasta por feature, com as telas propriamente ditas
├── routes/            ProtectedRoute (guarda de rotas privadas)
├── types/              tipos TypeScript espelhando os modelos do backend
├── App.tsx            definição de todas as rotas
└── main.tsx            ponto de entrada
```

## Identidade visual

Tema escuro "ferro fundido": grafite profundo como base (não preto puro),
acento em laranja "ember" para ações primárias e steel-blue para dados
secundários/gráficos. Tipografia `Oswald` (condensada, estilo placas de
academia) para títulos e `Inter` para o corpo do texto.

## Como rodar

```bash
cd frontend
cp .env.example .env      # ajuste VITE_API_URL se o backend não estiver em localhost:3333
npm install
npm run dev                # http://localhost:5173
```

Certifique-se de que o backend (`../backend`) já está rodando e com o seed
aplicado, para que a Biblioteca de Exercícios e os Treinos Prontos apareçam
populados.

## Fluxos principais

- **Login/Cadastro** (`/login`, `/cadastro`): autenticação via JWT, token
  salvo em `localStorage` e injetado automaticamente em toda requisição
  (`src/api/client.ts`).
- **Esqueci a senha** (`/esqueci-a-senha` → `/reset-password?token=...`):
  como não há provedor de e-mail configurado no backend, o link de reset é
  exibido diretamente na tela (apenas em desenvolvimento).
- **Painel** (`/`): resumo de fichas, dias de treino, treinos prontos e
  histórico recente.
- **Minhas fichas** (`/fichas`): CRUD de fichas próprias.
- **Detalhe da ficha** (`/fichas/:id`): adicionar dias, adicionar/editar/
  remover exercícios de cada dia, e registrar a execução de um treino
  (alimenta o histórico). Fichas do sistema (`isSystem`) são somente
  leitura — o botão "Copiar para editar" cria uma cópia editável.
- **Treinos prontos** (`/treinos-prontos`): lista os treinos do sistema.
- **Exercícios** (`/exercicios`): biblioteca de exercícios com busca, filtro
  por grupo muscular e CRUD.
- **Histórico** (`/historico`): treinos registrados e gráfico simples de
  evolução de carga máxima por exercício ao longo do tempo.
