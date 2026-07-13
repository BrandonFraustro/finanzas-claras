import { Response } from 'express';
import { transactionsService } from '../services/transactions.service';
import { AuthRequest } from '../middleware/auth';

export const transactionsController = {
  async getAll(req: AuthRequest, res: Response) {
    const filters = {
      startDate: req.query.startDate as string,
      endDate: req.query.endDate as string,
      category: req.query.category as string,
      type: req.query.type as 'income' | 'expense',
      status: req.query.status as string,
      search: req.query.search as string,
      page: req.query.page ? parseInt(req.query.page as string) : 1,
      limit: req.query.limit ? parseInt(req.query.limit as string) : 10,
    };

    const result = await transactionsService.getAll(req.userId!, filters);
    res.json(result);
  },

  async getById(req: AuthRequest, res: Response) {
    const transaction = await transactionsService.getById(req.params.id, req.userId!);
    res.json(transaction);
  },

  async create(req: AuthRequest, res: Response) {
    const transaction = await transactionsService.create(req.userId!, req.body);
    res.status(201).json(transaction);
  },

  async update(req: AuthRequest, res: Response) {
    const transaction = await transactionsService.update(req.params.id, req.userId!, req.body);
    res.json(transaction);
  },

  async delete(req: AuthRequest, res: Response) {
    const result = await transactionsService.delete(req.params.id, req.userId!);
    res.json(result);
  },

  async getMonthlyTotals(req: AuthRequest, res: Response) {
    const months = req.query.months ? parseInt(req.query.months as string) : 6;
    const result = await transactionsService.getMonthlyTotals(req.userId!, months);
    res.json(result);
  },

  async getCategoryDistribution(req: AuthRequest, res: Response) {
    const startDate = req.query.startDate as string;
    const endDate = req.query.endDate as string;
    const result = await transactionsService.getCategoryDistribution(req.userId!, startDate, endDate);
    res.json(result);
  },

  async getWeeklyExpenses(req: AuthRequest, res: Response) {
    const result = await transactionsService.getWeeklyExpenses(req.userId!);
    res.json(result);
  },

  async getMonthlyExpenses(req: AuthRequest, res: Response) {
    const result = await transactionsService.getMonthlyExpenses(req.userId!);
    res.json(result);
  },
};
