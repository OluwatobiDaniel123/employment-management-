'use client';
import React, { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, TooltipProps } from 'recharts';
import { DEPARTMENT_DISTRIBUTION } from '@/data/mockData';

function CustomTooltip({ active, payload }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="bg-card border border-border rounded-xl shadow-modal px-4 py-3 text-sm">
      <p className="font-semibold text-foreground">{item.name}</p>
      <p className="text-muted-foreground mt-0.5">
        <span className="tabular-nums font-semibold text-foreground">{item.value}</span> employees
      </p>
    </div>
  );
}

export default function DeptDistributionChart() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const total = DEPARTMENT_DISTRIBUTION.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="card p-5 h-full">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-foreground">Department Distribution</h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          {total} employees across {DEPARTMENT_DISTRIBUTION.length} departments
        </p>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={DEPARTMENT_DISTRIBUTION}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={3}
            dataKey="value"
            onMouseEnter={(_, index) => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            {DEPARTMENT_DISTRIBUTION.map((entry, index) => (
              <Cell
                key={`cell-dept-${entry.name}`}
                fill={entry.color}
                opacity={activeIndex === null || activeIndex === index ? 1 : 0.5}
                stroke="transparent"
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="mt-3 space-y-1.5">
        {DEPARTMENT_DISTRIBUTION.map((dept) => (
          <div key={`legend-${dept.name}`} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                style={{ backgroundColor: dept.color }}
              />
              <span className="text-xs text-muted-foreground">{dept.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold tabular-nums text-foreground">
                {dept.value}
              </span>
              <span className="text-xs text-muted-foreground w-8 text-right tabular-nums">
                {Math.round((dept.value / total) * 100)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
