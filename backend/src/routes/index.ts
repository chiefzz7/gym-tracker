import { Router } from "express";
import authRoutes from "@/modules/auth/auth.routes";
import muscleGroupsRoutes from "@/modules/muscleGroups/muscleGroups.routes";
import exercisesRoutes from "@/modules/exercises/exercises.routes";
import workoutSheetsRoutes from "@/modules/workoutSheets/workoutSheets.routes";
import historyRoutes from "@/modules/history/history.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/muscle-groups", muscleGroupsRoutes);
router.use("/exercises", exercisesRoutes);
router.use("/workout-sheets", workoutSheetsRoutes);
router.use("/history", historyRoutes);

export default router;
