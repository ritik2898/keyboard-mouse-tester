import React from 'react';
import { Activity, Users, Zap, CheckCircle } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const stats = [
  { id: 'stat-tests', icon: Activity, value: '2.4M+', label: 'Tests Run', sub: 'Since launch' },
  { id: 'stat-devices', icon: Users, value: '187K', label: 'Devices Tested', sub: 'Unique sessions' },
  { id: 'stat-polling', icon: Zap, value: '847 Hz', label: 'Avg Polling Rate', sub: 'Across all mice' },
  { id: 'stat-health', icon: CheckCircle, value: '91.4%', label: 'Avg Health Score', sub: 'All device types' },
];

export default function PlatformStats() {
  return (
    <section>
      <div
        className="rounded-xl p-6 grid grid-cols-2 lg:grid-cols-4 gap-6"
        style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
      >
        {stats?.map((stat, i) => {
          const Icon = stat?.icon;
          return (
            <div
              key={stat?.id}
              className={`flex flex-col items-center text-center ${i < stats?.length - 1 ? 'lg:border-r' : ''}`}
              style={{ borderColor: 'var(--border)' }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{ background: 'rgba(0,212,255,0.08)', color: 'var(--primary)' }}
              >
                <Icon size={18} />
              </div>
              <p className="text-2xl font-bold tabular-nums mb-0.5" style={{ color: 'var(--primary)' }}>
                {stat?.value}
              </p>
              <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>{stat?.label}</p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>{stat?.sub}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}