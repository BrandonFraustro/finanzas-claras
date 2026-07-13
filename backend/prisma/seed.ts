import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Cleaning database...');

  await prisma.payment.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.budget.deleteMany();
  await prisma.user.deleteMany();

  console.log('Creating user...');

  const hashedPassword = await bcrypt.hash('password123', 10);

  const user = await prisma.user.create({
    data: {
      email: 'martinez@empresa.com',
      name: 'Sr. Martinez',
      password: hashedPassword,
      currency: 'MXN',
    },
  });

  console.log('User created:', user.email);

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const transactions = [
    { type: 'income' as const, amount: 25000, category: 'salary', description: 'Quincena', method: 'transfer' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth, 1) },
    { type: 'expense' as const, amount: 8000, category: 'housing', description: 'Renta depto', method: 'transfer' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth, 1) },
    { type: 'expense' as const, amount: 2500, category: 'food', description: 'Supermercado semanal', method: 'debit' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth, 3) },
    { type: 'expense' as const, amount: 800, category: 'transport', description: 'Gasolina', method: 'credit' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth, 5) },
    { type: 'expense' as const, amount: 1200, category: 'utilities', description: 'Luz y agua', method: 'debit' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth, 7) },
    { type: 'expense' as const, amount: 600, category: 'entertainment', description: 'Cine y cena', method: 'credit' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth, 8) },
    { type: 'expense' as const, amount: 350, category: 'health', description: 'Consulta medica', method: 'cash' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth, 10) },
    { type: 'expense' as const, amount: 2000, category: 'food', description: 'Supermercado semanal', method: 'debit' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth, 10) },
    { type: 'expense' as const, amount: 450, category: 'clothing', description: 'Camisa nueva', method: 'credit' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth, 12) },
    { type: 'expense' as const, amount: 1500, category: 'education', description: 'Curso online', method: 'debit' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth, 14) },
    // Mes anterior
    { type: 'income' as const, amount: 25000, category: 'salary', description: 'Quincena', method: 'transfer' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth - 1, 1) },
    { type: 'expense' as const, amount: 8000, category: 'housing', description: 'Renta depto', method: 'transfer' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth - 1, 1) },
    { type: 'expense' as const, amount: 3000, category: 'food', description: 'Supermercado', method: 'debit' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth - 1, 5) },
    { type: 'expense' as const, amount: 900, category: 'transport', description: 'Gasolina', method: 'credit' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth - 1, 8) },
    { type: 'expense' as const, amount: 1100, category: 'utilities', description: 'Servicios', method: 'debit' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth - 1, 10) },
    { type: 'expense' as const, amount: 700, category: 'entertainment', description: 'Salida fin de semana', method: 'cash' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth - 1, 15) },
    // Hace 2 meses
    { type: 'income' as const, amount: 25000, category: 'salary', description: 'Quincena', method: 'transfer' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth - 2, 1) },
    { type: 'expense' as const, amount: 8000, category: 'housing', description: 'Renta depto', method: 'transfer' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth - 2, 1) },
    { type: 'expense' as const, amount: 2800, category: 'food', description: 'Supermercado', method: 'debit' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth - 2, 5) },
    { type: 'expense' as const, amount: 750, category: 'transport', description: 'Transporte', method: 'debit' as const, status: 'completed' as const, date: new Date(currentYear, currentMonth - 2, 12) },
  ];

  for (const t of transactions) {
    await prisma.transaction.create({
      data: { ...t, userId: user.id },
    });
  }

  console.log(`Created ${transactions.length} transactions`);

  const budgets = [
    { category: 'food', amount: 5000, month: currentMonth + 1, year: currentYear },
    { category: 'transport', amount: 1500, month: currentMonth + 1, year: currentYear },
    { category: 'entertainment', amount: 1000, month: currentMonth + 1, year: currentYear },
    { category: 'housing', amount: 8000, month: currentMonth + 1, year: currentYear },
    { category: 'utilities', amount: 2000, month: currentMonth + 1, year: currentYear },
    { category: 'health', amount: 1000, month: currentMonth + 1, year: currentYear },
  ];

  for (const b of budgets) {
    await prisma.budget.create({
      data: { ...b, userId: user.id },
    });
  }

  console.log(`Created ${budgets.length} budgets`);

  const payments = [
    { name: 'Renta departamento', amount: 8000, dueDate: new Date(currentYear, currentMonth, 1), status: 'paid' as const, recurring: true, frequency: 'monthly' as const },
    { name: 'Internet fibra optica', amount: 599, dueDate: new Date(currentYear, currentMonth, 15), status: 'pending' as const, recurring: true, frequency: 'monthly' as const },
    { name: 'Netflix', amount: 199, dueDate: new Date(currentYear, currentMonth, 20), status: 'upcoming' as const, recurring: true, frequency: 'monthly' as const },
    { name: 'Seguro auto', amount: 2500, dueDate: new Date(currentYear, currentMonth + 1, 5), status: 'upcoming' as const, recurring: true, frequency: 'monthly' as const },
    { name: 'Telefono celular', amount: 399, dueDate: new Date(currentYear, currentMonth, 25), status: 'upcoming' as const, recurring: true, frequency: 'monthly' as const },
  ];

  for (const p of payments) {
    await prisma.payment.create({
      data: { ...p, userId: user.id },
    });
  }

  console.log(`Created ${payments.length} payments`);
  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
