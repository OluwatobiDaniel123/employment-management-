export type EmployeeStatus = 'Active' | 'On Leave' | 'Terminated' | 'Pending';

export interface Department {
  id: string;
  name: string;
  headCount: number;
  createdAt: string;
  color: string;
}

export interface Employee {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  department: string;
  departmentId: string;
  position: string;
  status: EmployeeStatus;
  avatarUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityItem {
  id: string;
  type: 'hired' | 'updated' | 'terminated' | 'promoted' | 'transferred' | 'leave';
  message: string;
  actor: string;
  timestamp: string;
  entityName: string;
}

export interface KPICard {
  id: string;
  label: string;
  value: number;
  change: number;
  changeLabel: string;
  trend: 'up' | 'down' | 'neutral';
  icon: string;
  color: string;
}

export interface MonthlyHireData {
  month: string;
  hired: number;
  terminated: number;
}

export interface DepartmentDistribution {
  name: string;
  value: number;
  color: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: string;
  avatarUrl: string;
}
