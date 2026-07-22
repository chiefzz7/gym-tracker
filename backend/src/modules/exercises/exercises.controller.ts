import { Request, Response } from "express";
import { exercisesService } from "./exercises.service";

export const exercisesController = {
  async list(req: Request, res: Response) {
    const { muscleGroupId, search } = req.query;
    const exercises = await exercisesService.list(
      muscleGroupId as string | undefined,
      search as string | undefined
    );
    return res.json(exercises);
  },

  async getById(req: Request, res: Response) {
    const exercise = await exercisesService.getById(req.params.id);
    return res.json(exercise);
  },

  async create(req: Request, res: Response) {
    const exercise = await exercisesService.create(req.body);
    return res.status(201).json(exercise);
  },

  async update(req: Request, res: Response) {
    const exercise = await exercisesService.update(req.params.id, req.body);
    return res.json(exercise);
  },

  async remove(req: Request, res: Response) {
    await exercisesService.remove(req.params.id);
    return res.status(204).send();
  },
};
