'use client';
import React from 'react';
import { UserPlus, UserMinus, TrendingUp, RefreshCw, ArrowRightLeft, Umbrella } from 'lucide-react';
import { ACTIVITY_FEED } from '@/data/mockData';
import type { ActivityItem } from '@/types';
import Icon from '@/components/ui/AppIcon';

const ACTIVITY_ICONS: Record<
  ActivityItem['type'],
  { icon: React.ElementType; bg: string; color: string }
> = {
  hired: { icon: UserPlus, bg: 'bg-green-100', color: 'text-success' },
  terminated: { icon: UserMinus, bg: 'bg-red-100', color: 'text-danger' },
  promoted: { icon: TrendingUp, bg: 'bg-blue-100', color: 'text-primary' },
  updated: { icon: RefreshCw, bg: 'bg-slate-100', color: 'text-slate-500' },
  transferred: { icon: ArrowRightLeft, bg: 'bg-violet-100', color: 'text-violet-600' },
  leave: { icon: Umbrella, bg: 'bg-amber-100', color: 'text-warning' },
};

function timeAgo(timestamp: string): string {
  const now = new Date('2026-07-24T13:52:00Z');
  const then = new Date(timestamp);
  const diffMs = now.getTime() - then.getTime();
  const diffDays = Math.floor(diffMs / 86400000);
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  return `${Math.floor(diffDays / 7)}w ago`;
}

export default function ActivityFeed() {
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-foreground">Recent Activity</h2>
        <span className="text-xs text-primary font-medium cursor-pointer hover:underline">
          View all
        </span>
      </div>
      <div className="space-y-3">
        {ACTIVITY_FEED.map((item) => {
          const iconConfig = ACTIVITY_ICONS[item.type];
          const Icon = iconConfig.icon;
          return (
            <div key={item.id} className="flex gap-3">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${iconConfig.bg}`}
              >
                <Icon size={13} className={iconConfig.color} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-foreground leading-relaxed">
                  <span className="font-semibold">{item.entityName}</span> {item.message}
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-xs text-muted-foreground">by {item.actor}</span>
                  <span className="text-muted-foreground text-xs">·</span>
                  <span className="text-xs text-muted-foreground">{timeAgo(item.timestamp)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
