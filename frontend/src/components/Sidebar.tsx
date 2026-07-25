'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import {
  LayoutDashboard,
  Users,
  Building2,
  UserCircle,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { MOCK_USER } from '@/data/mockData';
import Icon from '@/components/ui/AppIcon';

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: number;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'nav-dashboard', label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { id: 'nav-employees', label: 'Employees', href: '/employee-management', icon: Users, badge: 2 },
  { id: 'nav-departments', label: 'Departments', href: '/departments', icon: Building2 },
  { id: 'nav-profile', label: 'My Profile', href: '/profile', icon: UserCircle },
  { id: 'nav-settings', label: 'Settings', href: '/settings', icon: Settings },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-foreground/40 z-30 lg:hidden fade-in"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={[
          'fixed top-0 left-0 h-full bg-card border-r border-border z-40 flex flex-col sidebar-transition',
          collapsed ? 'w-16' : 'w-60',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        ].join(' ')}
      >
        {/* Logo */}
        <div
          className={[
            'flex items-center border-b border-border h-16 flex-shrink-0',
            collapsed ? 'justify-center px-0' : 'px-4 gap-3',
          ].join(' ')}
        >
          <AppLogo size={32} />
          {!collapsed && (
            <span className="font-bold text-base text-foreground tracking-tight">EmpManager</span>
          )}
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-0.5">
          <div className={['mb-1', collapsed ? 'hidden' : 'block'].join(' ')}>
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground px-3">
              Menu
            </span>
          </div>

          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={onMobileClose}
                title={collapsed ? item.label : undefined}
                className={[
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group relative',
                  active
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  collapsed ? 'justify-center' : '',
                ].join(' ')}
              >
                <Icon size={18} className="flex-shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge && (
                      <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold rounded-full bg-primary text-primary-foreground">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                {/* Tooltip for collapsed state */}
                {collapsed && (
                  <span className="absolute left-14 bg-foreground text-card text-xs font-medium px-2 py-1 rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150 z-50">
                    {item.label}
                    {item.badge ? ` (${item.badge})` : ''}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="border-t border-border p-2 space-y-0.5">
          {/* Logout */}
          <Link
            href="/sign-up-login"
            title={collapsed ? 'Logout' : undefined}
            className={[
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-danger/10 hover:text-danger transition-all duration-150 group relative',
              collapsed ? 'justify-center' : '',
            ].join(' ')}
          >
            <LogOut size={18} className="flex-shrink-0" />
            {!collapsed && <span>Logout</span>}
            {collapsed && (
              <span className="absolute left-14 bg-foreground text-card text-xs font-medium px-2 py-1 rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150 z-50">
                Logout
              </span>
            )}
          </Link>

          {/* User card */}
          {!collapsed && (
            <div className="flex items-center gap-3 px-3 py-2.5 mt-1">
              <div className="w-8 h-8 rounded-full bg-muted flex-shrink-0 overflow-hidden border border-border">
                <img
                  src={MOCK_USER.avatarUrl}
                  alt={`${MOCK_USER.fullName} avatar`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-foreground truncate">
                  {MOCK_USER.fullName}
                </p>
                <p className="text-xs text-muted-foreground truncate">{MOCK_USER.role}</p>
              </div>
            </div>
          )}
        </div>

        {/* Collapse toggle — desktop only */}
        <button
          onClick={onToggle}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 rounded-full bg-card border border-border items-center justify-center shadow-sm hover:bg-muted transition-colors duration-150 z-50"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          suppressHydrationWarning
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </aside>
    </>
  );
}
