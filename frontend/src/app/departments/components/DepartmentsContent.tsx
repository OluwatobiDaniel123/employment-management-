'use client';
import React, { useState, useEffect } from 'react';
import { Building2, Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { DEPARTMENTS } from '@/data/mockData';
import type { Department } from '@/types';

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

const DEPT_COLORS = [
  '#2563EB',
  '#7C3AED',
  '#0EA5E9',
  '#D97706',
  '#16A34A',
  '#DC2626',
  '#DB2777',
  '#0891B2',
  '#65A30D',
  '#EA580C',
];

interface DeptFormData {
  name: string;
  color: string;
}

interface DeptModalProps {
  open: boolean;
  mode: 'create' | 'edit';
  initial?: Department | null;
  onClose: () => void;
  onSave: (data: DeptFormData) => void;
}

function DeptModal({ open, mode, initial, onClose, onSave }: DeptModalProps) {
  const [name, setName] = useState(initial?.name ?? '');
  const [color, setColor] = useState(initial?.color ?? DEPT_COLORS[0]);
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (open) {
      setName(initial?.name ?? '');
      setColor(initial?.color ?? DEPT_COLORS[0]);
      setError('');
    }
  }, [open, initial]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Department name is required.');
      return;
    }
    onSave({ name: name.trim(), color });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 px-4">
      <div className="bg-card rounded-xl shadow-xl w-full max-w-md border border-border">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">
            {mode === 'create' ? 'Add Department' : 'Edit Department'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
          >
            <X size={16} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Department Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              placeholder="e.g. Engineering"
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
            />
            {error && <p className="text-xs text-danger mt-1">{error}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Color</label>
            <div className="flex flex-wrap gap-2">
              {DEPT_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className="w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all"
                  style={{ backgroundColor: c, borderColor: color === c ? c : 'transparent' }}
                >
                  {color === c && <Check size={12} className="text-white" strokeWidth={3} />}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              {mode === 'create' ? 'Add Department' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ConfirmDeleteProps {
  open: boolean;
  deptName: string;
  onClose: () => void;
  onConfirm: () => void;
}

function ConfirmDelete({ open, deptName, onClose, onConfirm }: ConfirmDeleteProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 px-4">
      <div className="bg-card rounded-xl shadow-xl w-full max-w-sm border border-border p-6">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-danger/10 mx-auto mb-4">
          <Trash2 size={20} className="text-danger" />
        </div>
        <h3 className="text-base font-semibold text-foreground text-center mb-1">
          Delete Department
        </h3>
        <p className="text-sm text-muted-foreground text-center mb-5">
          Are you sure you want to delete{' '}
          <span className="font-medium text-foreground">{deptName}</span>? This action cannot be
          undone.
        </p>
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 text-sm font-medium rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2 text-sm font-medium rounded-lg bg-danger text-white hover:bg-danger/90 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DepartmentsContent() {
  const [departments, setDepartments] = useState<Department[]>(DEPARTMENTS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Department | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Department | null>(null);

  const handleCreate = (data: DeptFormData) => {
    const newDept: Department = {
      id: `dept-${Date.now()}`,
      name: data.name,
      color: data.color,
      headCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setDepartments((prev) => [newDept, ...prev]);
    setModalOpen(false);
  };

  const handleEdit = (data: DeptFormData) => {
    if (!editTarget) return;
    setDepartments((prev) =>
      prev.map((d) => (d.id === editTarget.id ? { ...d, name: data.name, color: data.color } : d))
    );
    setEditTarget(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setDepartments((prev) => prev.filter((d) => d.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const totalEmployees = departments.reduce((sum, d) => sum + d.headCount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">Departments</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            {departments.length} departments · {totalEmployees} total employees
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus size={16} />
          Add Department
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Departments', value: departments.length },
          { label: 'Total Employees', value: totalEmployees },
          {
            label: 'Avg Team Size',
            value: departments.length ? Math.round(totalEmployees / departments.length) : 0,
          },
          {
            label: 'Largest Team',
            value: departments.length ? Math.max(...departments.map((d) => d.headCount)) : 0,
          },
        ].map((stat) => (
          <div key={stat.label} className="bg-card border border-border rounded-xl px-4 py-4">
            <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
            <p className="text-xl font-bold text-foreground mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Department cards grid */}
      {departments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
            <Building2 size={24} className="text-muted-foreground" />
          </div>
          <p className="text-base font-medium text-foreground">No departments yet</p>
          <p className="text-sm text-muted-foreground mt-1">
            Add your first department to get started.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {departments.map((dept) => (
            <div
              key={dept.id}
              className="bg-card border border-border rounded-xl p-5 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${dept.color}18` }}
                  >
                    <Building2 size={15} style={{ color: dept.color }} />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-foreground">{dept.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      Since {formatDate(dept.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setEditTarget(dept)}
                    className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                    title="Edit department"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(dept)}
                    className="p-1.5 rounded-lg hover:bg-danger/10 text-muted-foreground hover:text-danger transition-colors"
                    title="Delete department"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xl font-bold text-foreground">{dept.headCount}</p>
                  <p className="text-xs text-muted-foreground">Employees</p>
                </div>
                <div className="w-16 h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      backgroundColor: dept.color,
                      width: `${Math.min(
                        100,
                        (dept.headCount / Math.max(...departments.map((d) => d.headCount))) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      <DeptModal
        open={modalOpen}
        mode="create"
        onClose={() => setModalOpen(false)}
        onSave={handleCreate}
      />
      <DeptModal
        open={!!editTarget}
        mode="edit"
        initial={editTarget}
        onClose={() => setEditTarget(null)}
        onSave={handleEdit}
      />
      <ConfirmDelete
        open={!!deleteTarget}
        deptName={deleteTarget?.name ?? ''}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
