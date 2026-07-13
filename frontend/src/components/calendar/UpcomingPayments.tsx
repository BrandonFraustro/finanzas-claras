import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface Payment {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  status: string;
}

interface UpcomingPaymentsProps {
  payments: Payment[];
  currency?: string;
  summary?: {
    paid: number;
    pending: number;
  };
}

const statusLabels: Record<string, string> = {
  paid: 'PAGADO',
  pending: 'PENDIENTE',
  upcoming: 'PROXIMO',
};

const statusColors: Record<string, string> = {
  paid: 'bg-green-100 text-green-800',
  pending: 'bg-yellow-100 text-yellow-800',
  upcoming: 'bg-blue-100 text-blue-800',
};

export function UpcomingPayments({
  payments,
  currency = 'MXN',
  summary,
}: UpcomingPaymentsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Proximos Pagos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {summary && (
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center p-3 bg-muted rounded-lg">
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(summary.paid, currency)}
              </p>
              <p className="text-xs text-muted-foreground">Pagado este mes</p>
            </div>
            <div className="text-center p-3 bg-muted rounded-lg">
              <p className="text-2xl font-bold text-yellow-600">
                {formatCurrency(summary.pending, currency)}
              </p>
              <p className="text-xs text-muted-foreground">Pendiente</p>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {payments.map((payment) => (
            <div
              key={payment.id}
              className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    'px-2 py-1 rounded text-xs font-medium',
                    statusColors[payment.status]
                  )}
                >
                  {statusLabels[payment.status]}
                </div>
                <div>
                  <p className="text-sm font-medium">{payment.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(payment.dueDate)}
                  </p>
                </div>
              </div>
              <span className="text-sm font-semibold">
                {formatCurrency(payment.amount, currency)}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
