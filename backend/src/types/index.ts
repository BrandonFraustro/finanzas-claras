export interface CreateUserDto {
  email: string;
  name: string;
  password: string;
  currency?: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface CreateTransactionDto {
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description?: string;
  date: string;
  method: 'cash' | 'debit' | 'credit' | 'transfer';
  status?: 'completed' | 'pending';
}

export interface UpdateTransactionDto extends Partial<CreateTransactionDto> {}

export interface CreateBudgetDto {
  category: string;
  amount: number;
  month: number;
  year: number;
}

export interface CreatePaymentDto {
  name: string;
  amount: number;
  dueDate: string;
  recurring?: boolean;
  frequency?: 'monthly' | 'weekly' | 'yearly';
}

export interface UpdatePaymentDto {
  status?: 'pending' | 'paid' | 'upcoming';
  name?: string;
  amount?: number;
  dueDate?: string;
}

export interface TransactionFilters {
  startDate?: string;
  endDate?: string;
  category?: string;
  type?: 'income' | 'expense';
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface DashboardSummary {
  totalBalance: number;
  monthlyExpenses: number;
  monthlyIncome: number;
  savings: number;
  previousMonthExpenses: number;
  expenseChange: number;
}

export interface MonthlyReport {
  month: string;
  income: number;
  expenses: number;
  savings: number;
}

export interface CategoryDistribution {
  category: string;
  amount: number;
  percentage: number;
}
