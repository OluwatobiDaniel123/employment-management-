'use client';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react';
import type { Employee, Department, EmployeeStatus } from '@/types';

const employeeSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters').max(80),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(7, 'Enter a valid phone number').max(20),
  departmentId: z.string().min(1, 'Select a department'),
  position: z.string().min(2, 'Position is required').max(80),
  status: z.enum(['Active', 'On Leave', 'Terminated', 'Pending']),
  avatarUrl: z.string().optional(),
});

type EmployeeFormData = z.infer<typeof employeeSchema>;

interface EmployeeModalProps {
  open: boolean;
  employee: Employee | null;
  departments: Department[];
  onClose: () => void;
  onSubmit: (data: Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

const STATUS_OPTIONS: EmployeeStatus[] = ['Active', 'On Leave', 'Pending', 'Terminated'];

export default function EmployeeModal({
  open,
  employee,
  departments,
  onClose,
  onSubmit,
}: EmployeeModalProps) {
  const isEdit = !!employee;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      departmentId: '',
      position: '',
      status: 'Active',
      avatarUrl: '',
    },
  });

  useEffect(() => {
    if (employee) {
      reset({
        fullName: employee.fullName,
        email: employee.email,
        phone: employee.phone,
        departmentId: employee.departmentId,
        position: employee.position,
        status: employee.status,
        avatarUrl: employee.avatarUrl,
      });
    } else {
      reset({
        fullName: '',
        email: '',
        phone: '',
        departmentId: '',
        position: '',
        status: 'Active',
        avatarUrl: '',
      });
    }
  }, [employee, reset, open]);

  const handleFormSubmit = async (data: EmployeeFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const dept = departments.find((d) => d.id === data.departmentId);
    onSubmit({
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      departmentId: data.departmentId,
      department: dept?.name ?? '',
      position: data.position,
      status: data.status,
      avatarUrl:
        data.avatarUrl ||
        `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
          data.fullName
        )}&backgroundColor=b6e3f4`,
    });
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 fade-in">
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative bg-card rounded-2xl shadow-modal w-full max-w-lg max-h-[90vh] overflow-y-auto scale-in">
        {/* Modal header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-card z-10">
          <div>
            <h2 className="text-base font-semibold text-foreground">
              {isEdit ? 'Edit Employee' : 'Add New Employee'}
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {isEdit
                ? `Updating profile for ${employee?.fullName}`
                : 'Fill in the details to onboard a new team member'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors"
            aria-label="Close modal"
          >
            <X size={16} className="text-muted-foreground" />
          </button>
        </div>

        {/* Modal body */}
        <form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
          <div className="px-6 py-5 space-y-5">
            {/* Section: Personal Info */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                Personal Information
              </p>
              <div className="space-y-4">
                {/* Full Name */}
                <div>
                  <label htmlFor="emp-name" className="label-text">
                    Full Name <span className="text-danger">*</span>
                  </label>
                  <input
                    id="emp-name"
                    type="text"
                    placeholder="e.g. Priya Nair"
                    className={`input-field ${
                      errors.fullName
                        ? 'border-danger focus:border-danger focus:ring-danger/20'
                        : ''
                    }`}
                    {...register('fullName')}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-danger mt-1.5">{errors.fullName.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="emp-email" className="label-text">
                    Work Email <span className="text-danger">*</span>
                  </label>
                  <input
                    id="emp-email"
                    type="email"
                    placeholder="employee@empmanager.io"
                    className={`input-field ${
                      errors.email ? 'border-danger focus:border-danger focus:ring-danger/20' : ''
                    }`}
                    {...register('email')}
                  />
                  {errors.email && (
                    <p className="text-xs text-danger mt-1.5">{errors.email.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="emp-phone" className="label-text">
                    Phone Number <span className="text-danger">*</span>
                  </label>
                  <p className="text-xs text-muted-foreground mb-1.5">
                    Include country code, e.g. +1 (415) 234-5678
                  </p>
                  <input
                    id="emp-phone"
                    type="tel"
                    placeholder="+1 (415) 234-5678"
                    className={`input-field ${
                      errors.phone ? 'border-danger focus:border-danger focus:ring-danger/20' : ''
                    }`}
                    {...register('phone')}
                  />
                  {errors.phone && (
                    <p className="text-xs text-danger mt-1.5">{errors.phone.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-border" />

            {/* Section: Role & Department */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                Role & Department
              </p>
              <div className="space-y-4">
                {/* Department */}
                <div>
                  <label htmlFor="emp-dept" className="label-text">
                    Department <span className="text-danger">*</span>
                  </label>
                  <select
                    id="emp-dept"
                    className={`input-field cursor-pointer ${
                      errors.departmentId
                        ? 'border-danger focus:border-danger focus:ring-danger/20'
                        : ''
                    }`}
                    {...register('departmentId')}
                  >
                    <option value="">Select a department</option>
                    {departments.map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                  {errors.departmentId && (
                    <p className="text-xs text-danger mt-1.5">{errors.departmentId.message}</p>
                  )}
                </div>

                {/* Position */}
                <div>
                  <label htmlFor="emp-position" className="label-text">
                    Position / Job Title <span className="text-danger">*</span>
                  </label>
                  <input
                    id="emp-position"
                    type="text"
                    placeholder="e.g. Senior Software Engineer"
                    className={`input-field ${
                      errors.position
                        ? 'border-danger focus:border-danger focus:ring-danger/20'
                        : ''
                    }`}
                    {...register('position')}
                  />
                  {errors.position && (
                    <p className="text-xs text-danger mt-1.5">{errors.position.message}</p>
                  )}
                </div>

                {/* Status */}
                <div>
                  <label htmlFor="emp-status" className="label-text">
                    Employment Status <span className="text-danger">*</span>
                  </label>
                  <p className="text-xs text-muted-foreground mb-1.5">
                    New hires should typically start as &quot;Pending&quot; until onboarding is
                    complete
                  </p>
                  <select
                    id="emp-status"
                    className={`input-field cursor-pointer ${
                      errors.status ? 'border-danger focus:border-danger focus:ring-danger/20' : ''
                    }`}
                    {...register('status')}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={`modal-status-${s}`} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.status && (
                    <p className="text-xs text-danger mt-1.5">{errors.status.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-border" />

            {/* Section: Profile Picture */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                Profile Picture
              </p>
              <div>
                <label htmlFor="emp-avatar" className="label-text">
                  Avatar URL
                </label>
                <p className="text-xs text-muted-foreground mb-1.5">
                  Paste a direct image URL, or leave blank to auto-generate an avatar
                </p>
                <input
                  id="emp-avatar"
                  type="url"
                  placeholder="https://example.com/photo.jpg"
                  className="input-field"
                  {...register('avatarUrl')}
                />
              </div>
            </div>

            {/* Required fields note */}
            <p className="text-xs text-muted-foreground">
              Fields marked with <span className="text-danger font-medium">*</span> are required
            </p>
          </div>

          {/* Modal footer */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border sticky bottom-0 bg-card">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="btn-primary min-w-[120px]">
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  {isEdit ? 'Saving…' : 'Adding…'}
                </span>
              ) : isEdit ? (
                'Save Changes'
              ) : (
                'Add Employee'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
