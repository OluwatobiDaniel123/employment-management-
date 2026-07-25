'use client';
import React from 'react';
import { Search, X } from 'lucide-react';
import type { Department, EmployeeStatus } from '@/types';

interface EmployeeFiltersProps {
  search: string;
  onSearch: (v: string) => void;
  deptFilter: string;
  onDeptFilter: (v: string) => void;
  statusFilter: EmployeeStatus | 'all';
  onStatusFilter: (v: string) => void;
  departments: Department[];
}

const STATUS_OPTIONS: { value: EmployeeStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All Statuses' },
  { value: 'Active', label: 'Active' },
  { value: 'On Leave', label: 'On Leave' },
  { value: 'Pending', label: 'Pending' },
  { value: 'Terminated', label: 'Terminated' },
];

export default function EmployeeFilters({
  search,
  onSearch,
  deptFilter,
  onDeptFilter,
  statusFilter,
  onStatusFilter,
  departments,
}: EmployeeFiltersProps) {
  const hasFilters = search || deptFilter !== 'all' || statusFilter !== 'all';

  return (
    <div className="flex flex-col sm:flex-row gap-1">
      {/* Search */}
      <div className="relative flex-1 max-w-sm">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search by name, email, role…"
          className="input-field pl-9 pr-9 h-9"
        />
        {search && (
          <button
            onClick={() => onSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Department filter */}
      <select
        value={deptFilter}
        onChange={(e) => onDeptFilter(e.target.value)}
        className="input-field w-full text-xs sm:w-44 cursor-pointer"
        aria-label="Filter by department"
      >
        <option value="all">All Departments</option>
        {departments.map((dept) => (
          <option key={dept.id} value={dept.id}>
            {dept.name}
          </option>
        ))}
      </select>

      {/* Status filter */}
      <select
        value={statusFilter}
        onChange={(e) => onStatusFilter(e.target.value)}
        className="input-field w-full text-xs sm:w-40 cursor-pointer"
        aria-label="Filter by status"
      >
        {STATUS_OPTIONS.map((opt) => (
          <option key={`status-opt-${opt.value}`} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* Clear all */}
      {hasFilters && (
        <button
          onClick={() => {
            onSearch('');
            onDeptFilter('all');
            onStatusFilter('all');
          }}
          className="btn-ghost whitespace-nowrap text-xs"
        >
          <X size={13} />
          Clear filters
        </button>
      )}
    </div>
  );
}
