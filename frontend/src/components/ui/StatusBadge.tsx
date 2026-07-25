import React from 'react';
import type { EmployeeStatus } from '@/types';

interface StatusBadgeProps {
  status: EmployeeStatus;
  size?: 'sm' | 'md';
}

const STATUS_CONFIG: Record<EmployeeStatus, { className: string; dot: string; label: string }> = {
  Active: {
    className: 'bg-green-100 text-green-700',
    dot: 'bg-green-500',
    label: 'Active',
  },
  'On Leave': {
    className: 'bg-amber-100 text-amber-700',
    dot: 'bg-amber-500',
    label: 'On Leave',
  },
  Terminated: {
    className: 'bg-red-100 text-red-700',
    dot: 'bg-red-500',
    label: 'Terminated',
  },
  Pending: {
    className: 'bg-blue-100 text-blue-700',
    dot: 'bg-blue-500',
    label: 'Pending',
  },
};

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-0.5';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full ${sizeClass} ${config.className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${config.dot}`} />
      {config.label}
    </span>
  );
}
