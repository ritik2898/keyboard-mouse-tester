'use client';

import React from 'react';
import { KeyState } from './KeyboardTesterClient';
import { Shield, AlertTriangle, CheckCircle, Layers, Info } from 'lucide-react';

interface DiagnosticPanelProps {
  keyStates: Record<string, KeyState>;
  totalChatter: number;
  maxSimultaneous: number;
  healthScore: number;
  testedKeys: number;
}

export default function DiagnosticPanel({
  keyStates,
  totalChatter,
  maxSimultaneous,
  healthScore,
  testedKeys,
}: DiagnosticPanelProps) {
  const chatterKeys = Object.entries(keyStates)
    .filter(([, s]) => s.chatterCount > 0)
    .map(([code, s]) => ({ code, count: s.chatterCount }));

  const stuckKeys = Object.entries(keyStates)
    .filter(([, s]) => s.isPressed && Date.now() - s.pressTime > 3000)
    .map(([code]) => code);

  const nkroStatus = maxSimultaneous >= 6 ? 'Full NKRO' : maxSimultaneous >= 2 ? `${maxSimultaneous}-KRO` : 'Not tested';

  const scoreColor = healthScore >= 90 ? 'var(--success)' : healthScore >= 70 ? 'var(--warning)' : 'var(--danger)';

  return (
    <div
      className="rounded-xl overflow-hidden h-full"
      style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
    >
      <div
        className="flex items-center gap-2 px-4 py-3"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <Shield size={15} style={{ color: 'var(--primary)' }} />
        <h3 className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>
          Diagnostic Summary
        </h3>
      </div>

      <div className="p-4 space-y-4">
        {/* Health score */}
        <div
          className="p-4 rounded-lg text-center"
          style={{ background: `${scoreColor}10`, border: `1px solid ${scoreColor}30` }}
        >
          <p className="stat-label mb-1">Overall Health Score</p>
          <p className="text-4xl font-bold tabular-nums mb-1" style={{ color: scoreColor }}>
            {healthScore}%
          </p>
          <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
            {healthScore >= 90 ? 'Excellent — No issues detected' : healthScore >= 70 ? 'Fair — Minor issues found' : 'Poor — Issues require attention'}
          </p>
        </div>

        {/* Chatter detection */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold flex items-center gap-1.5" style={{ color: 'var(--foreground)' }}>
              <AlertTriangle size={13} style={{ color: totalChatter > 0 ? 'var(--danger)' : 'var(--success)' }} />
              Chatter Detection
            </p>
            <span
              className="text-xs font-mono"
              style={{ color: totalChatter > 0 ? 'var(--danger)' : 'var(--success)' }}
            >
              {totalChatter > 0 ? `${totalChatter} events` : 'Clean'}
            </span>
          </div>
          {chatterKeys.length > 0 ? (
            <div className="space-y-1.5">
              {chatterKeys.map((ck) => (
                <div
                  key={`chatter-key-${ck.code}`}
                  className="flex items-center justify-between px-2.5 py-1.5 rounded"
                  style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}
                >
                  <span className="text-xs font-mono" style={{ color: 'var(--foreground)' }}>
                    {ck.code}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--danger)' }}>
                    {ck.count}× chatter
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs"
              style={{ background: 'rgba(34,197,94,0.06)', color: 'var(--success)' }}
            >
              <CheckCircle size={12} />
              No chatter detected
            </div>
          )}
        </div>

        {/* Stuck keys */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold flex items-center gap-1.5" style={{ color: 'var(--foreground)' }}>
              <Info size={13} style={{ color: 'var(--primary)' }} />
              Stuck Key Detection
            </p>
            <span className="text-xs font-mono" style={{ color: stuckKeys.length > 0 ? 'var(--danger)' : 'var(--success)' }}>
              {stuckKeys.length > 0 ? `${stuckKeys.length} stuck` : 'None'}
            </span>
          </div>
          {stuckKeys.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {stuckKeys.map((code) => (
                <span
                  key={`stuck-${code}`}
                  className="px-2 py-0.5 rounded text-xs font-mono"
                  style={{ background: 'rgba(239,68,68,0.12)', color: 'var(--danger)', border: '1px solid rgba(239,68,68,0.25)' }}
                >
                  {code}
                </span>
              ))}
            </div>
          ) : (
            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs"
              style={{ background: 'rgba(34,197,94,0.06)', color: 'var(--success)' }}
            >
              <CheckCircle size={12} />
              No stuck keys
            </div>
          )}
        </div>

        {/* N-Key Rollover */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold flex items-center gap-1.5" style={{ color: 'var(--foreground)' }}>
              <Layers size={13} style={{ color: 'var(--primary)' }} />
              N-Key Rollover
            </p>
            <span
              className="text-xs font-mono"
              style={{ color: maxSimultaneous >= 6 ? 'var(--success)' : maxSimultaneous >= 2 ? 'var(--warning)' : 'var(--muted-foreground)' }}
            >
              {nkroStatus}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={`nkro-${n}`}
                className="flex-1 h-2 rounded-full"
                style={{
                  background: n <= maxSimultaneous ? 'var(--success)' : 'var(--muted)',
                }}
              />
            ))}
            <span className="text-xs font-mono ml-1" style={{ color: 'var(--muted-foreground)' }}>
              {maxSimultaneous}/6+
            </span>
          </div>
          <p className="text-xs mt-1.5" style={{ color: 'var(--muted-foreground)' }}>
            Hold 6 keys simultaneously to confirm full NKRO
          </p>
        </div>

        {/* Summary stats */}
        <div
          className="p-3 rounded-lg"
          style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
        >
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              { label: 'Keys Tested', value: testedKeys },
              { label: 'Chatter Events', value: totalChatter },
              { label: 'Max Simultaneous', value: maxSimultaneous },
              { label: 'Keys Affected', value: chatterKeys.length },
            ].map((item) => (
              <div key={`diag-stat-${item.label}`}>
                <p style={{ color: 'var(--muted-foreground)' }}>{item.label}</p>
                <p className="font-mono font-semibold" style={{ color: 'var(--foreground)' }}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}