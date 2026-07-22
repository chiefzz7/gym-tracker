export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export type Objective = "HIPERTROFIA" | "EMAGRECIMENTO" | "FORCA" | "RESISTENCIA";
export type Level = "INICIANTE" | "INTERMEDIARIO" | "AVANCADO";
export type Weekday = "SEGUNDA" | "TERCA" | "QUARTA" | "QUINTA" | "SEXTA" | "SABADO" | "DOMINGO";

export const OBJECTIVE_LABELS: Record<Objective, string> = {
  HIPERTROFIA: "Hipertrofia",
  EMAGRECIMENTO: "Emagrecimento",
  FORCA: "Força",
  RESISTENCIA: "Resistência",
};

export const LEVEL_LABELS: Record<Level, string> = {
  INICIANTE: "Iniciante",
  INTERMEDIARIO: "Intermediário",
  AVANCADO: "Avançado",
};

export const WEEKDAY_LABELS: Record<Weekday, string> = {
  SEGUNDA: "Segunda-feira",
  TERCA: "Terça-feira",
  QUARTA: "Quarta-feira",
  QUINTA: "Quinta-feira",
  SEXTA: "Sexta-feira",
  SABADO: "Sábado",
  DOMINGO: "Domingo",
};

export const WEEKDAY_ORDER: Weekday[] = ["SEGUNDA", "TERCA", "QUARTA", "QUINTA", "SEXTA", "SABADO", "DOMINGO"];

export interface MuscleGroup {
  id: string;
  name: string;
  slug: string;
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  howTo: string;
  imageUrl?: string | null;
  videoUrl?: string | null;
  primaryMuscleGroupId: string;
  primaryMuscleGroup: MuscleGroup;
  secondaryMuscles: { muscleGroup: MuscleGroup }[];
}

export interface WorkoutExercise {
  id: string;
  order: number;
  sets: number;
  repsMin: number;
  repsMax: number;
  restSeconds: number;
  loadKg?: number | null;
  notes?: string | null;
  exerciseId: string;
  exercise: Exercise;
}

export interface WorkoutDay {
  id: string;
  weekday: Weekday;
  label: string;
  order: number;
  exercises: WorkoutExercise[];
}

export interface WorkoutSheet {
  id: string;
  name: string;
  objective: Objective;
  level: Level;
  isSystem: boolean;
  userId: string | null;
  originSheetId: string | null;
  days: WorkoutDay[];
  createdAt: string;
  updatedAt: string;
}

export interface SetLog {
  id: string;
  setNumber: number;
  reps: number;
  loadKg: number;
}

export interface TrainingHistoryExercise {
  id: string;
  exerciseId: string;
  exercise: { id: string; name: string };
  notes?: string | null;
  sets: SetLog[];
}

export interface TrainingHistory {
  id: string;
  performedAt: string;
  notes?: string | null;
  workoutSheet?: { id: string; name: string } | null;
  workoutDay?: { id: string; label: string; weekday: Weekday } | null;
  exercises: TrainingHistoryExercise[];
}
