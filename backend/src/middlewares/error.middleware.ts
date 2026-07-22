import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { Prisma } from "@prisma/client";
import { AppError } from "@/utils/AppError";

// Middleware de erro deve ser o último `app.use()` registrado.
// Centraliza a formatação de erro para todas as rotas: cada
// controller/service pode simplesmente lançar (throw) e este middleware
// decide o status code e o formato da resposta.
export function errorMiddleware(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  if (err instanceof ZodError) {
    return res.status(422).json({
      message: "Dados inválidos.",
      errors: err.issues.map((i) => ({ field: i.path.join("."), message: i.message })),
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      return res.status(409).json({ message: "Registro já existe (violação de unicidade)." });
    }
    if (err.code === "P2025") {
      return res.status(404).json({ message: "Registro não encontrado." });
    }
  }

  console.error(err);
  return res.status(500).json({ message: "Erro interno do servidor." });
}

// Wrapper para rotas async: evita precisar de try/catch em todo controller.
export function asyncHandler(fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
