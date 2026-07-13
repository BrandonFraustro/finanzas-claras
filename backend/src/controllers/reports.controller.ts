import { Response } from 'express';
import { reportsService } from '../services/reports.service';
import { AuthRequest } from '../middleware/auth';

export const reportsController = {
  async getSummary(req: AuthRequest, res: Response) {
    const summary = await reportsService.getSummary(req.userId!);
    res.json(summary);
  },

  async getMonthlyComparison(req: AuthRequest, res: Response) {
    const comparison = await reportsService.getMonthlyComparison(req.userId!);
    res.json(comparison);
  },

  async getDistribution(req: AuthRequest, res: Response) {
    const startDate = req.query.startDate as string;
    const endDate = req.query.endDate as string;
    const distribution = await reportsService.getDistribution(req.userId!, startDate, endDate);
    res.json(distribution);
  },

  async getTopCategories(req: AuthRequest, res: Response) {
    const limit = req.query.limit ? parseInt(req.query.limit as string) : 3;
    const categories = await reportsService.getTopCategories(req.userId!, limit);
    res.json(categories);
  },
};
