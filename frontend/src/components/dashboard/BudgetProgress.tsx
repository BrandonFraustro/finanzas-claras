import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { categoryLabels } from '@/lib/categories';

interface BudgetItem {
  category: string;
  amount: number;
  spent: number;
}

interface BudgetProgressProps {
  budgets: BudgetItem[];
  currency?: string;
}

export function BudgetProgress({ budgets, currency = 'MXN' }: BudgetProgressProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Presupuesto</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {budgets.map((budget) => {
          const percentage = (budget.spent / budget.amount) * 100;
          const isOver = percentage > 100;

          return (
            <div key={budget.category} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>{categoryLabels[budget.category] || budget.category}</span>
                <span className="text-muted-foreground">
                  {formatCurrency(budget.spent, currency)} /{' '}
                  {formatCurrency(budget.amount, currency)}
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    isOver ? 'bg-destructive' : 'bg-primary'
                  }`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
