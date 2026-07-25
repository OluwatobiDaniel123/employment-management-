'use client';
import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, Phone, Building2, Briefcase, Calendar, Clock, Hash } from 'lucide-react';
import type { Employee } from '@/types';
import StatusBadge from '@/components/ui/StatusBadge';

interface EmployeeProfileContentProps {
  employee: Employee;
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatDateShort(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

interface InfoRowProps {
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  value: string;
  mono?: boolean;
}

function InfoRow({ icon, iconBg, label, value, mono }: InfoRowProps) {
  return (
    <div className="flex items-center gap-4 py-3.5 border-b border-border last:border-0">
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBg}`}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
        <p className={`text-sm font-medium text-foreground truncate ${mono ? 'tabular-nums' : ''}`}>
          {value}
        </p>
      </div>
    </div>
  );
}

export default function EmployeeProfileContent({ employee }: EmployeeProfileContentProps) {
  const statusColors: Record<string, string> = {
    Active: 'bg-green-500',
    'On Leave': 'bg-amber-500',
    Terminated: 'bg-red-500',
    Pending: 'bg-blue-500',
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Back navigation */}
      <div className="mb-6">
        <Link
          href="/employee-management"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
        >
          <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
          Back to Employees
        </Link>
      </div>

      {/* Profile hero card */}
      <div className="card overflow-hidden mb-5">
        <div className="h-28 bg-gradient-to-br from-blue-600 via-primary to-blue-400 relative">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-4">
            <div className="w-24 h-24 rounded-2xl border-4 border-card overflow-hidden bg-muted shadow-md flex-shrink-0">
              <img
                src={employee.avatarUrl}
                alt={`${employee.fullName} profile picture`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={employee.status} />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">{employee.fullName}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{employee.position}</p>
            <div className="flex items-center gap-1.5 mt-2">
              <span
                className={`w-2 h-2 rounded-full ${statusColors[employee.status] ?? 'bg-gray-400'}`}
              />
              <span className="text-xs text-muted-foreground">
                {employee.department} Department
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Contact Information */}
        <div className="card p-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
            Contact Information
          </p>
          <InfoRow
            icon={<Mail size={15} className="text-primary" />}
            iconBg="bg-blue-50"
            label="Email Address"
            value={employee.email}
          />
          <InfoRow
            icon={<Phone size={15} className="text-primary" />}
            iconBg="bg-blue-50"
            label="Phone Number"
            value={employee.phone}
            mono
          />
        </div>

        {/* Employment Details */}
        <div className="card p-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
            Employment Details
          </p>
          <InfoRow
            icon={<Building2 size={15} className="text-violet-600" />}
            iconBg="bg-violet-50"
            label="Department"
            value={employee.department}
          />
          <InfoRow
            icon={<Briefcase size={15} className="text-violet-600" />}
            iconBg="bg-violet-50"
            label="Position / Role"
            value={employee.position}
          />
        </div>

        {/* Record Timestamps */}
        <div className="card p-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
            Record Timestamps
          </p>
          <InfoRow
            icon={<Calendar size={15} className="text-success" />}
            iconBg="bg-green-50"
            label="Date Joined"
            value={formatDate(employee.createdAt)}
            mono
          />
          <InfoRow
            icon={<Clock size={15} className="text-success" />}
            iconBg="bg-green-50"
            label="Last Updated"
            value={formatDate(employee.updatedAt)}
            mono
          />
        </div>

        {/* System Info */}
        <div className="card p-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
            System Info
          </p>
          <InfoRow
            icon={<Hash size={15} className="text-amber-600" />}
            iconBg="bg-amber-50"
            label="Employee ID"
            value={employee.id}
            mono
          />
          <InfoRow
            icon={<Calendar size={15} className="text-amber-600" />}
            iconBg="bg-amber-50"
            label="Record Created"
            value={formatDateShort(employee.createdAt)}
            mono
          />
        </div>
      </div>

      {/* Summary strip */}
      <div className="mt-5 card p-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-border">
          {[
            { label: 'Full Name', value: employee.fullName },
            { label: 'Department', value: employee.department },
            { label: 'Status', value: employee.status },
            { label: 'Joined', value: formatDateShort(employee.createdAt) },
          ].map((item) => (
            <div key={item.label} className="px-4 first:pl-0 last:pr-0 text-center sm:text-left">
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <p className="text-xs font-semibold text-foreground mt-0.5 truncate">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
