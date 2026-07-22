import { Router } from "express";
import { workoutSheetsController } from "./workoutSheets.controller";
import { validate } from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { asyncHandler } from "@/middlewares/error.middleware";
import {
  createSheetSchema,
  updateSheetSchema,
  createDaySchema,
  updateDaySchema,
  createWorkoutExerciseSchema,
  updateWorkoutExerciseSchema,
} from "./workoutSheets.schema";

const router = Router();

router.use(authMiddleware);

// Treinos prontos do sistema (somente leitura) — rota específica antes de "/:id".
router.get("/system", asyncHandler(workoutSheetsController.listSystem));

// Fichas do usuário logado
router.get("/", asyncHandler(workoutSheetsController.listMine));
router.post("/", validate(createSheetSchema), asyncHandler(workoutSheetsController.create));
router.get("/:id", asyncHandler(workoutSheetsController.getById));
router.put("/:id", validate(updateSheetSchema), asyncHandler(workoutSheetsController.update));
router.delete("/:id", asyncHandler(workoutSheetsController.remove));

// Copiar uma ficha (própria ou pronta do sistema) para uma nova ficha editável
router.post("/:id/copy", asyncHandler(workoutSheetsController.copy));

// Dias da ficha
router.post("/:id/days", validate(createDaySchema), asyncHandler(workoutSheetsController.addDay));
router.put("/:id/days/:dayId", validate(updateDaySchema), asyncHandler(workoutSheetsController.updateDay));
router.delete("/:id/days/:dayId", asyncHandler(workoutSheetsController.removeDay));

// Exercícios dentro de um dia
router.post(
  "/:id/days/:dayId/exercises",
  validate(createWorkoutExerciseSchema),
  asyncHandler(workoutSheetsController.addExercise)
);
router.put(
  "/:id/days/:dayId/exercises/:weId",
  validate(updateWorkoutExerciseSchema),
  asyncHandler(workoutSheetsController.updateExercise)
);
router.delete("/:id/days/:dayId/exercises/:weId", asyncHandler(workoutSheetsController.removeExercise));

export default router;
