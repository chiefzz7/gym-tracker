import { api } from "./client";
import type { TrainingHistory } from "@/types";

export interface SetLogInput {
  setNumber: number;
  reps: number;
  loadKg: number;
}

export interface HistoryExerciseInput {
  exerciseId: string;
  workoutExerciseId?: string | null;
  notes?: string | null;
  sets: SetLogInput[];
}

export interface HistoryInput {
  workoutSheetId?: string | null;
  workoutDayId?: string | null;
  performedAt?: string;
  notes?: string | null;
  exercises: HistoryExerciseInput[];
}

export interface ExerciseEvolutionPoint {
  date: string;
  maxLoadKg: number;
  totalVolumeKg: number;
  sets: { setNumber: number; reps: number; loadKg: number }[];
}

export const historyApi = {
  list: () => api.get<TrainingHistory[]>("/history").then((r) => r.data),

  getById: (id: string) => api.get<TrainingHistory>(`/history/${id}`).then((r) => r.data),

  create: (data: HistoryInput) => api.post<TrainingHistory>("/history", data).then((r) => r.data),

  remove: (id: string) => api.delete(`/history/${id}`),

  evolution: (exerciseId: string) =>
    api.get<ExerciseEvolutionPoint[]>(`/history/evolution/${exerciseId}`).then((r) => r.data),
};
