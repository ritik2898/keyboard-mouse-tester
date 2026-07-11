'use client';

import React from 'react';
import { ClickEvent } from './MouseTesterClient';
import { AlertTriangle } from 'lucide-react';

interface ClickEventLogProps {
  events: ClickEvent[];
}

const buttonColor = (btn: ClickEvent['button']) => {
  switch (btn) {
    case 'left': return 'var(--primary)';
    case 'right': return '#a78bfa';
    case 'middle': return 'var(--warning)';
    case 'back': return 'var(--success)';
    case 'forward': return '#f472b6';
    default: return 'var(--muted-foreground)';
  }
};

export default function ClickEventLog({ events }: ClickEventLogProps) {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
    >
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <h3 className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>
          Click Event Log
        </h3>
        <span className="text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>
          {events.length} events
        </span>
      </div>

      <div className="overflow-auto" style={{ maxHeight: '320px' }}>
        {events.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
              No click events yet — click anywhere to start
            </p>
          </div>
        ) : (
          <table className="w-full text-xs">
            <thead className="sticky top-0" style={{ background: 'var(--muted)' }}>
              <tr>
                {['Button', 'Position', 'Timestamp', 'Interval (ms)', 'Flags'].map((col) => (
                  <th key={`clicklog-col-${col}`} className="px-3 py-2 text-left stat-label">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {events.map((ev) => (
                <tr
                  key={ev.id}
                  className="transition-colors hover:bg-muted/30 animate-fade-in"
                  style={{ borderBottom: '1px solid rgba(30,58,95,0.4)' }}
                >
                  <td className="px-3 py-1.5">
                    <span
                      className="font-mono font-semibold capitalize"
                      style={{ color: buttonColor(ev.button) }}
                    >
                      {ev.button}
                    </span>
                  </td>
                  <td className="px-3 py-1.5">
                    <span className="font-mono" style={{ color: 'var(--muted-foreground)' }}>
                      {ev.x}, {ev.y}
                    </span>
                  </td>
                  <td className="px-3 py-1.5">
                    <span className="font-mono" style={{ color: 'var(--muted-foreground)' }}>
                      {ev.timestamp % 100000}
                    </span>
                  </td>
                  <td className="px-3 py-1.5">
                    <span
                      className="font-mono"
                      style={{
                        color: ev.intervalMs && ev.intervalMs < 300
                          ? 'var(--warning)'
                          : 'var(--muted-foreground)',
                      }}
                    >
                      {ev.intervalMs ?? '—'}
                    </span>
                  </td>
                  <td className="px-3 py-1.5">
                    {ev.isDouble && (
                      <span
                        className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs font-medium"
                        style={{
                          background: 'rgba(239,68,68,0.15)',
                          color: 'var(--danger)',
                          border: '1px solid rgba(239,68,68,0.3)',
                        }}
                      >
                        <AlertTriangle size={9} />
                        DBL
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}