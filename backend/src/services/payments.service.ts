import { prisma } from '../config/database';
import { CreatePaymentDto, UpdatePaymentDto } from '../types';
import { NotFoundError } from '../utils/errors';

export const paymentsService = {
  async getAll(userId: string) {
    return prisma.payment.findMany({
      where: { userId },
      orderBy: { dueDate: 'asc' },
    });
  },

  async getUpcoming(userId: string) {
    const now = new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    return prisma.payment.findMany({
      where: {
        userId,
        dueDate: { gte: now, lte: thirtyDaysFromNow },
        status: { in: ['pending', 'upcoming'] },
      },
      orderBy: { dueDate: 'asc' },
    });
  },

  async getById(id: string, userId: string) {
    const payment = await prisma.payment.findFirst({
      where: { id, userId },
    });

    if (!payment) {
      throw new NotFoundError('Pago no encontrado');
    }

    return payment;
  },

  async create(userId: string, data: CreatePaymentDto) {
    return prisma.payment.create({
      data: {
        ...data,
        dueDate: new Date(data.dueDate),
        userId,
      },
    });
  },

  async update(id: string, userId: string, data: UpdatePaymentDto) {
    const existing = await prisma.payment.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      throw new NotFoundError('Pago no encontrado');
    }

    const updateData: any = { ...data };
    if (data.dueDate) updateData.dueDate = new Date(data.dueDate);

    return prisma.payment.update({
      where: { id },
      data: updateData,
    });
  },

  async markAsPaid(id: string, userId: string) {
    const existing = await prisma.payment.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      throw new NotFoundError('Pago no encontrado');
    }

    return prisma.payment.update({
      where: { id },
      data: { status: 'paid' },
    });
  },

  async delete(id: string, userId: string) {
    const existing = await prisma.payment.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      throw new NotFoundError('Pago no encontrado');
    }

    await prisma.payment.delete({
      where: { id },
    });

    return { message: 'Pago eliminado correctamente' };
  },

  async getMonthlySummary(userId: string) {
    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const [paid, pending] = await Promise.all([
      prisma.payment.aggregate({
        where: {
          userId,
          status: 'paid',
          dueDate: { gte: startDate, lte: endDate },
        },
        _sum: { amount: true },
      }),
      prisma.payment.aggregate({
        where: {
          userId,
          status: { in: ['pending', 'upcoming'] },
          dueDate: { gte: startDate, lte: endDate },
        },
        _sum: { amount: true },
      }),
    ]);

    return {
      paid: Number(paid._sum.amount || 0),
      pending: Number(pending._sum.amount || 0),
      total: Number(paid._sum.amount || 0) + Number(pending._sum.amount || 0),
    };
  },
};
