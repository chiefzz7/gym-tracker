import { prisma } from "@/config/prisma";
import { AppError } from "@/utils/AppError";
import type { CreateHistoryInput } from "./history.schema";

const fullInclude = {
  workoutSheet: { select: { id: true, name: true } },
  workoutDay: { select: { id: true, label: true, weekday: true } },
  exercises: {
    include: {
      exercise: { select: { id: true, name: true } },
      sets: { orderBy: { setNumber: "asc" as const } },
    },
  },
};

export const historyService = {
  async list(userId: string) {
    return prisma.trainingHistory.findMany({
      where: { userId },
      include: fullInclude,
      orderBy: { performedAt: "desc" },
    });
  },

  async getById(id: string, userId: string) {
    const entry = await prisma.trainingHistory.findFirst({ where: { id, userId }, include: fullInclude });
    if (!entry) throw new AppError("Registro de treino não encontrado.", 404);
    return entry;
  },

  async create(userId: string, input: CreateHistoryInput) {
    return prisma.trainingHistory.create({
      data: {
        userId,
        workoutSheetId: input.workoutSheetId ?? null,
        workoutDayId: input.workoutDayId ?? null,
        performedAt: input.performedAt ?? new Date(),
        notes: input.notes ?? null,
        exercises: {
          create: input.exercises.map((ex) => ({
            exerciseId: ex.exerciseId,
            workoutExerciseId: ex.workoutExerciseId ?? null,
            notes: ex.notes ?? null,
            sets: { create: ex.sets },
          })),
        },
      },
      include: fullInclude,
    });
  },

  async remove(id: string, userId: string) {
    await this.getById(id, userId);
    await prisma.trainingHistory.delete({ where: { id } });
  },

  // Evolução de um exercício ao longo do tempo: carga máxima e volume total
  // (séries x reps x carga) por sessão, ordenado cronologicamente — dá para
  // plotar um gráfico simples de progresso de carga no frontend.
  async exerciseEvolution(userId: string, exerciseId: string) {
    const entries = await prisma.trainingHistoryExercise.findMany({
      where: { exerciseId, trainingHistory: { userId } },
      include: { sets: true, trainingHistory: { select: { performedAt: true } } },
      orderBy: { trainingHistory: { performedAt: "asc" } },
    });

    return entries.map((entry) => {
      const maxLoad = Math.max(0, ...entry.sets.map((s) => s.loadKg));
      const totalVolume = entry.sets.reduce((sum, s) => sum + s.reps * s.loadKg, 0);
      return {
        date: entry.trainingHistory.performedAt,
        maxLoadKg: maxLoad,
        totalVolumeKg: totalVolume,
        sets: entry.sets,
      };
    });
  },
};
