import { PrismaClient } from "@prisma/client";

// Singleton do Prisma Client. Em dev com hot-reload (tsx watch), criar uma
// nova instância a cada reload pode esgotar conexões do Postgres — por isso
// reaproveitamos a instância global quando ela já existe.
declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

export const prisma =
  global.__prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  global.__prisma = prisma;
}
