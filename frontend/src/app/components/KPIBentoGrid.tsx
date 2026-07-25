'use client';
import React from 'react';
import {
  Users,
  UserCheck,
  Building2,
  UserPlus,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react';
import { EMPLOYEES, DEPARTMENTS } from '@/data/mockData';
import Icon from '@/components/ui/AppIcon';

interface KPIData {
  id: string;
  label: string;
  value: number;
  change: number;
  changeLabel: string;
  trend: 'up' | 'down' | 'neutral';
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  hero?: boolean;
  alert?: boolean;
}

const totalEmployees = EMPLOYEES.length;
const activeEmployees = EMPLOYEES.filter((e) => e.status === 'Active').length;
const totalDepts = DEPARTMENTS.length;
const newThisMonth = EMPLOYEES.filter((e) => e.createdAt.startsWith('2026-07')).length;

const KPI_DATA: KPIData[] = [
  {
    id: 'kpi-total',
    label: 'Total Employees',
    value: totalEmployees,
    change: 8.3,
    changeLabel: 'vs last quarter',
    trend: 'up',
    icon: Users,
    iconBg: 'bg-blue-100',
    iconColor: 'text-primary',
    hero: true,
  },
  {
    id: 'kpi-active',
    label: 'Active Employees',
    value: activeEmployees,
    change: 2.1,
    changeLabel: 'vs last month',
    trend: 'up',
    icon: UserCheck,
    iconBg: 'bg-green-100',
    iconColor: 'text-success',
  },
  {
    id: 'kpi-depts',
    label: 'Total Departments',
    value: totalDepts,
    change: 0,
    changeLabel: 'no change',
    trend: 'neutral',
    icon: Building2,
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
  },
  {
    id: 'kpi-new',
    label: 'New This Month',
    value: newThisMonth,
    change: -33.3,
    changeLabel: 'vs last month',
    trend: 'down',
    icon: UserPlus,
    iconBg: 'bg-amber-100',
    iconColor: 'text-warning',
    alert: true,
  },
];

function TrendIcon({ trend }: { trend: 'up' | 'down' | 'neutral' }) {
  if (trend === 'up') return <TrendingUp size={13} className="text-success" />;
  if (trend === 'down') return <TrendingDown size={13} className="text-danger" />;
  return <Minus size={13} className="text-muted-foreground" />;
}

export default function KPIBentoGrid() {
  return (
    // Grid plan: 4 cards → hero spans 2 cols on md+, 2 regular cards fill rest
    // Row 1: hero(2 cols) + active(1 col) + depts(1 col) on xl
    // Mobile: all stack to 1 col
    <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-4 gap-2">
      {KPI_DATA.map((kpi) => {
        const Icon = kpi.icon;
        return (
          <div
            key={kpi.id}
            className={[
              'card p-3 flex flex-col justify-between transition-shadow duration-150 hover:shadow-card-hover',
              kpi.hero ? 'sm:col-span-2 xl:col-span-2 2xl:col-span-2' : '',
              kpi.alert ? 'border-amber-200 bg-amber-50/50' : '',
            ].join(' ')}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-foreground">
                  {kpi.label}
                </p>
              </div>
              <div
                className={`w-8 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${kpi.iconBg}`}
              >
                <Icon size={15} className={kpi.iconColor} />
              </div>
            </div>

            <div>
              <p
                className={`tabular-nums font-bold text-foreground ${
                  kpi.hero ? 'text-xl' : 'text-lg'
                }`}
              >
                {kpi.value.toLocaleString()}
              </p>
              <div className="flex items-center gap-1.5 mt-2">
                <TrendIcon trend={kpi.trend} />
                <span
                  className={`text-xs font-medium ${
                    kpi.trend === 'up'
                      ? 'text-success'
                      : kpi.trend === 'down'
                      ? 'text-danger'
                      : 'text-muted-foreground'
                  }`}
                >
                  {kpi.trend !== 'neutral' && (kpi.change > 0 ? '+' : '')}
                  {kpi.trend !== 'neutral' ? `${kpi.change}%` : '—'}
                </span>
                <span className="text-xs text-muted-foreground">{kpi.changeLabel}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
