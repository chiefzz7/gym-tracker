# Como rodar o Gym Tracker — passo a passo

Guia único, do zero, para subir o backend e o frontend localmente.

## 0. Pré-requisitos

- **Node.js 18+** — verifique com `node -v`
- **PostgreSQL 14+** rodando localmente (ou Docker, veja a opção abaixo)
- **npm** (vem junto com o Node)

---

## 1. Suba o banco de dados PostgreSQL

Escolha uma das opções:

### Opção A — Docker (mais rápido)

```bash
docker run --name gym-tracker-db \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=gym_tracker \
  -p 5432:5432 \
  -d postgres:16
```

### Opção B — PostgreSQL já instalado na máquina

Crie o banco manualmente:

```bash
psql -U postgres -c "CREATE DATABASE gym_tracker;"
```

---

## 2. Configure e suba o backend

```bash
cd backend
cp .env.example .env
```

Abra o `.env` e confira/ajuste:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/gym_tracker?schema=public"
JWT_SECRET="troque-este-segredo-em-producao"
JWT_RESET_SECRET="troque-este-segredo-de-reset-em-producao"
FRONTEND_URL="http://localhost:5173"
```

> Se você usou a Opção A do Docker acima, o valor padrão de `DATABASE_URL`
> já funciona sem alterações.

Instale as dependências, crie as tabelas e popule o banco:

```bash
npm install
npx prisma migrate dev --name init
npm run db:seed
```

O comando `db:seed` cria os 11 grupos musculares, mais de 80 exercícios
(cada um já com um link de vídeo do YouTube pronto) e os 5 treinos prontos (Iniciante Full Body, Hipertrofia ABC, Push Pull Legs,
Upper Lower e Treino para emagrecimento).

Suba a API:

```bash
npm run dev
```

Backend disponível em **http://localhost:3333**. Teste rapidamente:

```bash
curl http://localhost:3333/health
# {"status":"ok"}
```

---

## 3. Configure e suba o frontend

Em **outro terminal**, sem fechar o backend:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend disponível em **http://localhost:5173**.

O `.env` do frontend já aponta por padrão para `http://localhost:3333/api`
— só precisa alterar se o backend estiver rodando em outra porta/host.

---

## 4. Use o sistema

1. Acesse **http://localhost:5173**
2. Clique em **Cadastre-se** e crie sua conta
3. Você cairá direto no **Painel**
4. Vá em **Treinos prontos** e clique em **Copiar** em algum treino (ex:
   "Hipertrofia ABC") para ter uma ficha editável — ou crie a sua do zero em
   **Minhas fichas → + Nova ficha**
5. Dentro da ficha, adicione dias da semana e exercícios (puxados da
   **Biblioteca de exercícios**, já populada pelo seed)
6. Em um dia com exercícios, clique em **Registrar execução** para lançar
   séries/reps/carga no histórico
7. Veja o resultado em **Histórico**, incluindo o gráfico de evolução de
   carga por exercício

---

## 5. Comandos úteis (backend)

| Comando | O que faz |
|---|---|
| `npm run dev` | Sobe a API com hot-reload |
| `npm run prisma:studio` | Abre o Prisma Studio (GUI para ver/editar dados do banco) |
| `npm run db:seed` | Roda o seed novamente (idempotente — não duplica registros) |
| `npm run build` && `npm start` | Build de produção e execução |

## 6. Problemas comuns

**`Error: P1001: Can't reach database server`**
O Postgres não está rodando ou a `DATABASE_URL` está errada. Confira se o
container Docker está de pé (`docker ps`) ou se o serviço local do Postgres
está ativo.

**Tela de login não conecta / erro de rede no frontend**
Confirme que o backend está rodando em `http://localhost:3333` e que o
`VITE_API_URL` no `.env` do frontend aponta para o endereço certo.

**Esqueci minha senha — não recebi e-mail**
Não há envio de e-mail configurado neste projeto (ver `backend/README.md`).
O link de redefinição aparece direto na tela, em modo desenvolvimento.

**Quero recomeçar o banco do zero**

```bash
cd backend
npx prisma migrate reset
npm run db:seed
```
