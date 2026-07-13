import { prisma } from '../config/database';
import { CreateTransactionDto, UpdateTransactionDto, TransactionFilters } from '../types';
import { NotFoundError } from '../utils/errors';

export const transactionsService = {
  async getAll(userId: string, filters: TransactionFilters) {
    const { startDate, endDate, category, type, status, search, page = 1, limit = 10 } = filters;

    const where: any = { userId };

    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = new Date(startDate);
      if (endDate) where.date.lte = new Date(endDate);
    }

    if (category) where.category = category;
    if (type) where.type = type;
    if (status) where.status = status;

    if (search) {
      where.OR = [
        { description: { contains: search, mode: 'insensitive' } },
        { category: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [transactions, total] = await Promise.all([
      prisma.transaction.findMany({
        where,
        orderBy: { date: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.transaction.count({ where }),
    ]);

    return {
      transactions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  },

  async getById(id: string, userId: string) {
    const transaction = await prisma.transaction.findFirst({
      where: { id, userId },
    });

    if (!transaction) {
      throw new NotFoundError('Transaccion no encontrada');
    }

    return transaction;
  },

  async create(userId: string, data: CreateTransactionDto) {
    const transaction = await prisma.transaction.create({
      data: {
        ...data,
        amount: data.amount,
        date: new Date(data.date),
        userId,
      },
    });

    return transaction;
  },

  async update(id: string, userId: string, data: UpdateTransactionDto) {
    const existing = await prisma.transaction.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      throw new NotFoundError('Transaccion no encontrada');
    }

    const updateData: any = { ...data };
    if (data.date) updateData.date = new Date(data.date);
    if (data.amount) updateData.amount = data.amount;

    const transaction = await prisma.transaction.update({
      where: { id },
      data: updateData,
    });

    return transaction;
  },

  async delete(id: string, userId: string) {
    const existing = await prisma.transaction.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      throw new NotFoundError('Transaccion no encontrada');
    }

    await prisma.transaction.delete({
      where: { id },
    });

    return { message: 'Transaccion eliminada correctamente' };
  },

  async getMonthlyTotals(userId: string, months: number = 6) {
    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth() - (months - 1), 1);
    const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const grouped = await prisma.transaction.groupBy({
      by: ['type'],
      where: {
        userId,
        date: { gte: startDate, lte: endDate },
      },
      _sum: { amount: true },
      _count: true,
    });

    const totalsByType: Record<string, number> = {};
    for (const g of grouped) {
      totalsByType[g.type] = Number(g._sum.amount || 0);
    }

    const monthlyAgg = await prisma.transaction.groupBy({
      by: ['type'],
      where: {
        userId,
        date: { gte: startDate, lte: endDate },
      },
      _sum: { amount: true },
    });

    const typeTotals: Record<string, number> = {};
    for (const item of monthlyAgg) {
      typeTotals[item.type] = Number(item._sum.amount || 0);
    }

    const results = [];
    for (let i = months - 1; i >= 0; i--) {
      const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0, 23, 59, 59);

      const [income, expenses] = await Promise.all([
        prisma.transaction.aggregate({
          where: {
            userId,
            type: 'income',
            date: { gte: monthStart, lte: monthEnd },
          },
          _sum: { amount: true },
        }),
        prisma.transaction.aggregate({
          where: {
            userId,
            type: 'expense',
            date: { gte: monthStart, lte: monthEnd },
          },
          _sum: { amount: true },
        }),
      ]);

      const incomeVal = Number(income._sum.amount || 0);
      const expenseVal = Number(expenses._sum.amount || 0);

      results.push({
        month: monthStart.toLocaleString('es', { month: 'short' }),
        income: incomeVal,
        expenses: expenseVal,
        savings: incomeVal - expenseVal,
      });
    }

    return results;
  },

  async getWeeklyExpenses(userId: string) {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay() + 1);
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    const grouped = await prisma.transaction.groupBy({
      by: ['date'],
      where: {
        userId,
        type: 'expense',
        date: { gte: startOfWeek, lte: endOfWeek },
      },
      _sum: { amount: true },
    });

    const dayTotals: Record<number, number> = {};
    for (const item of grouped) {
      const day = new Date(item.date).getDay();
      dayTotals[day] = (dayTotals[day] || 0) + Number(item._sum.amount || 0);
    }

    const dayNames = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
    const results: { name: string; amount: number }[] = [];

    for (let i = 0; i < 7; i++) {
      const dayDate = new Date(startOfWeek);
      dayDate.setDate(startOfWeek.getDate() + i);
      const dayOfWeek = dayDate.getDay();

      results.push({
        name: dayNames[dayOfWeek],
        amount: dayTotals[dayOfWeek] || 0,
      });
    }

    return results;
  },

  async getMonthlyExpenses(userId: string) {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const grouped = await prisma.transaction.groupBy({
      by: ['date'],
      where: {
        userId,
        type: 'expense',
        date: { gte: startOfMonth, lte: endOfMonth },
      },
      _sum: { amount: true },
    });

    const dayAmounts: number[] = grouped.map((item) => ({
      day: new Date(item.date).getDate(),
      amount: Number(item._sum.amount || 0),
    })) as any;

    const weekTotals: number[] = [0, 0, 0, 0];
    for (const item of grouped) {
      const day = new Date(item.date).getDate();
      const weekIndex = Math.min(Math.floor((day - 1) / 7), 3);
      weekTotals[weekIndex] += Number(item._sum.amount || 0);
    }

    return weekTotals.map((amount, i) => ({
      name: `Sem ${i + 1}`,
      amount,
    }));
  },

  async getCategoryDistribution(userId: string, startDate?: string, endDate?: string) {
    const where: any = { userId, type: 'expense' };

    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = new Date(startDate);
      if (endDate) where.date.lte = new Date(endDate);
    }

    const expenses = await prisma.transaction.groupBy({
      by: ['category'],
      where,
      _sum: { amount: true },
      orderBy: { _sum: { amount: 'desc' } },
    });

    const totalExpenses = expenses.reduce((sum, e) => sum + Number(e._sum.amount || 0), 0);

    return expenses.map((e) => ({
      category: e.category,
      amount: Number(e._sum.amount || 0),
      percentage: totalExpenses > 0 ? (Number(e._sum.amount || 0) / totalExpenses) * 100 : 0,
    }));
  },
};
