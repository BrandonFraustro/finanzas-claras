import { useState } from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
} from 'date-fns';
import { es } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Payment {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  status: string;
}

interface CalendarGridProps {
  payments: Payment[];
  onDateClick?: (date: Date) => void;
}

const statusColors: Record<string, string> = {
  paid: 'bg-green-100 text-green-800',
  pending: 'bg-yellow-100 text-yellow-800',
  upcoming: 'bg-blue-100 text-blue-800',
};

export function CalendarGrid({ payments, onDateClick }: CalendarGridProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const weeks = [];
  let day = startDate;

  while (day <= endDate) {
    weeks.push(
      Array.from({ length: 7 }, () => {
        const currentDay = day;
        day = addDays(day, 1);
        return currentDay;
      })
    );
  }

  const getPaymentsForDay = (date: Date) => {
    return payments.filter((payment) =>
      isSameDay(new Date(payment.dueDate), date)
    );
  };

  return (
    <div className="bg-card rounded-lg border p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold capitalize">
          {format(currentMonth, 'MMMM yyyy', { locale: es })}
        </h2>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentMonth(new Date())}
          >
            Hoy
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-px bg-border">
        {['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'].map((day) => (
          <div
            key={day}
            className="bg-muted p-2 text-center text-sm font-medium text-muted-foreground"
          >
            {day}
          </div>
        ))}

        {weeks.flat().map((day, index) => {
          const dayPayments = getPaymentsForDay(day);
          const isCurrentMonth = isSameMonth(day, currentMonth);
          const isToday = isSameDay(day, new Date());

          return (
            <div
              key={index}
              onClick={() => onDateClick?.(day)}
              className={cn(
                'bg-card p-2 min-h-[100px] cursor-pointer hover:bg-accent/50 transition-colors',
                !isCurrentMonth && 'opacity-50',
                isToday && 'ring-2 ring-primary ring-inset'
              )}
            >
              <span
                className={cn(
                  'text-sm',
                  isToday &&
                    'bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center'
                )}
              >
                {format(day, 'd')}
              </span>

              <div className="mt-1 space-y-1">
                {dayPayments.slice(0, 2).map((payment) => (
                  <div
                    key={payment.id}
                    className={cn(
                      'text-xs px-1 py-0.5 rounded truncate',
                      statusColors[payment.status] || 'bg-gray-100'
                    )}
                  >
                    {payment.name}
                  </div>
                ))}
                {dayPayments.length > 2 && (
                  <div className="text-xs text-muted-foreground">
                    +{dayPayments.length - 2} mas
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
