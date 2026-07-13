import { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import api from '@/api/client';

interface WeeklyChartProps {
  currency?: string;
}

export function WeeklyChart({ currency = 'MXN' }: WeeklyChartProps) {
  const [period, setPeriod] = useState<'week' | 'month'>('week');
  const [data, setData] = useState<{ name: string; amount: number }[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const endpoint = period === 'week' ? '/transactions/weekly-expenses' : '/transactions/monthly-expenses';
        const response = await api.get(endpoint);
        setData(response.data);
      } catch (error) {
        console.error('Error loading chart data:', error);
      }
    };
    fetchData();
  }, [period]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Gastos Semanales</CardTitle>
        <div className="flex gap-1 bg-muted rounded-md p-1">
          <button
            onClick={() => setPeriod('week')}
            className={`px-3 py-1 text-sm rounded-sm transition-colors ${
              period === 'week'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground'
            }`}
          >
            Semana
          </button>
          <button
            onClick={() => setPeriod('month')}
            className={`px-3 py-1 text-sm rounded-sm transition-colors ${
              period === 'month'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground'
            }`}
          >
            Mes
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip
                formatter={(value: number) => formatCurrency(value, currency)}
                labelStyle={{ color: 'inherit' }}
              />
              <Bar
                dataKey="amount"
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
