import React from 'react';
import { Users, Building2, FileSearch } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';

interface EmptyStateProps {
  type: 'employees' | 'departments' | 'search';
  onAction?: () => void;
  actionLabel?: string;
  searchQuery?: string;
}

const CONFIGS = {
  employees: {
    icon: Users,
    title: 'No employees yet',
    description: 'Add your first employee to start building your workforce directory.',
    defaultAction: 'Add First Employee',
  },
  departments: {
    icon: Building2,
    title: 'No departments yet',
    description: 'Create departments to organize your workforce by team or function.',
    defaultAction: 'Create Department',
  },
  search: {
    icon: FileSearch,
    title: 'No results found',
    description: "Try adjusting your search or filter criteria to find what you're looking for.",
    defaultAction: 'Clear Filters',
  },
};

export default function EmptyState({ type, onAction, actionLabel, searchQuery }: EmptyStateProps) {
  const config = CONFIGS[type];
  const Icon = config.icon;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
        <Icon size={28} className="text-muted-foreground" />
      </div>
      <h3 className="text-base font-semibold text-foreground mb-2">
        {type === 'search' && searchQuery ? `No results for "${searchQuery}"` : config.title}
      </h3>
      <p className="text-sm text-muted-foreground max-w-xs mb-6">{config.description}</p>
      {onAction && (
        <button onClick={onAction} className="btn-primary">
          {actionLabel || config.defaultAction}
        </button>
      )}
    </div>
  );
}
