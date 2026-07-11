import React from 'react';
import { LucideIcon } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  status?: 'normal' | 'warning' | 'danger' | 'success';
  sublabel?: string;
  trend?: 'up' | 'down' | 'flat';
  className?: string;
}

export default function StatCard({
  label,
  value,
  unit,
  icon: Icon,
  status = 'normal',
  sublabel,
  className = '',
}: StatCardProps) {
  const statusColors = {
    normal: { border: 'var(--border)', accent: 'var(--primary)', bg: 'rgba(0,212,255,0.05)' },
    warning: { border: 'rgba(245,158,11,0.4)', accent: 'var(--warning)', bg: 'rgba(245,158,11,0.05)' },
    danger: { border: 'rgba(239,68,68,0.4)', accent: 'var(--danger)', bg: 'rgba(239,68,68,0.05)' },
    success: { border: 'rgba(34,197,94,0.4)', accent: 'var(--success)', bg: 'rgba(34,197,94,0.05)' },
  };

  const colors = statusColors[status];

  return (
    <div
      className={`p-4 rounded-lg transition-all duration-200 ${className}`}
      style={{
        background: colors.bg,
        border: `1px solid ${colors.border}`,
        backdropFilter: 'blur(4px)',
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="stat-label">{label}</p>
        <div
          className="p-1.5 rounded-md"
          style={{ background: `${colors.accent}18`, color: colors.accent }}
        >
          <Icon size={14} />
        </div>
      </div>
      <div className="flex items-end gap-1.5">
        <span className="stat-value" style={{ color: colors.accent }}>
          {value}
        </span>
        {unit && (
          <span
            className="text-sm font-medium mb-1"
            style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}
          >
            {unit}
          </span>
        )}
      </div>
      {sublabel && (
        <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>
          {sublabel}
        </p>
      )}
    </div>
  );
}