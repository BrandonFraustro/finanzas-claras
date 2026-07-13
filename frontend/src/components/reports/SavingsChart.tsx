import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';

interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  savings: number;
}

interface SavingsChartProps {
  data: MonthlyData[];
  currency?: string;
}

export function SavingsChart({ data, currency = 'MXN' }: SavingsChartProps) {
  const [period, setPeriod] = useState<'6m' | '1y'>('6m');

  const displayData = period === '6m' ? data.slice(-6) : data;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Evolucion del Ahorro Mensual</CardTitle>
        <div className="flex gap-1 bg-muted rounded-md p-1">
          <button
            onClick={() => setPeriod('6m')}
            className={`px-3 py-1 text-sm rounded-sm transition-colors ${
              period === '6m'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground'
            }`}
          >
            Ultimos 6 meses
          </button>
          <button
            onClick={() => setPeriod('1y')}
            className={`px-3 py-1 text-sm rounded-sm transition-colors ${
              period === '1y'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground'
            }`}
          >
            Este ano
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={displayData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip
                formatter={(value: number) => formatCurrency(value, currency)}
              />
              <Legend />
              <Bar
                dataKey="savings"
                name="Meta Alcanzada"
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="expenses"
                name="Tendencia Media"
                fill="hsl(var(--muted))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
