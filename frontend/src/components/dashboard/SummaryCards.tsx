import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';

interface SummaryData {
  totalBalance: number;
  monthlyExpenses: number;
  savings: number;
  expenseChange: number;
}

interface SummaryCardsProps {
  data: SummaryData | null;
  currency?: string;
}

export function SummaryCards({ data, currency = 'MXN' }: SummaryCardsProps) {
  if (!data) return null;

  const cards = [
    {
      title: 'Saldo Total',
      value: data.totalBalance,
      icon: Wallet,
      trend: null,
      dark: true,
    },
    {
      title: 'Gastos del Mes',
      value: data.monthlyExpenses,
      icon: TrendingDown,
      trend: data.expenseChange,
      dark: false,
    },
    {
      title: 'Ahorro Acumulado',
      value: data.savings,
      icon: PiggyBank,
      trend: null,
      dark: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((card) => (
        <Card
          key={card.title}
          className={card.dark ? 'bg-primary text-primary-foreground' : ''}
        >
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium opacity-80">{card.title}</p>
                <p className="text-2xl font-bold mt-1">
                  {formatCurrency(card.value, currency)}
                </p>
                {card.trend !== null && (
                  <div
                    className={`flex items-center gap-1 mt-2 text-sm ${
                      card.trend <= 0 ? 'text-green-500' : 'text-destructive'
                    }`}
                  >
                    {card.trend <= 0 ? (
                      <TrendingDown className="h-4 w-4" />
                    ) : (
                      <TrendingUp className="h-4 w-4" />
                    )}
                    <span>
                      {card.trend <= 0 ? '' : '+'}
                      {card.trend.toFixed(1)}% este mes
                    </span>
                  </div>
                )}
              </div>
              <div
                className={`p-2 rounded-md ${
                  card.dark ? 'bg-primary-foreground/10' : 'bg-primary/10'
                }`}
              >
                <card.icon
                  className={`h-5 w-5 ${
                    card.dark ? 'text-primary-foreground' : 'text-primary'
                  }`}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
