import { Request, Response } from "express";
import { workoutSheetsService } from "./workoutSheets.service";

export const workoutSheetsController = {
  async listMine(req: Request, res: Response) {
    const sheets = await workoutSheetsService.listMine(req.userId!);
    return res.json(sheets);
  },

  async listSystem(_req: Request, res: Response) {
    const sheets = await workoutSheetsService.listSystem();
    return res.json(sheets);
  },

  async getById(req: Request, res: Response) {
    const sheet = await workoutSheetsService.getById(req.params.id, req.userId!);
    return res.json(sheet);
  },

  async create(req: Request, res: Response) {
    const sheet = await workoutSheetsService.create(req.userId!, req.body);
    return res.status(201).json(sheet);
  },

  async update(req: Request, res: Response) {
    const sheet = await workoutSheetsService.update(req.params.id, req.userId!, req.body);
    return res.json(sheet);
  },

  async remove(req: Request, res: Response) {
    await workoutSheetsService.remove(req.params.id, req.userId!);
    return res.status(204).send();
  },

  async copy(req: Request, res: Response) {
    const sheet = await workoutSheetsService.copy(req.params.id, req.userId!);
    return res.status(201).json(sheet);
  },

  async addDay(req: Request, res: Response) {
    const day = await workoutSheetsService.addDay(req.params.id, req.userId!, req.body);
    return res.status(201).json(day);
  },

  async updateDay(req: Request, res: Response) {
    const day = await workoutSheetsService.updateDay(req.params.id, req.userId!, req.params.dayId, req.body);
    return res.json(day);
  },

  async removeDay(req: Request, res: Response) {
    await workoutSheetsService.removeDay(req.params.id, req.userId!, req.params.dayId);
    return res.status(204).send();
  },

  async addExercise(req: Request, res: Response) {
    const we = await workoutSheetsService.addExerciseToDay(req.params.id, req.userId!, req.params.dayId, req.body);
    return res.status(201).json(we);
  },

  async updateExercise(req: Request, res: Response) {
    const we = await workoutSheetsService.updateWorkoutExercise(
      req.params.id,
      req.userId!,
      req.params.dayId,
      req.params.weId,
      req.body
    );
    return res.json(we);
  },

  async removeExercise(req: Request, res: Response) {
    await workoutSheetsService.removeWorkoutExercise(req.params.id, req.userId!, req.params.dayId, req.params.weId);
    return res.status(204).send();
  },
};
