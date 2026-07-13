import { useState, useEffect } from 'react';
import api from '@/api/client';
import { useAuthStore } from '@/stores/authStore';
import { SummaryCards } from '@/components/dashboard/SummaryCards';
import { WeeklyChart } from '@/components/dashboard/WeeklyChart';
import { BudgetProgress } from '@/components/dashboard/BudgetProgress';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';

export function DashboardPage() {
  const { user } = useAuthStore();
  const [summary, setSummary] = useState(null);
  const [budgets, setBudgets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [summaryRes, budgetsRes, transactionsRes] = await Promise.all([
          api.get('/reports/summary'),
          api.get('/budgets'),
          api.get('/transactions?limit=5'),
        ]);

        setSummary(summaryRes.data);
        setBudgets(budgetsRes.data);
        setTransactions(transactionsRes.data.transactions);
      } catch (error) {
        console.error('Error loading dashboard:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Bienvenido de nuevo, {user?.name}
        </h1>
        <p className="text-muted-foreground">
          Aqui tienes el resumen de tus finanzas hoy.
        </p>
      </div>

      <SummaryCards data={summary} currency={user?.currency} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WeeklyChart currency={user?.currency} />
        </div>
        <div>
          <BudgetProgress budgets={budgets} currency={user?.currency} />
        </div>
      </div>

      <RecentTransactions transactions={transactions} currency={user?.currency} />
    </div>
  );
}
