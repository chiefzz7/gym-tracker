import { z } from "zod";

export const objectiveEnum = z.enum(["HIPERTROFIA", "EMAGRECIMENTO", "FORCA", "RESISTENCIA"]);
export const levelEnum = z.enum(["INICIANTE", "INTERMEDIARIO", "AVANCADO"]);
export const weekdayEnum = z.enum(["SEGUNDA", "TERCA", "QUARTA", "QUINTA", "SEXTA", "SABADO", "DOMINGO"]);

export const createSheetSchema = z.object({
  name: z.string().trim().min(2),
  objective: objectiveEnum,
  level: levelEnum,
});

export const updateSheetSchema = createSheetSchema.partial();

export const createDaySchema = z.object({
  weekday: weekdayEnum,
  label: z.string().trim().min(2),
  order: z.number().int().min(0).default(0),
});

export const updateDaySchema = createDaySchema.partial();

export const createWorkoutExerciseSchema = z.object({
  exerciseId: z.string().uuid(),
  order: z.number().int().min(0).default(0),
  sets: z.number().int().min(1),
  repsMin: z.number().int().min(1),
  repsMax: z.number().int().min(1),
  restSeconds: z.number().int().min(0),
  loadKg: z.number().min(0).optional().nullable(),
  notes: z.string().trim().optional().nullable(),
});

export const updateWorkoutExerciseSchema = createWorkoutExerciseSchema.partial();

export type CreateSheetInput = z.infer<typeof createSheetSchema>;
export type UpdateSheetInput = z.infer<typeof updateSheetSchema>;
export type CreateDayInput = z.infer<typeof createDaySchema>;
export type UpdateDayInput = z.infer<typeof updateDaySchema>;
export type CreateWorkoutExerciseInput = z.infer<typeof createWorkoutExerciseSchema>;
export type UpdateWorkoutExerciseInput = z.infer<typeof updateWorkoutExerciseSchema>;
