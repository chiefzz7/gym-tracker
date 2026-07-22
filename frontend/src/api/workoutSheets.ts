import { api } from "./client";
import type { Objective, Level, Weekday, WorkoutSheet, WorkoutDay, WorkoutExercise } from "@/types";

export interface SheetInput {
  name: string;
  objective: Objective;
  level: Level;
}

export interface DayInput {
  weekday: Weekday;
  label: string;
  order?: number;
}

export interface WorkoutExerciseInput {
  exerciseId: string;
  order?: number;
  sets: number;
  repsMin: number;
  repsMax: number;
  restSeconds: number;
  loadKg?: number | null;
  notes?: string | null;
}

export const workoutSheetsApi = {
  listMine: () => api.get<WorkoutSheet[]>("/workout-sheets").then((r) => r.data),

  listSystem: () => api.get<WorkoutSheet[]>("/workout-sheets/system").then((r) => r.data),

  getById: (id: string) => api.get<WorkoutSheet>(`/workout-sheets/${id}`).then((r) => r.data),

  create: (data: SheetInput) => api.post<WorkoutSheet>("/workout-sheets", data).then((r) => r.data),

  update: (id: string, data: Partial<SheetInput>) =>
    api.put<WorkoutSheet>(`/workout-sheets/${id}`, data).then((r) => r.data),

  remove: (id: string) => api.delete(`/workout-sheets/${id}`),

  copy: (id: string) => api.post<WorkoutSheet>(`/workout-sheets/${id}/copy`).then((r) => r.data),

  addDay: (sheetId: string, data: DayInput) =>
    api.post<WorkoutDay>(`/workout-sheets/${sheetId}/days`, data).then((r) => r.data),

  updateDay: (sheetId: string, dayId: string, data: Partial<DayInput>) =>
    api.put<WorkoutDay>(`/workout-sheets/${sheetId}/days/${dayId}`, data).then((r) => r.data),

  removeDay: (sheetId: string, dayId: string) => api.delete(`/workout-sheets/${sheetId}/days/${dayId}`),

  addExercise: (sheetId: string, dayId: string, data: WorkoutExerciseInput) =>
    api
      .post<WorkoutExercise>(`/workout-sheets/${sheetId}/days/${dayId}/exercises`, data)
      .then((r) => r.data),

  updateExercise: (sheetId: string, dayId: string, weId: string, data: Partial<WorkoutExerciseInput>) =>
    api
      .put<WorkoutExercise>(`/workout-sheets/${sheetId}/days/${dayId}/exercises/${weId}`, data)
      .then((r) => r.data),

  removeExercise: (sheetId: string, dayId: string, weId: string) =>
    api.delete(`/workout-sheets/${sheetId}/days/${dayId}/exercises/${weId}`),
};
