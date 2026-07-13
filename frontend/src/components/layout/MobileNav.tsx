import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, BarChart3, Settings, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Inicio' },
  { to: '/transactions', icon: Receipt, label: 'Gastos' },
  { to: '/reports', icon: BarChart3, label: 'Analisis' },
  { to: '/settings', icon: Settings, label: 'Perfil' },
];

interface MobileNavProps {
  onAddTransaction: () => void;
}

export function MobileNav({ onAddTransaction }: MobileNavProps) {
  return (
    <>
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-card border-t flex items-center justify-around px-4 z-40">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-1 px-3 py-1 text-xs font-medium transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )
            }
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={onAddTransaction}
        className="lg:hidden fixed bottom-20 right-4 h-14 w-14 bg-secondary text-secondary-foreground rounded-full shadow-lg flex items-center justify-center z-50 hover:bg-secondary/80 transition-colors"
      >
        <Plus className="h-6 w-6" />
      </button>
    </>
  );
}
