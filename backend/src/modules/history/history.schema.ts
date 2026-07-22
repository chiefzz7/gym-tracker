import { z } from "zod";

export const setLogSchema = z.object({
  setNumber: z.number().int().min(1),
  reps: z.number().int().min(0),
  loadKg: z.number().min(0),
});

export const historyExerciseSchema = z.object({
  exerciseId: z.string().uuid(),
  workoutExerciseId: z.string().uuid().optional().nullable(),
  notes: z.string().trim().optional().nullable(),
  sets: z.array(setLogSchema).min(1),
});

export const createHistorySchema = z.object({
  workoutSheetId: z.string().uuid().optional().nullable(),
  workoutDayId: z.string().uuid().optional().nullable(),
  performedAt: z.coerce.date().optional(),
  notes: z.string().trim().optional().nullable(),
  exercises: z.array(historyExerciseSchema).min(1),
});

export type CreateHistoryInput = z.infer<typeof createHistorySchema>;
