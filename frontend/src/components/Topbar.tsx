'use client';
import React, { useState } from 'react';
import { Bell, Search, Menu, ChevronDown, UserCircle, Settings, LogOut } from 'lucide-react';
import Link from 'next/link';
import { MOCK_USER } from '@/data/mockData';

interface TopbarProps {
  sidebarCollapsed: boolean;
  onMobileMenuOpen: () => void;
}

const NOTIFICATIONS = [
  { id: 'notif-001', text: 'Raj Patel onboarding pending approval', time: '2h ago', unread: true },
  {
    id: 'notif-002',
    text: 'Aisha Kamara leave approved through Oct 14',
    time: '1d ago',
    unread: true,
  },
  {
    id: 'notif-003',
    text: 'Q3 headcount report is ready to review',
    time: '2d ago',
    unread: false,
  },
];

export default function Topbar({ sidebarCollapsed, onMobileMenuOpen }: TopbarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const unreadCount = NOTIFICATIONS.filter((n) => n.unread).length;

  return (
    <header
      className={[
        'fixed top-0 right-0 h-16 bg-card border-b border-border z-20 flex items-center gap-3 px-4 transition-all duration-300',
        sidebarCollapsed ? 'left-16' : 'left-0',
        'left-0 lg:left-auto',
      ].join(' ')}
      style={{ left: undefined }}
    >
      {/* Left: mobile hamburger + page context */}
      <div className="flex items-center gap-3 flex-1">
        <button
          onClick={onMobileMenuOpen}
          className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        {/* Search bar */}
        <div className="hidden sm:flex items-center gap-2 bg-muted rounded-lg px-3 py-2 w-64 xl:w-80">
          <Search size={15} className="text-muted-foreground flex-shrink-0" />
          <input
            type="text"
            placeholder="Search employees, departments…"
            className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none flex-1 min-w-0"
            suppressHydrationWarning
          />
          <span className="text-xs text-muted-foreground bg-card border border-border rounded px-1.5 py-0.5 font-mono hidden xl:block">
            ⌘K
          </span>
        </div>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-1">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setNotifOpen(!notifOpen);
              setProfileOpen(false);
            }}
            className="relative p-2 rounded-lg hover:bg-muted transition-colors"
            aria-label={`${unreadCount} unread notifications`}
          >
            <Bell size={20} className="text-muted-foreground" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-11 w-80 bg-card border border-border rounded-xl shadow-modal z-50 scale-in">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <span className="text-sm font-semibold text-foreground">Notifications</span>
                <span className="text-xs text-primary font-medium cursor-pointer hover:underline">
                  Mark all read
                </span>
              </div>
              <div className="divide-y divide-border">
                {NOTIFICATIONS.map((notif) => (
                  <div
                    key={notif.id}
                    className={[
                      'px-4 py-3 flex gap-3 items-start hover:bg-muted/50 transition-colors cursor-pointer',
                      notif.unread ? 'bg-blue-50/50' : '',
                    ].join(' ')}
                  >
                    <div
                      className={[
                        'mt-1.5 w-2 h-2 rounded-full flex-shrink-0',
                        notif.unread ? 'bg-primary' : 'bg-transparent',
                      ].join(' ')}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground">{notif.text}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{notif.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2.5 border-t border-border">
                <span className="text-xs text-primary font-medium cursor-pointer hover:underline">
                  View all notifications
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Profile dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setProfileOpen(!profileOpen);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg hover:bg-muted transition-colors"
            aria-label="User profile menu"
          >
            <div className="w-7 h-7 rounded-full bg-muted overflow-hidden border border-border flex-shrink-0">
              <img
                src={MOCK_USER.avatarUrl}
                alt={`${MOCK_USER.fullName} profile`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-foreground leading-tight">
                {MOCK_USER.fullName}
              </p>
              <p className="text-xs text-muted-foreground leading-tight">{MOCK_USER.role}</p>
            </div>
            <ChevronDown size={14} className="text-muted-foreground hidden sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-11 w-52 bg-card border border-border rounded-xl shadow-modal z-50 scale-in">
              <div className="px-4 py-3 border-b border-border">
                <p className="text-sm font-semibold text-foreground">{MOCK_USER.fullName}</p>
                <p className="text-xs text-muted-foreground truncate">{MOCK_USER.email}</p>
              </div>
              <div className="p-1">
                <Link
                  href="/profile"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-sm text-foreground rounded-lg hover:bg-muted transition-colors"
                >
                  <UserCircle size={15} className="text-muted-foreground" />
                  My Profile
                </Link>
                <Link
                  href="/settings"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-sm text-foreground rounded-lg hover:bg-muted transition-colors"
                >
                  <Settings size={15} className="text-muted-foreground" />
                  Settings
                </Link>
                <div className="h-px bg-border my-1" />
                <Link
                  href="/sign-up-login"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-sm text-danger rounded-lg hover:bg-danger/10 transition-colors"
                >
                  <LogOut size={15} />
                  Logout
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
