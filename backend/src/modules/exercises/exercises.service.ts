import { prisma } from "@/config/prisma";
import { AppError } from "@/utils/AppError";
import type { CreateExerciseInput, UpdateExerciseInput } from "./exercises.schema";

const includeRelations = {
  primaryMuscleGroup: true,
  secondaryMuscles: { include: { muscleGroup: true } },
};

export const exercisesService = {
  async list(muscleGroupId?: string, search?: string) {
    return prisma.exercise.findMany({
      where: {
        ...(muscleGroupId ? { primaryMuscleGroupId: muscleGroupId } : {}),
        ...(search ? { name: { contains: search, mode: "insensitive" } } : {}),
      },
      include: includeRelations,
      orderBy: { name: "asc" },
    });
  },

  async getById(id: string) {
    const exercise = await prisma.exercise.findUnique({ where: { id }, include: includeRelations });
    if (!exercise) throw new AppError("Exercício não encontrado.", 404);
    return exercise;
  },

  async create(input: CreateExerciseInput) {
    const { secondaryMuscleGroupIds, ...data } = input;
    return prisma.exercise.create({
      data: {
        ...data,
        secondaryMuscles: {
          create: secondaryMuscleGroupIds.map((muscleGroupId) => ({ muscleGroupId })),
        },
      },
      include: includeRelations,
    });
  },

  async update(id: string, input: UpdateExerciseInput) {
    await this.getById(id);
    const { secondaryMuscleGroupIds, ...data } = input;

    return prisma.exercise.update({
      where: { id },
      data: {
        ...data,
        ...(secondaryMuscleGroupIds
          ? {
              secondaryMuscles: {
                deleteMany: {},
                create: secondaryMuscleGroupIds.map((muscleGroupId) => ({ muscleGroupId })),
              },
            }
          : {}),
      },
      include: includeRelations,
    });
  },

  async remove(id: string) {
    await this.getById(id);
    await prisma.exercise.delete({ where: { id } });
  },
};
