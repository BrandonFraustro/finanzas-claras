import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Filter, X } from 'lucide-react';

interface TransactionFiltersProps {
  filters: {
    startDate?: string;
    endDate?: string;
    category?: string;
    type?: string;
    status?: string;
  };
  onFiltersChange: (filters: any) => void;
  onClear: () => void;
}

const categories = [
  { value: 'food', label: 'Alimentacion' },
  { value: 'transport', label: 'Transporte' },
  { value: 'housing', label: 'Vivienda' },
  { value: 'entertainment', label: 'Ocio' },
  { value: 'health', label: 'Salud' },
  { value: 'utilities', label: 'Servicios' },
  { value: 'clothing', label: 'Ropa' },
];

export function TransactionFilters({
  filters,
  onFiltersChange,
  onClear,
}: TransactionFiltersProps) {
  const hasFilters = Object.values(filters).some((v) => v);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Filter className="h-4 w-4" />
        <span>Filtros:</span>
      </div>

      <Input
        type="date"
        value={filters.startDate || ''}
        onChange={(e) =>
          onFiltersChange({ ...filters, startDate: e.target.value })
        }
        className="w-[150px]"
        placeholder="Desde"
      />

      <Input
        type="date"
        value={filters.endDate || ''}
        onChange={(e) =>
          onFiltersChange({ ...filters, endDate: e.target.value })
        }
        className="w-[150px]"
        placeholder="Hasta"
      />

      <Select
        value={filters.category || ''}
        onValueChange={(v) =>
          onFiltersChange({ ...filters, category: v || undefined })
        }
      >
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="Categoria" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todas</SelectItem>
          {categories.map((cat) => (
            <SelectItem key={cat.value} value={cat.value}>
              {cat.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.type || ''}
        onValueChange={(v) =>
          onFiltersChange({ ...filters, type: v || undefined })
        }
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Tipo" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos</SelectItem>
          <SelectItem value="expense">Gastos</SelectItem>
          <SelectItem value="income">Ingresos</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.status || ''}
        onValueChange={(v) =>
          onFiltersChange({ ...filters, status: v || undefined })
        }
      >
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="Estado" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Cualquier estado</SelectItem>
          <SelectItem value="completed">Completado</SelectItem>
          <SelectItem value="pending">Pendiente</SelectItem>
        </SelectContent>
      </Select>

      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={onClear}>
          <X className="h-4 w-4 mr-1" />
          Limpiar
        </Button>
      )}
    </div>
  );
}
