import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  savings: number;
}

interface MonthlyComparisonProps {
  data: MonthlyData[];
  currency?: string;
}

export function MonthlyComparison({ data, currency = 'MXN' }: MonthlyComparisonProps) {
  const currentMonth = data[data.length - 1];
  const previousMonth = data[data.length - 2];

  const change = previousMonth
    ? ((currentMonth.expenses - previousMonth.expenses) / previousMonth.expenses) * 100
    : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Gasto vs Mes Anterior</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-3xl font-bold">
              {formatCurrency(currentMonth.expenses, currency)}
            </p>
            <p className="text-sm text-muted-foreground">Este mes</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-semibold text-muted-foreground">
              {formatCurrency(previousMonth?.expenses || 0, currency)}
            </p>
            <p className="text-sm text-muted-foreground">Mes pasado</p>
          </div>
        </div>

        <div
          className={`flex items-center gap-2 p-3 rounded-lg ${
            change <= 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
          }`}
        >
          {change <= 0 ? (
            <TrendingDown className="h-5 w-5" />
          ) : (
            <TrendingUp className="h-5 w-5" />
          )}
          <span className="text-sm font-medium">
            {change <= 0 ? 'Has gastado' : 'Has gastado'}{' '}
            {Math.abs(change).toFixed(0)}% {change <= 0 ? 'menos' : 'mas'} que el mes
            pasado
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
