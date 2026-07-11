'use client';

import React from 'react';
import { KeyEvent } from './KeyboardTesterClient';
import { ArrowDown, ArrowUp, AlertTriangle, RefreshCw } from 'lucide-react';

interface KeyEventLogProps {
  events: KeyEvent[];
}

export default function KeyEventLog({ events }: KeyEventLogProps) {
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
          Key Event Log
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>
            {events.length} events
          </span>
          <RefreshCw size={13} style={{ color: 'var(--muted-foreground)' }} />
        </div>
      </div>

      <div className="overflow-auto" style={{ maxHeight: '340px' }}>
        {events.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
              No key events yet — press any key to start
            </p>
          </div>
        ) : (
          <table className="w-full text-xs">
            <thead className="sticky top-0" style={{ background: 'var(--muted)' }}>
              <tr>
                {['Type', 'Key', 'Code', 'Timestamp', 'Hold (ms)', 'Flags'].map((col) => (
                  <th
                    key={`evlog-col-${col}`}
                    className="px-3 py-2 text-left stat-label"
                  >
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
                    <div className="flex items-center gap-1">
                      {ev.type === 'down' ? (
                        <ArrowDown size={11} style={{ color: 'var(--primary)' }} />
                      ) : (
                        <ArrowUp size={11} style={{ color: 'var(--muted-foreground)' }} />
                      )}
                      <span
                        className="font-mono font-medium"
                        style={{ color: ev.type === 'down' ? 'var(--primary)' : 'var(--muted-foreground)' }}
                      >
                        {ev.type.toUpperCase()}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-1.5">
                    <span
                      className="font-mono font-semibold"
                      style={{ color: 'var(--foreground)' }}
                    >
                      {ev.key}
                    </span>
                  </td>
                  <td className="px-3 py-1.5">
                    <span className="font-mono" style={{ color: 'var(--muted-foreground)' }}>
                      {ev.code}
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
                      style={{ color: ev.holdMs && ev.holdMs > 500 ? 'var(--warning)' : 'var(--foreground)' }}
                    >
                      {ev.holdMs != null ? ev.holdMs : '—'}
                    </span>
                  </td>
                  <td className="px-3 py-1.5">
                    <div className="flex items-center gap-1">
                      {ev.flags.map((flag) => (
                        <span
                          key={`${ev.id}-flag-${flag}`}
                          className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs font-medium"
                          style={{
                            background: flag === 'CHATTER' ? 'rgba(239,68,68,0.15)' : 'rgba(245,158,11,0.15)',
                            color: flag === 'CHATTER' ? 'var(--danger)' : 'var(--warning)',
                            border: `1px solid ${flag === 'CHATTER' ? 'rgba(239,68,68,0.3)' : 'rgba(245,158,11,0.3)'}`,
                          }}
                        >
                          {flag === 'CHATTER' && <AlertTriangle size={9} />}
                          {flag}
                        </span>
                      ))}
                    </div>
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