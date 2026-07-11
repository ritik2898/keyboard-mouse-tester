'use client';

import React, { useRef, useEffect } from 'react';
import { MousePosition, ClickEvent } from './MouseTesterClient';

interface CursorTrackingCanvasProps {
  positions: MousePosition[];
  clickEvents: ClickEvent[];
}

export default function CursorTrackingCanvas({ positions, clickEvents }: CursorTrackingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = 'rgba(30,58,95,0.4)';
    ctx.lineWidth = 0.5;
    for (let x = 0; x < canvas.width; x += 24) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 24) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    // Draw movement trail
    if (positions.length > 1) {
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(0,212,255,0.35)';
      ctx.lineWidth = 1.5;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      positions.forEach((pos, i) => {
        let x = (pos.x / window.innerWidth) * canvas.width;
        let y = (pos.y / window.innerHeight) * canvas.height;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Fade older segments
      if (positions.length > 50) {
        const fadeStart = Math.max(0, positions.length - 50);
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(0,212,255,0.7)';
        ctx.lineWidth = 2;
        for (let i = fadeStart; i < positions.length; i++) {
          const pos = positions[i];
          let x = (pos.x / window.innerWidth) * canvas.width;
          let y = (pos.y / window.innerHeight) * canvas.height;
          if (i === fadeStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    // Draw click points
    clickEvents.slice(0, 80).forEach((ev) => {
      let x = (ev.x / window.innerWidth) * canvas.width;
      let y = (ev.y / window.innerHeight) * canvas.height;

      const color = ev.button === 'left' ? ev.isDouble ?'rgba(239,68,68,0.9)' : 'rgba(0,212,255,0.9)'
        : ev.button === 'right' ?'rgba(167,139,250,0.9)' :'rgba(245,158,11,0.9)';

      // Outer ring
      ctx.beginPath();
      ctx.arc(x, y, ev.isDouble ? 10 : 6, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Inner dot
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      // Double-click X marker
      if (ev.isDouble) {
        ctx.strokeStyle = 'rgba(239,68,68,0.9)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x - 5, y - 5); ctx.lineTo(x + 5, y + 5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + 5, y - 5); ctx.lineTo(x - 5, y + 5); ctx.stroke();
      }
    });

    // Current cursor position dot
    if (positions.length > 0) {
      const last = positions[positions.length - 1];
      const cx = (last.x / window.innerWidth) * canvas.width;
      const cy = (last.y / window.innerHeight) * canvas.height;

      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,212,255,0.9)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, 9, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0,212,255,0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }, [positions, clickEvents]);

  return (
    <div
      className="rounded-xl overflow-hidden h-full"
      style={{ background: 'var(--card)', border: '1px solid var(--border)', minHeight: '360px' }}
    >
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <h3 className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>
          Cursor Tracking
        </h3>
        <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--muted-foreground)' }}>
          {[
            { color: 'rgba(0,212,255,0.9)', label: 'LMB' },
            { color: 'rgba(167,139,250,0.9)', label: 'RMB' },
            { color: 'rgba(239,68,68,0.9)', label: 'Double' },
          ].map((item) => (
            <div key={`canvas-legend-${item.label}`} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
              {item.label}
            </div>
          ))}
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative w-full"
        style={{ height: '320px' }}
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ cursor: 'crosshair' }}
        />
        {positions.length === 0 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
              Move your mouse here to track cursor movement
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)', opacity: 0.6 }}>
              Click anywhere to mark click positions
            </p>
          </div>
        )}
        {positions.length > 0 && (
          <div
            className="absolute bottom-3 left-3 text-xs font-mono px-2 py-1 rounded"
            style={{ background: 'rgba(10,14,26,0.8)', color: 'var(--primary)', border: '1px solid var(--border)' }}
          >
            {positions[positions.length - 1]?.x ?? 0}, {positions[positions.length - 1]?.y ?? 0}
          </div>
        )}
      </div>
    </div>
  );
}