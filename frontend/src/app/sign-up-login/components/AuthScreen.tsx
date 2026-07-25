'use client';
import React, { useState } from 'react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import AppLogo from '@/components/ui/AppLogo';

export default function AuthScreen() {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  return (
    <div className="min-h-screen flex">
      {/* Left brand panel */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[50%] bg-gradient-to-br from-blue-700 via-primary to-blue-500 flex-col justify-between p-10 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/5" />
          <div className="absolute bottom-16 -right-16 w-72 h-72 rounded-full bg-white/5" />
          <div className="absolute top-1/2 left-1/4 w-48 h-48 rounded-full bg-white/5" />
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <AppLogo size={40} />
          <span className="text-white text-xl font-bold tracking-tight">EmpManager</span>
        </div>

        {/* Center content */}
        <div className="relative space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-white leading-tight">
              Your workforce,
              <br />
              organized.
            </h1>
            <p className="text-blue-100 mt-4 text-base leading-relaxed max-w-sm">
              Manage employees, track departments, and keep your HR data clean — all from one place
              built for HR teams.
            </p>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { id: 'stat-emp', label: 'Employees tracked', value: '80+' },
              { id: 'stat-dept', label: 'Departments', value: '6' },
              { id: 'stat-active', label: 'Active today', value: '94%' },
            ]?.map((stat) => (
              <div key={stat?.id} className="bg-white/10 rounded-xl p-3 text-center">
                <p className="text-white text-xl font-bold tabular-nums">{stat?.value}</p>
                <p className="text-blue-100 text-xs mt-0.5">{stat?.label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-blue-200 text-xs">© 2026 EmpManager. Built for HR teams.</p>
      </div>
      {/* Right form panel */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 sm:px-10 lg:px-16 xl:px-20 py-12 bg-background">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <AppLogo size={36} />
          <span className="font-bold text-lg text-foreground">EmpManager</span>
        </div>

        <div className="w-full max-w-md">
          {/* Tab switcher */}
          <div className="flex bg-muted rounded-xl p-1 mb-8">
            <button
              onClick={() => setActiveTab('login')}
              className={[
                'flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-150',
                activeTab === 'login'
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              ]?.join(' ')}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={[
                'flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-150',
                activeTab === 'register'
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              ]?.join(' ')}
            >
              Register
            </button>
          </div>

          {activeTab === 'login' ? (
            <LoginForm onSwitchToRegister={() => setActiveTab('register')} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setActiveTab('login')} />
          )}
        </div>
      </div>
    </div>
  );
}
