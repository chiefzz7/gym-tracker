import { Request, Response, NextFunction } from "express";
import { verifyAuthToken } from "@/utils/jwt";
import { AppError } from "@/utils/AppError";

// Estende o tipo Request do Express para carregar o usuário autenticado.
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

// Middleware de proteção de rotas privadas: exige header
// `Authorization: Bearer <token>` com um JWT válido.
export function authMiddleware(req: Request, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AppError("Token de autenticação não informado.", 401);
  }

  const token = authHeader.replace("Bearer ", "");

  try {
    const payload = verifyAuthToken(token);
    req.userId = payload.sub;
    next();
  } catch {
    throw new AppError("Token de autenticação inválido ou expirado.", 401);
  }
}
