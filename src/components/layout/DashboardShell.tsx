import {
  Bell,
  CheckCheck,
  ChevronRight,
  ClipboardList,
  FilePlus2,
  Home,
  LayoutDashboard,
  LogOut,
  Map as MapIcon,
  Menu,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { useCivicStore } from '@/hooks/useCivicStore';
import { cn } from '@/utils/cn';
import { formatShortDate } from '@/utils/formatters';

interface DashboardShellProps {
  portal: 'citizen' | 'admin';
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}

const CITIZEN_NAV = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Report Issue', to: '/report', icon: FilePlus2 },
  { label: 'My Complaints', to: '/my-complaints', icon: ClipboardList },
];

const ADMIN_NAV = [
  { label: 'Command Overview', to: '/admin', icon: LayoutDashboard },
  { label: 'Manage Complaints', to: '/admin/complaints', icon: ClipboardList },
  { label: 'Live Map View', to: '/admin/map', icon: MapIcon },
];

export function DashboardShell({
  portal,
  title,
  subtitle,
  actions,
  children,
}: DashboardShellProps) {
  const navigate = useNavigate();
  const {
    currentUser,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    switchDemoRole,
  } = useCivicStore();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const navItems = portal === 'admin' ? ADMIN_NAV : CITIZEN_NAV;

  const handlePortalSwitch = () => {
    const nextRole = portal === 'admin' ? 'citizen' : 'admin';
    switchDemoRole(nextRole);
    setSidebarOpen(false);
    navigate(nextRole === 'admin' ? '/admin' : '/dashboard');
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#172554] text-blue-100">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
        <BrandLogo
          to="/"
          theme="dark"
          subtitle={portal === 'admin' ? 'Municipal Operations' : 'Resident Portal'}
        />
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1.5 text-blue-200 hover:bg-white/10 hover:text-white lg:hidden cursor-pointer"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        <div>
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-blue-200/60">
            {portal === 'admin' ? 'Operations' : 'Workspace'}
          </p>
          <nav className="mt-2 space-y-1" aria-label="Sidebar Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/admin' || item.to === '/dashboard'}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-[#2563EB] text-white shadow-2xs'
                        : 'text-blue-100/80 hover:bg-white/8 hover:text-white',
                    )
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div>
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-blue-200/60">
            Quick Navigation
          </p>
          <div className="mt-2 space-y-1">
            <Link
              to="/"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium text-blue-100/75 transition-colors hover:bg-white/8 hover:text-white"
            >
              <Home className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Public Landing</span>
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
            {portal === 'admin' ? (
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            ) : (
              <UserCheck className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Workspace Switcher</span>
          </div>
          <p className="text-xs leading-relaxed text-blue-100/70">
            Preview the {portal === 'admin' ? 'Resident Portal' : 'Admin Console'} with live synced state.
          </p>
          <button
            type="button"
            onClick={handlePortalSwitch}
            className="flex w-full items-center justify-between rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563EB] hover:border-[#2563EB] cursor-pointer"
          >
            <span>
              Switch to {portal === 'admin' ? 'Citizen View' : 'Admin View'}
            </span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="border-t border-white/10 p-3">
        <div className="flex items-center justify-between gap-2 rounded-lg px-2 py-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white">
              {currentUser.name}
            </p>
            <p className="truncate text-xs text-blue-200/70">{currentUser.ward}</p>
          </div>
          <Link
            to="/login"
            title="Switch account"
            className="rounded-lg p-2 text-blue-200/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 lg:flex">
      <aside className="hidden w-64 shrink-0 lg:block lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#172554]/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
          <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 lg:hidden cursor-pointer"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="truncate text-lg font-semibold tracking-tight text-slate-950 sm:text-xl">
                  {title}
                </h1>
                {subtitle && (
                  <p className="hidden truncate text-xs text-slate-500 sm:block">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5">
              {actions}

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((prev) => !prev)}
                  className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
                  aria-label="Notifications"
                  aria-expanded={notifOpen}
                >
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#2563EB] px-1 text-[10px] font-bold text-white">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 z-50 mt-2 w-80 max-w-[90vw] rounded-xl border border-slate-200 bg-white shadow-xl">
                    <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                      <span className="text-sm font-semibold text-slate-900">
                        Activity Alerts
                      </span>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={markAllNotificationsRead}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:text-blue-700 cursor-pointer"
                        >
                          <CheckCheck className="h-3.5 w-3.5" />
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-72 divide-y divide-slate-100 overflow-y-auto">
                      {notifications.map((notif) => (
                        <button
                          key={notif.id}
                          type="button"
                          onClick={() => {
                            markNotificationRead(notif.id);
                            setNotifOpen(false);
                            if (notif.complaintId) {
                              navigate(`/complaints/${notif.complaintId}`);
                            }
                          }}
                          className={cn(
                            'w-full px-4 py-3 text-left transition-colors hover:bg-slate-50 cursor-pointer',
                            !notif.read && 'bg-blue-50/40',
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-900">
                              {notif.title}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {formatShortDate(notif.timestamp)}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-600">
                            {notif.message}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
