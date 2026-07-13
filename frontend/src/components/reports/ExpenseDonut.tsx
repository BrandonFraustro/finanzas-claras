import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { categoryLabels } from '@/lib/categories';

interface CategoryData {
  category: string;
  amount: number;
  percentage: number;
}

interface ExpenseDonutProps {
  data: CategoryData[];
  total: number;
  currency?: string;
}

const COLORS = ['#0F172A', '#10B981', '#F43F5E', '#64748B', '#8B5CF6', '#F59E0B'];

export function ExpenseDonut({ data, total, currency = 'MXN' }: ExpenseDonutProps) {
  const chartData = data.map((item) => ({
    name: categoryLabels[item.category] || item.category,
    value: item.amount,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Distribucion de Gastos</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => formatCurrency(value, currency)}
              />
              <Legend
                formatter={(value) => (
                  <span className="text-sm">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 text-center">
          <p className="text-sm text-muted-foreground">Total</p>
          <p className="text-2xl font-bold">{formatCurrency(total, currency)}</p>
        </div>
      </CardContent>
    </Card>
  );
}
