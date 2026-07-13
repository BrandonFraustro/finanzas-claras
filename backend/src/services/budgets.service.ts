import { prisma } from '../config/database';
import { CreateBudgetDto } from '../types';
import { NotFoundError } from '../utils/errors';

export const budgetsService = {
  async getAll(userId: string, month: number, year: number) {
    const budgets = await prisma.budget.findMany({
      where: { userId, month, year },
      orderBy: { category: 'asc' },
    });

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    const spentByCategory = await prisma.transaction.groupBy({
      by: ['category'],
      where: {
        userId,
        type: 'expense',
        date: { gte: startDate, lte: endDate },
      },
      _sum: { amount: true },
    });

    const spentMap: Record<string, number> = {};
    for (const item of spentByCategory) {
      spentMap[item.category] = Number(item._sum.amount || 0);
    }

    return budgets.map((budget) => {
      const spent = spentMap[budget.category] || 0;
      return {
        ...budget,
        spent,
        remaining: Number(budget.amount) - spent,
        percentage: Number(budget.amount) > 0
          ? (spent / Number(budget.amount)) * 100
          : 0,
      };
    });
  },

  async create(userId: string, data: CreateBudgetDto) {
    const existing = await prisma.budget.findFirst({
      where: {
        userId,
        category: data.category,
        month: data.month,
        year: data.year,
      },
    });

    if (existing) {
      const updated = await prisma.budget.update({
        where: { id: existing.id },
        data: { amount: data.amount },
      });
      return updated;
    }

    const budget = await prisma.budget.create({
      data: {
        ...data,
        userId,
      },
    });

    return budget;
  },

  async delete(id: string, userId: string) {
    const existing = await prisma.budget.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      throw new NotFoundError('Presupuesto no encontrado');
    }

    await prisma.budget.delete({
      where: { id },
    });

    return { message: 'Presupuesto eliminado correctamente' };
  },
};
