import { Request, Response, Router } from "express";
import { historyService } from "./history.service";
import { validate } from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { asyncHandler } from "@/middlewares/error.middleware";
import { createHistorySchema } from "./history.schema";

export const historyController = {
  async list(req: Request, res: Response) {
    const entries = await historyService.list(req.userId!);
    return res.json(entries);
  },

  async getById(req: Request, res: Response) {
    const entry = await historyService.getById(req.params.id, req.userId!);
    return res.json(entry);
  },

  async create(req: Request, res: Response) {
    const entry = await historyService.create(req.userId!, req.body);
    return res.status(201).json(entry);
  },

  async remove(req: Request, res: Response) {
    await historyService.remove(req.params.id, req.userId!);
    return res.status(204).send();
  },

  async evolution(req: Request, res: Response) {
    const data = await historyService.exerciseEvolution(req.userId!, req.params.exerciseId);
    return res.json(data);
  },
};

const router = Router();
router.use(authMiddleware);

router.get("/", asyncHandler(historyController.list));
router.post("/", validate(createHistorySchema), asyncHandler(historyController.create));
router.get("/evolution/:exerciseId", asyncHandler(historyController.evolution));
router.get("/:id", asyncHandler(historyController.getById));
router.delete("/:id", asyncHandler(historyController.remove));

export default router;
