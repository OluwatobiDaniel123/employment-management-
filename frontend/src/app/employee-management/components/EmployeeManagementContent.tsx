'use client';
import React, { useState, useMemo } from 'react';
import { UserPlus } from 'lucide-react';
import { toast } from 'sonner';
import { EMPLOYEES, DEPARTMENTS } from '@/data/mockData';
import type { Employee, EmployeeStatus } from '@/types';
import EmployeeTable from './EmployeeTable';
import EmployeeFilters from './EmployeeFilters';
import EmployeeModal from './EmployeeModal';
import EmployeeDetailModal from './EmployeeDetailModal';
import ConfirmDialog from '@/components/ui/ConfirmDialog';

export type SortField = 'fullName' | 'department' | 'position' | 'status' | 'createdAt';
export type SortDir = 'asc' | 'desc';

export default function EmployeeManagementContent() {
  const [employees, setEmployees] = useState<Employee[]>(EMPLOYEES);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<EmployeeStatus | 'all'>('all');
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(8);

  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Employee | null>(null);
  const [viewTarget, setViewTarget] = useState<Employee | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Employee | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const filtered = useMemo(() => {
    let result = [...employees];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (e) =>
          e.fullName.toLowerCase().includes(q) ||
          e.email.toLowerCase().includes(q) ||
          e.department.toLowerCase().includes(q) ||
          e.position.toLowerCase().includes(q)
      );
    }
    if (deptFilter !== 'all') {
      result = result.filter((e) => e.departmentId === deptFilter);
    }
    if (statusFilter !== 'all') {
      result = result.filter((e) => e.status === statusFilter);
    }
    result.sort((a, b) => {
      const valA = a[sortField] as string;
      const valB = b[sortField] as string;
      const cmp = valA.localeCompare(valB);
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return result;
  }, [employees, search, deptFilter, statusFilter, sortField, sortDir]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    setPage(1);
  };

  const handleCreateEmployee = (data: Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>) => {
    const dept = DEPARTMENTS.find((d) => d.id === data.departmentId);
    const newEmp: Employee = {
      ...data,
      department: dept?.name ?? data.department,
      id: `emp-${String(employees.length + 1).padStart(3, '0')}`,
      createdAt: '2026-07-24',
      updatedAt: '2026-07-24',
    };
    // Backend integration point — POST /api/employees
    setEmployees((prev) => [newEmp, ...prev]);
    setModalOpen(false);
    toast.success(`${newEmp.fullName} has been added to the team.`);
  };

  const handleUpdateEmployee = (data: Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editTarget) return;
    const dept = DEPARTMENTS.find((d) => d.id === data.departmentId);
    const updated: Employee = {
      ...editTarget,
      ...data,
      department: dept?.name ?? data.department,
      updatedAt: '2026-07-24',
    };
    // Backend integration point — PATCH /api/employees/:id
    setEmployees((prev) => prev.map((e) => (e.id === editTarget.id ? updated : e)));
    setEditTarget(null);
    setModalOpen(false);
    toast.success(`${updated.fullName}'s profile has been updated.`);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    // Backend integration point — DELETE /api/employees/:id
    setEmployees((prev) => prev.filter((e) => e.id !== deleteTarget.id));
    toast.success(`${deleteTarget.fullName} has been removed from the directory.`);
    setDeleteTarget(null);
    setDeleteLoading(false);
  };

  const handleStatusChange = (empId: string, newStatus: EmployeeStatus) => {
    // Backend integration point — PATCH /api/employees/:id/status
    setEmployees((prev) =>
      prev.map((e) => (e.id === empId ? { ...e, status: newStatus, updatedAt: '2026-07-24' } : e))
    );
    toast.success('Employee status updated.');
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">Employee Directory</h1>
          <p className="text-xs text-muted-foreground mt-1">
            {filtered.length} of {employees.length} employees
          </p>
        </div>
        <button
          onClick={() => {
            setEditTarget(null);
            setModalOpen(true);
          }}
          className="btn-primary text-xs self-start sm:self-auto"
        >
          <UserPlus size={16} />
          Add Employee
        </button>
      </div>

      {/* Filters */}
      <EmployeeFilters
        search={search}
        onSearch={(v) => {
          setSearch(v);
          setPage(1);
        }}
        deptFilter={deptFilter}
        onDeptFilter={(v) => {
          setDeptFilter(v);
          setPage(1);
        }}
        statusFilter={statusFilter}
        onStatusFilter={(v) => {
          setStatusFilter(v as EmployeeStatus | 'all');
          setPage(1);
        }}
        departments={DEPARTMENTS}
      />

      {/* Table */}
      <EmployeeTable
        employees={paginated}
        allCount={filtered.length}
        sortField={sortField}
        sortDir={sortDir}
        onSort={handleSort}
        onView={(emp) => setViewTarget(emp)}
        onEdit={(emp) => {
          setEditTarget(emp);
          setModalOpen(true);
        }}
        onDelete={(emp) => setDeleteTarget(emp)}
        onStatusChange={handleStatusChange}
        page={page}
        perPage={perPage}
        totalPages={totalPages}
        totalCount={filtered.length}
        onPageChange={setPage}
        onPerPageChange={(v) => {
          setPerPage(v);
          setPage(1);
        }}
        isLoading={false}
        searchQuery={search}
      />

      {/* Create / Edit Modal */}
      {modalOpen && (
        <EmployeeModal
          open={modalOpen}
          employee={editTarget}
          departments={DEPARTMENTS}
          onClose={() => {
            setModalOpen(false);
            setEditTarget(null);
          }}
          onSubmit={editTarget ? handleUpdateEmployee : handleCreateEmployee}
        />
      )}

      {/* View Detail Modal */}
      {viewTarget && (
        <EmployeeDetailModal
          employee={viewTarget}
          onClose={() => setViewTarget(null)}
          onEdit={(emp) => {
            setViewTarget(null);
            setEditTarget(emp);
            setModalOpen(true);
          }}
        />
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={!!deleteTarget}
        title="Remove Employee"
        message={`Are you sure you want to remove ${
          deleteTarget?.fullName ?? 'this employee'
        } from the directory? This action cannot be undone.`}
        confirmLabel="Remove Employee"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
        loading={deleteLoading}
        variant="danger"
      />
    </div>
  );
}
