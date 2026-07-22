import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

// Recebe um schema Zod e devolve um middleware que valida req.body.
// Em caso de erro, o ZodError é propagado para o errorMiddleware (via
// asyncHandler ou pelo próprio Express, que captura throws síncronos).
export function validate(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    req.body = schema.parse(req.body);
    next();
  };
}
