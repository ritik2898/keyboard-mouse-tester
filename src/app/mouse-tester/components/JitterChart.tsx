'use client';

import React from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

interface JitterChartProps {
  jitterData: { id: string; dx: number; dy: number; t: number }[];
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: { payload: { dx: number; dy: number } }[];
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div
      className="px-3 py-2 rounded-lg text-xs"
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
        fontFamily: 'var(--font-mono)',
      }}
    >
      <p style={{ color: 'var(--foreground)' }}>
        dx: <span style={{ color: 'var(--primary)' }}>{d.dx.toFixed(2)}</span>px
      </p>
      <p style={{ color: 'var(--foreground)' }}>
        dy: <span style={{ color: 'var(--primary)' }}>{d.dy.toFixed(2)}</span>px
      </p>
    </div>
  );
}

export default function JitterChart({ jitterData }: JitterChartProps) {
  const chartData = jitterData.map((d) => ({ x: d.dx, y: d.dy, id: d.id }));

  return (
    <div
      className="rounded-xl overflow-hidden h-full"
      style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
    >
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <h3 className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>
          Jitter Analysis
        </h3>
        <span className="text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>
          {jitterData.length} samples
        </span>
      </div>

      {jitterData.length === 0 ? (
        <div className="flex flex-col items-center justify-center" style={{ height: '280px' }}>
          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
            Move the mouse slowly to capture jitter data
          </p>
        </div>
      ) : (
        <div className="p-4" style={{ height: '280px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border)"
                opacity={0.5}
              />
              <XAxis
                type="number"
                dataKey="x"
                domain={[-5, 5]}
                tick={{ fontSize: 10, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}
                tickLine={false}
                axisLine={false}
                label={{ value: 'ΔX (px)', position: 'insideBottom', offset: -2, fontSize: 10, fill: 'var(--muted-foreground)' }}
              />
              <YAxis
                type="number"
                dataKey="y"
                domain={[-5, 5]}
                tick={{ fontSize: 10, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}
                tickLine={false}
                axisLine={false}
                label={{ value: 'ΔY', angle: -90, position: 'insideLeft', fontSize: 10, fill: 'var(--muted-foreground)' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine x={0} stroke="var(--border)" strokeDasharray="2 2" />
              <ReferenceLine y={0} stroke="var(--border)" strokeDasharray="2 2" />
              <Scatter
                data={chartData}
                fill="var(--primary)"
                opacity={0.7}
                r={3}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      )}

      <div
        className="px-4 pb-4"
      >
        <div
          className="p-3 rounded-lg text-xs"
          style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
        >
          <p style={{ color: 'var(--muted-foreground)' }}>
            Dots clustered near center (0,0) indicate low jitter. Spread-out dots indicate sensor noise or angle snapping.
          </p>
        </div>
      </div>
    </div>
  );
}