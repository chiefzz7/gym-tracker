import { Router } from "express";
import { prisma } from "@/config/prisma";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { asyncHandler } from "@/middlewares/error.middleware";

const router = Router();

// Listagem simples — usada para popular filtros e formulários no frontend
// (ex: select de grupo muscular ao cadastrar um exercício).
router.get(
  "/",
  authMiddleware,
  asyncHandler(async (_req, res) => {
    const groups = await prisma.muscleGroup.findMany({ orderBy: { name: "asc" } });
    return res.json(groups);
  })
);

export default router;
