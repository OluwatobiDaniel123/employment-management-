'use client';
import React, { useState } from 'react';
import KPIBentoGrid from './KPIBentoGrid';
import HireTrendChart from './HireTrendChart';
import DeptDistributionChart from './DeptDistributionChart';
import RecentEmployeesTable from './RecentEmployeesTable';
import ActivityFeed from './ActivityFeed';
import QuickActions from './QuickActions';
import { RefreshCw } from 'lucide-react';

export default function DashboardContent() {
  const [lastUpdated] = useState('Jul 24, 2026 at 1:52 PM');

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-foreground">Workforce Dashboard</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Overview of your organization&apos;s headcount and HR activity
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <RefreshCw size={13} />
          <span>Last updated {lastUpdated}</span>
        </div>
      </div>

      {/* KPI Cards */}
      <KPIBentoGrid />

      {/* Charts row */}
      {/* <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <HireTrendChart />
        </div>
        <div className="lg:col-span-1">
          <DeptDistributionChart />
        </div>
      </div> */}

      {/* Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 2xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <RecentEmployeesTable />
        </div>
        <div className="xl:col-span-1 space-y-6">
          <QuickActions />
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
