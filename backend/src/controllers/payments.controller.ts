import { Response } from 'express';
import { paymentsService } from '../services/payments.service';
import { AuthRequest } from '../middleware/auth';

export const paymentsController = {
  async getAll(req: AuthRequest, res: Response) {
    const payments = await paymentsService.getAll(req.userId!);
    res.json(payments);
  },

  async getUpcoming(req: AuthRequest, res: Response) {
    const payments = await paymentsService.getUpcoming(req.userId!);
    res.json(payments);
  },

  async getById(req: AuthRequest, res: Response) {
    const payment = await paymentsService.getById(req.params.id, req.userId!);
    res.json(payment);
  },

  async create(req: AuthRequest, res: Response) {
    const payment = await paymentsService.create(req.userId!, req.body);
    res.status(201).json(payment);
  },

  async update(req: AuthRequest, res: Response) {
    const payment = await paymentsService.update(req.params.id, req.userId!, req.body);
    res.json(payment);
  },

  async markAsPaid(req: AuthRequest, res: Response) {
    const payment = await paymentsService.markAsPaid(req.params.id, req.userId!);
    res.json(payment);
  },

  async delete(req: AuthRequest, res: Response) {
    const result = await paymentsService.delete(req.params.id, req.userId!);
    res.json(result);
  },

  async getMonthlySummary(req: AuthRequest, res: Response) {
    const summary = await paymentsService.getMonthlySummary(req.userId!);
    res.json(summary);
  },
};
