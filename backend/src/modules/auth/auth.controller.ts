import { Request, Response } from "express";
import { authService } from "./auth.service";

export const authController = {
  async register(req: Request, res: Response) {
    const result = await authService.register(req.body);
    return res.status(201).json(result);
  },

  async login(req: Request, res: Response) {
    const result = await authService.login(req.body);
    return res.status(200).json(result);
  },

  // Logout é stateless (JWT): o front apenas descarta o token guardado.
  // Este endpoint existe por consistência de API e para permitir, no
  // futuro, invalidar tokens (ex: blacklist em Redis) sem mudar o contrato.
  async logout(_req: Request, res: Response) {
    return res.status(200).json({ message: "Logout realizado com sucesso." });
  },

  async me(req: Request, res: Response) {
    const user = await authService.me(req.userId!);
    return res.status(200).json(user);
  },

  async forgotPassword(req: Request, res: Response) {
    const result = await authService.forgotPassword(req.body);
    return res.status(200).json(result);
  },

  async resetPassword(req: Request, res: Response) {
    const result = await authService.resetPassword(req.body);
    return res.status(200).json(result);
  },
};
