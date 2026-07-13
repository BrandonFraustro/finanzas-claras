import { useState, useEffect } from 'react';
import api from '@/api/client';
import { useAuthStore } from '@/stores/authStore';
import { CalendarGrid } from '@/components/calendar/CalendarGrid';
import { UpcomingPayments } from '@/components/calendar/UpcomingPayments';

export function CalendarPage() {
  const { user } = useAuthStore();
  const [payments, setPayments] = useState([]);
  const [upcomingPayments, setUpcomingPayments] = useState([]);
  const [summary, setSummary] = useState({ paid: 0, pending: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [paymentsRes, upcomingRes, summaryRes] = await Promise.all([
          api.get('/payments'),
          api.get('/payments/upcoming'),
          api.get('/payments/monthly-summary'),
        ]);

        setPayments(paymentsRes.data);
        setUpcomingPayments(upcomingRes.data);
        setSummary(summaryRes.data);
      } catch (error) {
        console.error('Error loading calendar:', error);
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
        <h1 className="text-2xl font-bold">Calendario de Pagos</h1>
        <p className="text-muted-foreground">
          Visualiza y gestiona tus pagos y vencimientos
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CalendarGrid payments={payments} />
        </div>
        <div>
          <UpcomingPayments
            payments={upcomingPayments}
            currency={user?.currency}
            summary={summary}
          />
        </div>
      </div>
    </div>
  );
}
