import { Response } from 'express';
import { budgetsService } from '../services/budgets.service';
import { AuthRequest } from '../middleware/auth';

export const budgetsController = {
  async getAll(req: AuthRequest, res: Response) {
    const month = req.query.month ? parseInt(req.query.month as string) : new Date().getMonth() + 1;
    const year = req.query.year ? parseInt(req.query.year as string) : new Date().getFullYear();

    const budgets = await budgetsService.getAll(req.userId!, month, year);
    res.json(budgets);
  },

  async create(req: AuthRequest, res: Response) {
    const budget = await budgetsService.create(req.userId!, req.body);
    res.status(201).json(budget);
  },

  async delete(req: AuthRequest, res: Response) {
    const result = await budgetsService.delete(req.params.id, req.userId!);
    res.json(result);
  },
};
