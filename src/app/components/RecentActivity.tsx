import React from 'react';
import { Keyboard, Mouse, CheckCircle, AlertTriangle, Clock } from 'lucide-react';


const sessions = [
  { id: 'session-001', type: 'keyboard', device: 'Redragon K552 TKL', result: 'healthy', score: 97, duration: '4m 12s', ago: '2 min ago', note: 'No chatter detected' },
  { id: 'session-002', type: 'mouse', device: 'Logitech G304', result: 'warning', score: 78, duration: '2m 38s', ago: '18 min ago', note: 'Double-click detected on LMB' },
  { id: 'session-003', type: 'keyboard', device: 'Corsair K70 RGB', result: 'healthy', score: 99, duration: '6m 05s', ago: '1 hr ago', note: 'Full NKRO confirmed' },
  { id: 'session-004', type: 'mouse', device: 'Razer DeathAdder V3', result: 'healthy', score: 95, duration: '3m 20s', ago: '2 hr ago', note: 'Polling rate stable at 1000Hz' },
  { id: 'session-005', type: 'keyboard', device: 'SteelSeries Apex Pro', result: 'warning', score: 82, duration: '5m 44s', ago: '4 hr ago', note: 'Spacebar chatter detected (3 events)' },
];

export default function RecentActivity() {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
            Recent Diagnostic Sessions
          </h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
            Latest test results from this browser session
          </p>
        </div>
        <Clock size={16} style={{ color: 'var(--muted-foreground)' }} />
      </div>
      <div
        className="rounded-xl overflow-hidden"
        style={{ border: '1px solid var(--border)' }}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: 'var(--muted)', borderBottom: '1px solid var(--border)' }}>
                {['Device', 'Type', 'Health Score', 'Duration', 'Result', 'Time']?.map((col) => (
                  <th
                    key={`recent-col-${col}`}
                    className="px-4 py-3 text-left stat-label"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sessions?.map((session, i) => {
                const DevIcon = session?.type === 'keyboard' ? Keyboard : Mouse;
                return (
                  <tr
                    key={session?.id}
                    className="transition-colors hover:bg-muted/30"
                    style={{
                      background: i % 2 === 0 ? 'var(--card)' : 'rgba(17,24,39,0.6)',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <DevIcon size={14} style={{ color: 'var(--muted-foreground)', flexShrink: 0 }} />
                        <span className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>
                          {session?.device}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs capitalize" style={{ color: 'var(--muted-foreground)' }}>
                        {session?.type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="tabular-nums font-semibold text-sm"
                        style={{ color: session?.score >= 90 ? 'var(--success)' : session?.score >= 75 ? 'var(--warning)' : 'var(--danger)' }}
                      >
                        {session?.score}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>
                        {session?.duration}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        {session?.result === 'healthy' ? (
                          <CheckCircle size={12} style={{ color: 'var(--success)' }} />
                        ) : (
                          <AlertTriangle size={12} style={{ color: 'var(--warning)' }} />
                        )}
                        <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                          {session?.note}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                        {session?.ago}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}