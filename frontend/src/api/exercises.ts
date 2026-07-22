import { api } from "./client";
import type { Exercise, MuscleGroup } from "@/types";

export const muscleGroupsApi = {
  list: () => api.get<MuscleGroup[]>("/muscle-groups").then((r) => r.data),
};

export interface ExerciseInput {
  name: string;
  description: string;
  howTo: string;
  imageUrl?: string | null;
  videoUrl?: string | null;
  primaryMuscleGroupId: string;
  secondaryMuscleGroupIds: string[];
}

export const exercisesApi = {
  list: (params?: { muscleGroupId?: string; search?: string }) =>
    api.get<Exercise[]>("/exercises", { params }).then((r) => r.data),

  getById: (id: string) => api.get<Exercise>(`/exercises/${id}`).then((r) => r.data),

  create: (data: ExerciseInput) => api.post<Exercise>("/exercises", data).then((r) => r.data),

  update: (id: string, data: Partial<ExerciseInput>) =>
    api.put<Exercise>(`/exercises/${id}`, data).then((r) => r.data),

  remove: (id: string) => api.delete(`/exercises/${id}`),
};
