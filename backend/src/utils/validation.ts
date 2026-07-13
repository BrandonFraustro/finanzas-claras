import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Email invalido'),
  name: z.string().min(1, 'El nombre es requerido').max(100),
  password: z.string().min(8, 'La contrasena debe tener al menos 8 caracteres'),
  currency: z.string().length(3).optional().default('MXN'),
});

export const loginSchema = z.object({
  email: z.string().email('Email invalido'),
  password: z.string().min(1, 'La contrasena es requerida'),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token es requerido'),
});

export const createTransactionSchema = z.object({
  type: z.enum(['income', 'expense']),
  amount: z.number().positive('El monto debe ser mayor a 0'),
  category: z.enum([
    'food', 'transport', 'entertainment', 'housing',
    'utilities', 'health', 'clothing', 'education', 'salary', 'other',
  ]),
  description: z.string().max(500).optional(),
  date: z.string().datetime().or(z.date()),
  method: z.enum(['cash', 'debit', 'credit', 'transfer']),
  status: z.enum(['completed', 'pending']).optional().default('completed'),
});

export const updateTransactionSchema = createTransactionSchema.partial();

export const transactionFiltersSchema = z.object({
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  category: z.string().optional(),
  type: z.enum(['income', 'expense']).optional(),
  status: z.string().optional(),
  search: z.string().optional(),
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(100).optional().default(10),
});

export const createBudgetSchema = z.object({
  category: z.enum([
    'food', 'transport', 'entertainment', 'housing',
    'utilities', 'health', 'clothing', 'education', 'other',
  ]),
  amount: z.number().positive('El monto debe ser mayor a 0'),
  month: z.number().int().min(1).max(12),
  year: z.number().int().min(2020).max(2100),
});

export const createPaymentSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(200),
  amount: z.number().positive('El monto debe ser mayor a 0'),
  dueDate: z.string().datetime().or(z.date()),
  recurring: z.boolean().optional().default(false),
  frequency: z.enum(['monthly', 'weekly', 'yearly']).optional(),
});

export const updatePaymentSchema = z.object({
  name: z.string().max(200).optional(),
  amount: z.number().positive().optional(),
  dueDate: z.string().datetime().or(z.date()).optional(),
  status: z.enum(['pending', 'paid', 'upcoming']).optional(),
});

export const updateProfileSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  email: z.string().email().optional(),
  currency: z.string().length(3).optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'La contrasena actual es requerida'),
  newPassword: z.string().min(8, 'La nueva contrasena debe tener al menos 8 caracteres'),
});

export const deleteAccountSchema = z.object({
  password: z.string().min(1, 'La contrasena es requerida'),
});
