import { useState, useEffect } from 'react';
import api from '@/api/client';
import { useAuthStore } from '@/stores/authStore';
import { MonthlyComparison } from '@/components/reports/MonthlyComparison';
import { ExpenseDonut } from '@/components/reports/ExpenseDonut';
import { SavingsChart } from '@/components/reports/SavingsChart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Filter } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export function ReportsPage() {
  const { user } = useAuthStore();
  const [monthlyData, setMonthlyData] = useState([]);
  const [distribution, setDistribution] = useState({ total: 0, categories: [] });
  const [topCategories, setTopCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [monthlyRes, distributionRes, topRes] = await Promise.all([
          api.get('/reports/monthly'),
          api.get('/reports/distribution'),
          api.get('/reports/top-categories'),
        ]);

        setMonthlyData(monthlyRes.data);
        setDistribution(distributionRes.data);
        setTopCategories(topRes.data);
      } catch (error) {
        console.error('Error loading reports:', error);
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analisis y Reportes</h1>
          <p className="text-muted-foreground">
            Visualiza el detalle de tus finanzas
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filtrar Fecha
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar PDF
          </Button>
        </div>
      </div>

      <MonthlyComparison data={monthlyData} currency={user?.currency} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {topCategories.map((cat: any) => (
          <Card key={cat.category}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground capitalize">
                {cat.category}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">
                {formatCurrency(cat.amount, user?.currency)}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SavingsChart data={monthlyData} currency={user?.currency} />
        <ExpenseDonut
          data={distribution.categories}
          total={distribution.total}
          currency={user?.currency}
        />
      </div>

      <Card className="bg-gradient-to-r from-primary/10 to-secondary/10">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Optimiza tus Inversiones</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Basado en tus patrones de ahorro, podrías obtener un rendimiento de{' '}
                <span className="font-semibold text-primary">+$450 anuales</span>
              </p>
            </div>
            <Button variant="outline" size="sm">
              Ver Recomendacion
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
