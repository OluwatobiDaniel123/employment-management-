'use client';
import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import AppLayout from '@/components/AppLayout';
import EmployeeProfileContent from './components/EmployeeProfileContent';
import { EMPLOYEES } from '@/data/mockData';

export default function EmployeeProfilePage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const employee = EMPLOYEES.find((e) => e.id === id);

  if (!employee) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-muted-foreground"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div className="text-center">
            <p className="text-base font-semibold text-foreground">Employee not found</p>
            <p className="text-sm text-muted-foreground mt-1">No employee exists with this ID.</p>
          </div>
          <button onClick={() => router.push('/employee-management')} className="btn-primary">
            Back to Employees
          </button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <EmployeeProfileContent employee={employee} />
    </AppLayout>
  );
}
