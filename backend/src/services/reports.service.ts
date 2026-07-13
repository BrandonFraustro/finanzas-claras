import { prisma } from '../config/database';

export const reportsService = {
  async getSummary(userId: string) {
    const now = new Date();
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const currentMonthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
    const previousMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const previousMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);

    const [currentExpenses, previousExpenses, currentIncome, totalBalance] = await Promise.all([
      prisma.transaction.aggregate({
        where: {
          userId,
          type: 'expense',
          date: { gte: currentMonthStart, lte: currentMonthEnd },
        },
        _sum: { amount: true },
      }),
      prisma.transaction.aggregate({
        where: {
          userId,
          type: 'expense',
          date: { gte: previousMonthStart, lte: previousMonthEnd },
        },
        _sum: { amount: true },
      }),
      prisma.transaction.aggregate({
        where: {
          userId,
          type: 'income',
          date: { gte: currentMonthStart, lte: currentMonthEnd },
        },
        _sum: { amount: true },
      }),
      prisma.transaction.aggregate({
        where: { userId },
        _sum: { amount: true },
      }),
    ]);

    const monthlyExpenses = Number(currentExpenses._sum.amount || 0);
    const prevMonthExpenses = Number(previousExpenses._sum.amount || 0);
    const monthlyIncome = Number(currentIncome._sum.amount || 0);
    const totalBalanceAmount = Number(totalBalance._sum.amount || 0);

    const expenseChange = prevMonthExpenses > 0
      ? ((monthlyExpenses - prevMonthExpenses) / prevMonthExpenses) * 100
      : 0;

    return {
      totalBalance: totalBalanceAmount,
      monthlyExpenses,
      monthlyIncome,
      savings: monthlyIncome - monthlyExpenses,
      previousMonthExpenses: prevMonthExpenses,
      expenseChange,
    };
  },

  async getMonthlyComparison(userId: string) {
    const now = new Date();
    const months = [];

    for (let i = 5; i >= 0; i--) {
      const startDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const endDate = new Date(now.getFullYear(), now.getMonth() - i + 1, 0, 23, 59, 59);

      const [income, expenses] = await Promise.all([
        prisma.transaction.aggregate({
          where: {
            userId,
            type: 'income',
            date: { gte: startDate, lte: endDate },
          },
          _sum: { amount: true },
        }),
        prisma.transaction.aggregate({
          where: {
            userId,
            type: 'expense',
            date: { gte: startDate, lte: endDate },
          },
          _sum: { amount: true },
        }),
      ]);

      months.push({
        month: startDate.toLocaleString('es', { month: 'short' }),
        income: Number(income._sum.amount || 0),
        expenses: Number(expenses._sum.amount || 0),
        savings: Number(income._sum.amount || 0) - Number(expenses._sum.amount || 0),
      });
    }

    return months;
  },

  async getDistribution(userId: string, startDate?: string, endDate?: string) {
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

    return {
      total: totalExpenses,
      categories: expenses.map((e) => ({
        category: e.category,
        amount: Number(e._sum.amount || 0),
        percentage: totalExpenses > 0 ? (Number(e._sum.amount || 0) / totalExpenses) * 100 : 0,
      })),
    };
  },

  async getTopCategories(userId: string, limit: number = 3) {
    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const expenses = await prisma.transaction.groupBy({
      by: ['category'],
      where: {
        userId,
        type: 'expense',
        date: { gte: startDate, lte: endDate },
      },
      _sum: { amount: true },
      orderBy: { _sum: { amount: 'desc' } },
      take: limit,
    });

    return expenses.map((e) => ({
      category: e.category,
      amount: Number(e._sum.amount || 0),
    }));
  },
};
