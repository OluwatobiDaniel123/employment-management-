'use client';
import React, { useState } from 'react';
import {
  ChevronUp,
  ChevronDown,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { Employee, EmployeeStatus } from '@/types';
import type { SortField, SortDir } from './EmployeeManagementContent';
import StatusBadge from '@/components/ui/StatusBadge';
import EmptyState from '@/components/ui/EmptyState';
import { TableRowSkeleton } from '@/components/ui/LoadingSkeleton';
import Link from 'next/link';

const STATUS_OPTIONS: EmployeeStatus[] = ['Active', 'On Leave', 'Pending', 'Terminated'];
const PER_PAGE_OPTIONS = [5, 8, 12, 20];

interface EmployeeTableProps {
  employees: Employee[];
  allCount: number;
  sortField: SortField;
  sortDir: SortDir;
  onSort: (field: SortField) => void;
  onView: (emp: Employee) => void;
  onEdit: (emp: Employee) => void;
  onDelete: (emp: Employee) => void;
  onStatusChange: (empId: string, status: EmployeeStatus) => void;
  page: number;
  perPage: number;
  totalPages: number;
  totalCount: number;
  onPageChange: (p: number) => void;
  onPerPageChange: (n: number) => void;
  isLoading: boolean;
  searchQuery: string;
}

function SortIcon({
  field,
  sortField,
  sortDir,
}: {
  field: SortField;
  sortField: SortField;
  sortDir: SortDir;
}) {
  if (field !== sortField) {
    return <ChevronUp size={12} className="text-muted-foreground/40" />;
  }
  return sortDir === 'asc' ? (
    <ChevronUp size={12} className="text-primary" />
  ) : (
    <ChevronDown size={12} className="text-primary" />
  );
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function EmployeeTable({
  employees,
  allCount,
  sortField,
  sortDir,
  onSort,
  onView,
  onEdit,
  onDelete,
  onStatusChange,
  page,
  perPage,
  totalPages,
  totalCount,
  onPageChange,
  onPerPageChange,
  isLoading,
  searchQuery,
}: EmployeeTableProps) {
  const [statusDropdownId, setStatusDropdownId] = useState<string | null>(null);

  const COLUMNS: {
    id: SortField | 'avatar' | 'phone' | 'actions';
    label: string;
    sortable: boolean;
  }[] = [
    { id: 'avatar', label: '', sortable: false },
    { id: 'fullName', label: 'Employee', sortable: true },
    { id: 'phone', label: 'Phone', sortable: false },
    { id: 'department', label: 'Department', sortable: true },
    { id: 'position', label: 'Position', sortable: true },
    { id: 'status', label: 'Status', sortable: true },
    { id: 'createdAt', label: 'Joined', sortable: true },
    { id: 'actions', label: '', sortable: false },
  ];

  if (employees.length === 0 && !isLoading) {
    return (
      <div className="card">
        <EmptyState
          type={searchQuery ? 'search' : 'employees'}
          searchQuery={searchQuery}
          onAction={searchQuery ? undefined : undefined}
        />
      </div>
    );
  }

  const startItem = (page - 1) * perPage + 1;
  const endItem = Math.min(page * perPage, totalCount);

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              {COLUMNS.map((col) => (
                <th
                  key={`th-${col.id}`}
                  className={[
                    'px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap',
                    col.id === 'avatar' ? 'w-12' : '',
                    col.id === 'actions' ? 'w-24' : '',
                    col.sortable
                      ? 'cursor-pointer select-none hover:text-foreground transition-colors'
                      : '',
                    sortField === col.id ? 'text-primary' : '',
                  ].join(' ')}
                  onClick={col.sortable ? () => onSort(col.id as SortField) : undefined}
                >
                  <span className="flex items-center gap-1">
                    {col.label}
                    {col.sortable && (
                      <SortIcon
                        field={col.id as SortField}
                        sortField={sortField}
                        sortDir={sortDir}
                      />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {isLoading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <TableRowSkeleton key={`skel-row-${i + 1}`} cols={8} />
                ))
              : employees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-muted/40 transition-colors group">
                    {/* Avatar */}
                    <td className="px-4 py-3">
                      <div className="w-8 h-8 rounded-full overflow-hidden border border-border bg-muted flex-shrink-0">
                        <img
                          src={emp.avatarUrl}
                          alt={`${emp.fullName} profile picture`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>

                    {/* Name + email */}
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-sm max-[768px]:text-xs font-semibold text-foreground">
                          {emp.fullName}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">{emp.email}</p>
                      </div>
                    </td>

                    {/* Phone */}
                    <td className="px-4 py-3">
                      <span className="text-sm max-[768px]:text-xs text-muted-foreground tabular-nums">
                        {emp.phone}
                      </span>
                    </td>

                    {/* Department */}
                    <td className="px-4 py-3">
                      <span className="text-sm max-[768px]:text-xs text-foreground">
                        {emp.department}
                      </span>
                    </td>

                    {/* Position */}
                    <td className="px-4 py-3">
                      <span className="text-sm max-[768px]:text-xs text-muted-foreground">
                        {emp.position}
                      </span>
                    </td>

                    {/* Status — inline dropdown */}
                    <td className="px-4 py-3 relative">
                      <button
                        onClick={() =>
                          setStatusDropdownId(statusDropdownId === emp.id ? null : emp.id)
                        }
                        className="focus:outline-none"
                        aria-label={`Change status for ${emp.fullName}`}
                      >
                        <StatusBadge status={emp.status} />
                      </button>
                      {statusDropdownId === emp.id && (
                        <div className="absolute left-0 top-10 w-36 bg-card border border-border rounded-xl shadow-modal z-30 scale-in">
                          {STATUS_OPTIONS.map((s) => (
                            <button
                              key={`status-opt-${emp.id}-${s}`}
                              onClick={() => {
                                onStatusChange(emp.id, s);
                                setStatusDropdownId(null);
                              }}
                              className={[
                                'w-full flex items-center gap-2 px-3 py-2 text-xs font-medium hover:bg-muted transition-colors first:rounded-t-xl last:rounded-b-xl',
                                s === emp.status ? 'text-primary bg-blue-50/50' : 'text-foreground',
                              ].join(' ')}
                            >
                              <span
                                className={[
                                  'w-1.5 h-1.5 rounded-full',
                                  s === 'Active'
                                    ? 'bg-green-500'
                                    : s === 'On Leave'
                                    ? 'bg-amber-500'
                                    : s === 'Terminated'
                                    ? 'bg-red-500'
                                    : 'bg-blue-500',
                                ].join(' ')}
                              />
                              {s}
                            </button>
                          ))}
                        </div>
                      )}
                    </td>

                    {/* Joined */}
                    <td className="px-4 py-3">
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {formatDate(emp.createdAt)}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link
                          href={`/employee-management/${emp.id}`}
                          className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-blue-50 transition-colors"
                          aria-label={`View ${emp.fullName}'s full profile`}
                          title={`View ${emp.fullName}`}
                        >
                          <Eye size={15} />
                        </Link>
                        <button
                          onClick={() => onEdit(emp)}
                          className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                          aria-label={`Edit ${emp.fullName}'s profile`}
                          title={`Edit ${emp.fullName}`}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => onDelete(emp)}
                          className="p-1.5 rounded-lg text-muted-foreground hover:text-danger hover:bg-red-50 transition-colors"
                          aria-label={`Remove ${emp.fullName} from directory`}
                          title={`Remove ${emp.fullName}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 border-t border-border bg-muted/20">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>
            Showing{' '}
            <span className="font-semibold text-foreground tabular-nums">
              {startItem}–{endItem}
            </span>{' '}
            of <span className="font-semibold text-foreground tabular-nums">{totalCount}</span>{' '}
            employees
          </span>
          <div className="flex items-center gap-2">
            <span>Rows:</span>
            <select
              value={perPage}
              onChange={(e) => onPerPageChange(Number(e.target.value))}
              className="text-xs border border-border rounded-lg px-2 py-1 bg-card text-foreground cursor-pointer focus:outline-none focus:border-primary"
              aria-label="Rows per page"
            >
              {PER_PAGE_OPTIONS.map((n) => (
                <option key={`perpage-${n}`} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => {
            let pageNum: number;
            if (totalPages <= 5) {
              pageNum = i + 1;
            } else if (page <= 3) {
              pageNum = i + 1;
            } else if (page >= totalPages - 2) {
              pageNum = totalPages - 4 + i;
            } else {
              pageNum = page - 2 + i;
            }
            return (
              <button
                key={`page-btn-${pageNum}`}
                onClick={() => onPageChange(pageNum)}
                className={[
                  'w-7 h-7 rounded-lg text-xs font-semibold transition-colors tabular-nums',
                  pageNum === page
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                ].join(' ')}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page === totalPages || totalPages === 0}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Next page"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
