'use client';
import React from 'react';
import Link from 'next/link';
import { UserPlus, Building2, Download, FileBarChart2 } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';

const ACTIONS = [
  {
    id: 'qa-add-emp',
    label: 'Add Employee',
    description: 'Onboard a new team member',
    icon: UserPlus,
    href: '/employee-management',
    color: 'text-primary',
    bg: 'bg-blue-50 hover:bg-blue-100',
  },
  {
    id: 'qa-add-dept',
    label: 'New Department',
    description: 'Create an org unit',
    icon: Building2,
    href: '/departments',
    color: 'text-violet-600',
    bg: 'bg-violet-50 hover:bg-violet-100',
  },
  {
    id: 'qa-export',
    label: 'Export Roster',
    description: 'Download employee CSV',
    icon: Download,
    href: '#',
    color: 'text-success',
    bg: 'bg-green-50 hover:bg-green-100',
  },
  {
    id: 'qa-report',
    label: 'Headcount Report',
    description: 'View workforce analytics',
    icon: FileBarChart2,
    href: '#',
    color: 'text-warning',
    bg: 'bg-amber-50 hover:bg-amber-100',
  },
];

export default function QuickActions() {
  return (
    <div className="card p-4">
      <h2 className="text-sm font-semibold text-foreground mb-3">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-2">
        {ACTIONS?.map((action) => {
          const Icon = action?.icon;
          return (
            <Link
              key={action?.id}
              href={action?.href}
              className={`flex flex-col gap-1.5 p-3 rounded-xl transition-colors duration-150 ${action?.bg}`}
            >
              <Icon size={18} className={action?.color} />
              <span className="text-xs font-semibold text-foreground">{action?.label}</span>
              <span className="text-xs text-muted-foreground leading-tight">
                {action?.description}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
