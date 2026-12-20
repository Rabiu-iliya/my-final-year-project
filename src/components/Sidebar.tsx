import { BookOpen, BriefcaseBusiness, LayoutDashboard, LogOut, Plus, Settings } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

const links = [
  { to: '/', label: 'nav.dashboard', icon: LayoutDashboard, end: true },
  { to: '/case/new', label: 'nav.newCase', icon: Plus },
  { to: '/settings', label: 'nav.settings', icon: Settings },
  { to: '/manual', label: 'Manual', icon: BookOpen },
];

export default function Sidebar() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { signOut } = useAuth();

  return (
    <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 self-start border-e border-sidebar-border bg-sidebar text-sidebar-foreground min-[900px]:flex">
      <div className="flex h-full w-full flex-col gap-7 overflow-y-auto p-4">
        <div className="flex items-center gap-3 rounded-xl border border-sidebar-border bg-card/70 px-3 py-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <BriefcaseBusiness className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">GadoPro</p>
            <p className="text-xs text-muted-foreground">{t('nav.workspace')}</p>
          </div>
        </div>

        <nav aria-label={t('nav.workspace')} className="space-y-1">
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-sidebar-foreground/60">
            {t('nav.workspace')}
          </p>
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm'
                    : 'text-sidebar-foreground/75 hover:bg-sidebar-accent/70 hover:text-sidebar-accent-foreground'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{t(label)}</span>
            </NavLink>
          ))}
        </nav>
        <Button variant="ghost" className="mt-auto justify-start text-destructive hover:text-destructive" onClick={async () => { await signOut(); navigate('/auth'); }}>
          <LogOut className="me-3 h-4 w-4" />{t('auth.signOut')}
        </Button>
      </div>
    </aside>
  );
}
