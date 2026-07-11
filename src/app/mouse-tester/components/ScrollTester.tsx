'use client';

import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface ScrollTesterProps {
  scrollDelta: number;
  scrollEvents: number;
}

export default function ScrollTester({ scrollDelta, scrollEvents }: ScrollTesterProps) {
  const direction = scrollDelta > 0 ? 'down' : scrollDelta < 0 ? 'up' : 'neutral';
  const absTotal = Math.abs(Math.round(scrollDelta));

  return (
    <div
      className="p-5 rounded-xl"
      style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
    >
      <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--foreground)' }}>
        Scroll Wheel Tester
      </h3>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{
              background: direction === 'down' ? 'rgba(0,212,255,0.1)' : direction === 'up' ? 'rgba(167,139,250,0.1)' : 'var(--muted)',
              border: '1px solid var(--border)',
            }}
          >
            {direction === 'down' ? (
              <ArrowDown size={18} style={{ color: 'var(--primary)' }} />
            ) : direction === 'up' ? (
              <ArrowUp size={18} style={{ color: '#a78bfa' }} />
            ) : (
              <div className="w-4 h-0.5 rounded" style={{ background: 'var(--muted-foreground)' }} />
            )}
          </div>
          <div>
            <p className="text-lg font-bold tabular-nums" style={{ color: 'var(--foreground)', fontFamily: 'var(--font-mono)' }}>
              {scrollEvents}
            </p>
            <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>scroll events</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold tabular-nums" style={{ color: 'var(--primary)', fontFamily: 'var(--font-mono)' }}>
            {absTotal}
          </p>
          <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>total delta</p>
        </div>
      </div>

      {/* Scroll direction indicator */}
      <div className="flex items-center gap-2">
        <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--muted)' }}>
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{
              width: `${Math.min(100, (scrollEvents / 50) * 100)}%`,
              background: direction === 'neutral' ? 'var(--muted-foreground)' : 'var(--primary)',
            }}
          />
        </div>
        <span className="text-xs font-mono" style={{ color: 'var(--muted-foreground)', minWidth: '60px', textAlign: 'right' }}>
          {direction === 'neutral' ? 'idle' : direction}
        </span>
      </div>

      <p className="text-xs mt-3" style={{ color: 'var(--muted-foreground)' }}>
        Scroll the mouse wheel to test response and direction detection
      </p>
    </div>
  );
}