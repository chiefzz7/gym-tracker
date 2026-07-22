import { Router } from "express";
import { exercisesController } from "./exercises.controller";
import { validate } from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { asyncHandler } from "@/middlewares/error.middleware";
import { createExerciseSchema, updateExerciseSchema } from "./exercises.schema";

const router = Router();

router.use(authMiddleware);

router.get("/", asyncHandler(exercisesController.list));
router.get("/:id", asyncHandler(exercisesController.getById));
router.post("/", validate(createExerciseSchema), asyncHandler(exercisesController.create));
router.put("/:id", validate(updateExerciseSchema), asyncHandler(exercisesController.update));
router.delete("/:id", asyncHandler(exercisesController.remove));

export default router;
