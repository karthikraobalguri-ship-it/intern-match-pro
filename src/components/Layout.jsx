import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/internships', label: 'Internships' },
  { to: '/matches', label: 'Matches' },
  { to: '/applications', label: 'Applications' },
  { to: '/saved', label: 'Saved' },
  { to: '/profile', label: 'Profile' },
];

export default function Layout({ children, loading = false }) {
  const { logout } = useApp();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {loading && (
        <div className="fixed inset-x-0 top-0 z-50 h-0.5 overflow-hidden bg-transparent">
          <div className="animate-loading-bar h-full w-1/3 bg-signal" />
        </div>
      )}

      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 px-4 sm:px-8 md:h-20 md:flex-nowrap">
          <Link to="/" className="flex h-16 shrink-0 items-center gap-3 md:h-auto">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary"
              aria-hidden="true"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-signal" />
            </span>
            <span className="font-heading text-lg font-semibold tracking-tight text-primary">
              InternMatch
            </span>
          </Link>

          <button
            type="button"
            onClick={handleSignOut}
            className="ml-auto inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground md:order-last md:px-4"
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4" strokeWidth={2} />
            <span className="hidden sm:inline">Sign out</span>
          </button>

          <nav
            aria-label="Main navigation"
            className="-mx-1 flex w-full gap-1 overflow-x-auto pb-3 md:mx-0 md:w-auto md:overflow-visible md:pb-0"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  [
                    'shrink-0 rounded-full px-3.5 py-2 text-sm font-medium transition-colors md:px-4',
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-soft'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
        {children}
      </main>
    </div>
  );
}
