'use client';
import React from 'react';
import { X, Mail, Phone, Building2, Briefcase, Calendar, Pencil } from 'lucide-react';
import type { Employee } from '@/types';
import StatusBadge from '@/components/ui/StatusBadge';

interface EmployeeDetailModalProps {
  employee: Employee;
  onClose: () => void;
  onEdit: (emp: Employee) => void;
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function EmployeeDetailModal({
  employee,
  onClose,
  onEdit,
}: EmployeeDetailModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 fade-in">
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative bg-card rounded-2xl shadow-modal w-full max-w-md scale-in overflow-hidden">
        {/* Header with avatar */}
        <div className="relative bg-gradient-to-br from-blue-600 to-primary px-6 pt-8 pb-16">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
            aria-label="Close profile"
          >
            <X size={15} className="text-white" />
          </button>
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full border-4 border-white/30 overflow-hidden bg-white/20 mb-3">
              <img
                src={employee.avatarUrl}
                alt={`${employee.fullName} profile picture`}
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-lg font-bold text-white">{employee.fullName}</h2>
            <p className="text-blue-100 text-sm mt-0.5">{employee.position}</p>
            <div className="mt-2">
              <StatusBadge status={employee.status} />
            </div>
          </div>
        </div>

        {/* Info cards */}
        <div className="px-6 -mt-8 pb-6 space-y-3">
          <div className="bg-card border border-border rounded-xl p-4 shadow-card space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Contact Information
            </p>
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Mail size={13} className="text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium text-foreground truncate">{employee.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Phone size={13} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-sm font-medium text-foreground tabular-nums">
                    {employee.phone}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-4 shadow-card space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Employment Details
            </p>
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-violet-50 flex items-center justify-center flex-shrink-0">
                  <Building2 size={13} className="text-violet-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Department</p>
                  <p className="text-sm font-medium text-foreground">{employee.department}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-violet-50 flex items-center justify-center flex-shrink-0">
                  <Briefcase size={13} className="text-violet-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Position</p>
                  <p className="text-sm font-medium text-foreground">{employee.position}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-4 shadow-card space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Record Dates
            </p>
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Calendar size={13} className="text-success" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Date Joined</p>
                  <p className="text-sm font-medium text-foreground tabular-nums">
                    {formatDate(employee.createdAt)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Calendar size={13} className="text-success" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Last Updated</p>
                  <p className="text-sm font-medium text-foreground tabular-nums">
                    {formatDate(employee.updatedAt)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button onClick={onClose} className="btn-secondary flex-1">
              Close
            </button>
            <button onClick={() => onEdit(employee)} className="btn-primary flex-1">
              <Pencil size={14} />
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
