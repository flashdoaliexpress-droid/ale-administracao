import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Instagram,
  KanbanSquare,
  LineChart,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const links = [
  { to: '/', label: 'Início', icon: LayoutDashboard, end: true },
  { to: '/gerador', label: 'Instagram', icon: Instagram, end: false },
  { to: '/crm', label: 'CRM', icon: KanbanSquare, end: false },
  { to: '/dashboard', label: 'Dashboard', icon: LineChart, end: false },
];

export default function Sidebar() {
  const { user, signOut, configured } = useAuth();
  return (
    <aside className="w-60 shrink-0 bg-dark-950 border-r border-dark-border flex flex-col sticky top-0 h-screen">
      <div className="px-6 pt-8 pb-10">
        <img src="/logo-branco.png" alt="Alessandra Aguiar" className="w-32 opacity-95" />
        <p className="label-caps mt-3 text-[10px]">Administração</p>
      </div>

      <nav className="flex-1 px-3 flex flex-col gap-1">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              [
                'group relative flex items-center gap-3 px-3 py-2.5 text-sm transition-colors duration-200',
                'font-medium tracking-wide',
                isActive
                  ? 'text-accent'
                  : 'text-dark-text-dim hover:text-dark-text',
              ].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={[
                    'absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 transition-all duration-200',
                    isActive ? 'bg-accent' : 'bg-transparent group-hover:bg-dark-border',
                  ].join(' ')}
                />
                <Icon size={17} strokeWidth={1.75} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-dark-border">
        {configured && user && (
          <p className="px-3 pb-2 text-[10px] text-dark-text-mute truncate" title={user.email ?? ''}>
            {user.email}
          </p>
        )}
        <button
          type="button"
          onClick={() => configured && signOut()}
          disabled={!configured}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-dark-text-dim hover:text-dark-text transition-colors focus-accent disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <LogOut size={17} strokeWidth={1.75} />
          <span>{configured ? 'Sair' : 'Modo offline'}</span>
        </button>
      </div>
    </aside>
  );
}
