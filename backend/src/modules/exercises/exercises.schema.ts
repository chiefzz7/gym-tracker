import { z } from "zod";

export const createExerciseSchema = z.object({
  name: z.string().trim().min(2),
  description: z.string().trim().min(5),
  howTo: z.string().trim().min(5),
  imageUrl: z.string().url().optional().nullable(),
  videoUrl: z.string().url().optional().nullable(),
  primaryMuscleGroupId: z.string().uuid(),
  secondaryMuscleGroupIds: z.array(z.string().uuid()).default([]),
});

export const updateExerciseSchema = createExerciseSchema.partial();

export type CreateExerciseInput = z.infer<typeof createExerciseSchema>;
export type UpdateExerciseInput = z.infer<typeof updateExerciseSchema>;
