import { create } from 'zustand';
import api from '@/api/client';

interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number | string;
  category: string;
  description: string | null;
  date: string;
  method: string;
  status: string;
  createdAt: string;
}

interface TransactionFilters {
  startDate?: string;
  endDate?: string;
  category?: string;
  type?: string;
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

interface TransactionState {
  transactions: Transaction[];
  pagination: Pagination | null;
  isLoading: boolean;
  error: string | null;
  filters: TransactionFilters;
  fetchTransactions: (filters?: TransactionFilters) => Promise<void>;
  createTransaction: (data: any) => Promise<Transaction>;
  updateTransaction: (id: string, data: any) => Promise<Transaction>;
  deleteTransaction: (id: string) => Promise<void>;
  setFilters: (filters: TransactionFilters) => void;
  clearError: () => void;
}

export const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: [],
  pagination: null,
  isLoading: false,
  error: null,
  filters: { page: 1, limit: 10 },

  fetchTransactions: async (filters) => {
    try {
      set({ isLoading: true, error: null });
      const currentFilters = { ...get().filters, ...filters };
      const response = await api.get('/transactions', { params: currentFilters });
      set({
        transactions: response.data.transactions,
        pagination: response.data.pagination,
        isLoading: false,
      });
    } catch (error: any) {
      set({ error: error.response?.data?.error || 'Error al cargar transacciones', isLoading: false });
    }
  },

  createTransaction: async (data) => {
    try {
      set({ error: null });
      const response = await api.post('/transactions', data);
      const { fetchTransactions, filters } = get();
      await fetchTransactions(filters);
      return response.data;
    } catch (error: any) {
      set({ error: error.response?.data?.error || 'Error al crear transaccion' });
      throw error;
    }
  },

  updateTransaction: async (id, data) => {
    try {
      set({ error: null });
      const response = await api.put(`/transactions/${id}`, data);
      const { fetchTransactions, filters } = get();
      await fetchTransactions(filters);
      return response.data;
    } catch (error: any) {
      set({ error: error.response?.data?.error || 'Error al actualizar transaccion' });
      throw error;
    }
  },

  deleteTransaction: async (id) => {
    try {
      set({ error: null });
      await api.delete(`/transactions/${id}`);
      const { fetchTransactions, filters } = get();
      await fetchTransactions(filters);
    } catch (error: any) {
      set({ error: error.response?.data?.error || 'Error al eliminar transaccion' });
      throw error;
    }
  },

  setFilters: (filters) => set({ filters: { ...get().filters, ...filters } }),
  clearError: () => set({ error: null }),
}));
