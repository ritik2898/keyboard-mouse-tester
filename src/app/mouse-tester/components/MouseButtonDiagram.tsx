'use client';

import React from 'react';
import { ButtonState } from './MouseTesterClient';

interface MouseButtonDiagramProps {
  buttonStates: Record<string, ButtonState>;
}

export default function MouseButtonDiagram({ buttonStates }: MouseButtonDiagramProps) {
  const left = buttonStates['left'];
  const right = buttonStates['right'];
  const middle = buttonStates['middle'];
  const back = buttonStates['back'];
  const forward = buttonStates['forward'];

  const btnStyle = (isPressed: boolean, hasDoubleClick: boolean) => ({
    background: hasDoubleClick
      ? 'rgba(239,68,68,0.3)'
      : isPressed
      ? 'rgba(0,212,255,0.3)'
      : 'var(--muted)',
    border: `1px solid ${hasDoubleClick ? 'rgba(239,68,68,0.5)' : isPressed ? 'rgba(0,212,255,0.5)' : 'var(--border)'}`,
    color: isPressed ? 'var(--primary)' : 'var(--muted-foreground)',
    boxShadow: isPressed ? '0 0 12px rgba(0,212,255,0.3)' : 'none',
    transition: 'all 0.08s ease',
  });

  return (
    <div
      className="p-5 rounded-xl"
      style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
    >
      <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--foreground)' }}>
        Button States
      </h3>

      {/* Mouse SVG diagram */}
      <div className="flex justify-center mb-5">
        <div className="relative" style={{ width: '160px' }}>
          {/* Mouse body */}
          <svg viewBox="0 0 160 240" className="w-full" style={{ maxWidth: '160px' }}>
            {/* Body outline */}
            <rect x="10" y="80" width="140" height="150" rx="70" ry="60"
              fill="var(--muted)" stroke="var(--border)" strokeWidth="1.5" />
            {/* Left button */}
            <rect x="10" y="80" width="68" height="70" rx="5"
              fill={left?.isPressed ? 'rgba(0,212,255,0.25)' : 'var(--secondary)'}
              stroke={left?.isPressed ? 'rgba(0,212,255,0.6)' : 'var(--border)'}
              strokeWidth="1.5"
              style={{ transition: 'all 0.08s ease', filter: left?.isPressed ? 'drop-shadow(0 0 6px rgba(0,212,255,0.4))' : 'none' }}
            />
            {/* Right button */}
            <rect x="82" y="80" width="68" height="70" rx="5"
              fill={right?.isPressed ? 'rgba(0,212,255,0.25)' : 'var(--secondary)'}
              stroke={right?.isPressed ? 'rgba(0,212,255,0.6)' : 'var(--border)'}
              strokeWidth="1.5"
              style={{ transition: 'all 0.08s ease', filter: right?.isPressed ? 'drop-shadow(0 0 6px rgba(0,212,255,0.4))' : 'none' }}
            />
            {/* Scroll wheel */}
            <rect x="68" y="88" width="24" height="40" rx="12"
              fill={middle?.isPressed ? 'rgba(0,212,255,0.4)' : 'var(--border)'}
              stroke={middle?.isPressed ? 'var(--primary)' : 'var(--muted-foreground)'}
              strokeWidth="1.5"
              style={{ transition: 'all 0.08s ease' }}
            />
            {/* Center divider */}
            <line x1="80" y1="80" x2="80" y2="150" stroke="var(--border)" strokeWidth="1" />
            {/* Side buttons */}
            <rect x="2" y="130" width="12" height="20" rx="3"
              fill={back?.isPressed ? 'rgba(0,212,255,0.3)' : 'var(--secondary)'}
              stroke={back?.isPressed ? 'var(--primary)' : 'var(--border)'}
              strokeWidth="1"
              style={{ transition: 'all 0.08s ease' }}
            />
            <rect x="2" y="155" width="12" height="20" rx="3"
              fill={forward?.isPressed ? 'rgba(0,212,255,0.3)' : 'var(--secondary)'}
              stroke={forward?.isPressed ? 'var(--primary)' : 'var(--border)'}
              strokeWidth="1"
              style={{ transition: 'all 0.08s ease' }}
            />
            {/* Labels */}
            <text x="44" y="120" textAnchor="middle" fontSize="10" fill={left?.isPressed ? 'var(--primary)' : 'var(--muted-foreground)'} fontFamily="var(--font-mono)">LMB</text>
            <text x="116" y="120" textAnchor="middle" fontSize="10" fill={right?.isPressed ? 'var(--primary)' : 'var(--muted-foreground)'} fontFamily="var(--font-mono)">RMB</text>
            <text x="80" y="145" textAnchor="middle" fontSize="8" fill={middle?.isPressed ? 'var(--primary)' : 'var(--muted-foreground)'} fontFamily="var(--font-mono)">MMB</text>
          </svg>

          {/* Side button labels */}
          <div className="absolute text-right" style={{ right: 'calc(100% + 4px)', top: '54%' }}>
            <p className="text-xs font-mono" style={{ color: back?.isPressed ? 'var(--primary)' : 'var(--muted-foreground)' }}>Back</p>
          </div>
          <div className="absolute text-right" style={{ right: 'calc(100% + 4px)', top: '66%' }}>
            <p className="text-xs font-mono" style={{ color: forward?.isPressed ? 'var(--primary)' : 'var(--muted-foreground)' }}>Fwd</p>
          </div>
        </div>
      </div>

      {/* Button stats table */}
      <div className="space-y-2">
        {[
          { key: 'left', label: 'Left Button', state: left },
          { key: 'right', label: 'Right Button', state: right },
          { key: 'middle', label: 'Middle / Scroll', state: middle },
          { key: 'back', label: 'Side Back', state: back },
          { key: 'forward', label: 'Side Forward', state: forward },
        ].map((btn) => (
          <div
            key={`btn-stat-${btn.key}`}
            className="flex items-center justify-between px-3 py-2 rounded-lg"
            style={{
              background: btn.state?.isPressed ? 'rgba(0,212,255,0.06)' : 'var(--muted)',
              border: `1px solid ${btn.state?.isPressed ? 'rgba(0,212,255,0.2)' : 'var(--border)'}`,
            }}
          >
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  background: btn.state?.isPressed
                    ? 'var(--primary)'
                    : btn.state?.doubleClickCount ?? 0 > 0
                    ? 'var(--danger)'
                    : 'var(--muted-foreground)',
                }}
              />
              <span className="text-xs font-medium" style={{ color: 'var(--foreground)' }}>
                {btn.label}
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono">
              <span style={{ color: 'var(--muted-foreground)' }}>
                {btn.state?.pressCount ?? 0}×
              </span>
              {(btn.state?.doubleClickCount ?? 0) > 0 && (
                <span style={{ color: 'var(--danger)' }}>
                  {btn.state?.doubleClickCount}× DC
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}