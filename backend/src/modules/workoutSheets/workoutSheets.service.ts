import { prisma } from "@/config/prisma";
import { AppError } from "@/utils/AppError";
import type {
  CreateSheetInput,
  UpdateSheetInput,
  CreateDayInput,
  UpdateDayInput,
  CreateWorkoutExerciseInput,
  UpdateWorkoutExerciseInput,
} from "./workoutSheets.schema";

const fullInclude = {
  days: {
    orderBy: { order: "asc" as const },
    include: {
      exercises: {
        orderBy: { order: "asc" as const },
        include: { exercise: { include: { primaryMuscleGroup: true } } },
      },
    },
  },
};

async function findAccessibleSheetOrThrow(id: string, userId: string) {
  const sheet = await prisma.workoutSheet.findUnique({ where: { id }, include: fullInclude });
  if (!sheet) throw new AppError("Ficha de treino não encontrada.", 404);
  if (!sheet.isSystem && sheet.userId !== userId) {
    throw new AppError("Você não tem acesso a esta ficha de treino.", 403);
  }
  return sheet;
}

async function findOwnedSheetOrThrow(id: string, userId: string) {
  const sheet = await prisma.workoutSheet.findUnique({ where: { id } });
  if (!sheet) throw new AppError("Ficha de treino não encontrada.", 404);
  if (sheet.isSystem) throw new AppError("Treinos prontos do sistema não podem ser editados diretamente. Copie o treino para editá-lo.", 403);
  if (sheet.userId !== userId) throw new AppError("Você não tem acesso a esta ficha de treino.", 403);
  return sheet;
}

export const workoutSheetsService = {
  // Fichas do próprio usuário.
  async listMine(userId: string) {
    return prisma.workoutSheet.findMany({
      where: { userId, isSystem: false },
      include: fullInclude,
      orderBy: { updatedAt: "desc" },
    });
  },

  // Treinos prontos do sistema (somente leitura para usuários comuns).
  async listSystem() {
    return prisma.workoutSheet.findMany({
      where: { isSystem: true },
      include: fullInclude,
      orderBy: { name: "asc" },
    });
  },

  async getById(id: string, userId: string) {
    return findAccessibleSheetOrThrow(id, userId);
  },

  async create(userId: string, input: CreateSheetInput) {
    return prisma.workoutSheet.create({
      data: { ...input, userId, isSystem: false },
      include: fullInclude,
    });
  },

  async update(id: string, userId: string, input: UpdateSheetInput) {
    await findOwnedSheetOrThrow(id, userId);
    return prisma.workoutSheet.update({ where: { id }, data: input, include: fullInclude });
  },

  async remove(id: string, userId: string) {
    await findOwnedSheetOrThrow(id, userId);
    await prisma.workoutSheet.delete({ where: { id } });
  },

  // Copia uma ficha acessível (própria ou pronta do sistema) para uma nova
  // ficha pertencente ao usuário, incluindo dias e exercícios. É assim que
  // um treino pronto "vira" um treino editável do usuário.
  async copy(id: string, userId: string) {
    const source = await findAccessibleSheetOrThrow(id, userId);

    return prisma.workoutSheet.create({
      data: {
        name: `${source.name} (cópia)`,
        objective: source.objective,
        level: source.level,
        userId,
        isSystem: false,
        originSheetId: source.id,
        days: {
          create: source.days.map((day) => ({
            weekday: day.weekday,
            label: day.label,
            order: day.order,
            exercises: {
              create: day.exercises.map((we) => ({
                exerciseId: we.exerciseId,
                order: we.order,
                sets: we.sets,
                repsMin: we.repsMin,
                repsMax: we.repsMax,
                restSeconds: we.restSeconds,
                loadKg: we.loadKg,
                notes: we.notes,
              })),
            },
          })),
        },
      },
      include: fullInclude,
    });
  },

  // --- Dias da ficha ---------------------------------------------------

  async addDay(sheetId: string, userId: string, input: CreateDayInput) {
    await findOwnedSheetOrThrow(sheetId, userId);
    return prisma.workoutDay.create({ data: { ...input, workoutSheetId: sheetId } });
  },

  async updateDay(sheetId: string, userId: string, dayId: string, input: UpdateDayInput) {
    await findOwnedSheetOrThrow(sheetId, userId);
    const day = await prisma.workoutDay.findFirst({ where: { id: dayId, workoutSheetId: sheetId } });
    if (!day) throw new AppError("Dia de treino não encontrado.", 404);
    return prisma.workoutDay.update({ where: { id: dayId }, data: input });
  },

  async removeDay(sheetId: string, userId: string, dayId: string) {
    await findOwnedSheetOrThrow(sheetId, userId);
    const day = await prisma.workoutDay.findFirst({ where: { id: dayId, workoutSheetId: sheetId } });
    if (!day) throw new AppError("Dia de treino não encontrado.", 404);
    await prisma.workoutDay.delete({ where: { id: dayId } });
  },

  // --- Exercícios dentro de um dia --------------------------------------

  async addExerciseToDay(sheetId: string, userId: string, dayId: string, input: CreateWorkoutExerciseInput) {
    await findOwnedSheetOrThrow(sheetId, userId);
    const day = await prisma.workoutDay.findFirst({ where: { id: dayId, workoutSheetId: sheetId } });
    if (!day) throw new AppError("Dia de treino não encontrado.", 404);

    return prisma.workoutExercise.create({
      data: { ...input, workoutDayId: dayId },
      include: { exercise: { include: { primaryMuscleGroup: true } } },
    });
  },

  async updateWorkoutExercise(
    sheetId: string,
    userId: string,
    dayId: string,
    workoutExerciseId: string,
    input: UpdateWorkoutExerciseInput
  ) {
    await findOwnedSheetOrThrow(sheetId, userId);
    const we = await prisma.workoutExercise.findFirst({ where: { id: workoutExerciseId, workoutDayId: dayId } });
    if (!we) throw new AppError("Exercício do treino não encontrado.", 404);

    return prisma.workoutExercise.update({
      where: { id: workoutExerciseId },
      data: input,
      include: { exercise: { include: { primaryMuscleGroup: true } } },
    });
  },

  async removeWorkoutExercise(sheetId: string, userId: string, dayId: string, workoutExerciseId: string) {
    await findOwnedSheetOrThrow(sheetId, userId);
    const we = await prisma.workoutExercise.findFirst({ where: { id: workoutExerciseId, workoutDayId: dayId } });
    if (!we) throw new AppError("Exercício do treino não encontrado.", 404);
    await prisma.workoutExercise.delete({ where: { id: workoutExerciseId } });
  },
};
