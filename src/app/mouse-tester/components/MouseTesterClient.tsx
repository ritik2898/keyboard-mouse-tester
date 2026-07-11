'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Mouse, RotateCcw, Download, AlertTriangle, Activity, Zap, Target, Shield,  } from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import MouseButtonDiagram from './MouseButtonDiagram';
import CursorTrackingCanvas from './CursorTrackingCanvas';
import ClickEventLog from './ClickEventLog';
import JitterChart from './JitterChart';
import ScrollTester from './ScrollTester';
import { toast } from 'sonner';

export interface ClickEvent {
  id: string;
  button: 'left' | 'right' | 'middle' | 'back' | 'forward';
  x: number;
  y: number;
  timestamp: number;
  isDouble: boolean;
  intervalMs?: number;
}

export interface MousePosition {
  x: number;
  y: number;
  timestamp: number;
}

export interface ButtonState {
  isPressed: boolean;
  pressCount: number;
  doubleClickCount: number;
  lastPressTime: number;
}

const DOUBLE_CLICK_THRESHOLD = 300;

export default function MouseTesterClient() {
  const [buttonStates, setButtonStates] = useState<Record<string, ButtonState>>({
    left: { isPressed: false, pressCount: 0, doubleClickCount: 0, lastPressTime: 0 },
    right: { isPressed: false, pressCount: 0, doubleClickCount: 0, lastPressTime: 0 },
    middle: { isPressed: false, pressCount: 0, doubleClickCount: 0, lastPressTime: 0 },
    back: { isPressed: false, pressCount: 0, doubleClickCount: 0, lastPressTime: 0 },
    forward: { isPressed: false, pressCount: 0, doubleClickCount: 0, lastPressTime: 0 },
  });
  const [clickEvents, setClickEvents] = useState<ClickEvent[]>([]);
  const [positions, setPositions] = useState<MousePosition[]>([]);
  const [scrollDelta, setScrollDelta] = useState(0);
  const [scrollEvents, setScrollEvents] = useState(0);
  const [cpsHistory, setCpsHistory] = useState<number[]>([]);
  const [currentCps, setCurrentCps] = useState(0);
  const [pollingRate, setPollingRate] = useState(0);
  const [jitterData, setJitterData] = useState<{ id: string; dx: number; dy: number; t: number }[]>([]);
  const [sessionDuration, setSessionDuration] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [sessionStart] = useState(Date.now());

  const clickTimestampsRef = useRef<number[]>([]);
  const lastPositionRef = useRef<{ x: number; y: number } | null>(null);
  const pollingTimestampsRef = useRef<number[]>([]);
  const eventIdRef = useRef(0);
  const jitterIdRef = useRef(0);

  // Session timer
  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setSessionDuration(Math.floor((Date.now() - sessionStart) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [isActive, sessionStart]);

  // CPS sliding window
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      clickTimestampsRef.current = clickTimestampsRef.current.filter((t) => now - t < 1000);
      const cps = clickTimestampsRef.current.length;
      setCurrentCps(cps);
      if (cps > 0) {
        setCpsHistory((prev) => [...prev.slice(-29), cps]);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Polling rate calculation
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      pollingTimestampsRef.current = pollingTimestampsRef.current.filter((t) => now - t < 1000);
      setPollingRate(pollingTimestampsRef.current.length);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const getButtonName = (btn: number): ClickEvent['button'] => {
    switch (btn) {
      case 0: return 'left';
      case 1: return 'middle';
      case 2: return 'right';
      case 3: return 'back';
      case 4: return 'forward';
      default: return 'left';
    }
  };

  const handleMouseDown = useCallback((e: MouseEvent) => {
    setIsActive(true);
    const btn = getButtonName(e.button);
    const now = Date.now();

    setButtonStates((prev) => {
      const prevState = prev[btn];
      const interval = now - prevState.lastPressTime;
      const isDouble = interval < DOUBLE_CLICK_THRESHOLD && interval > 0;
      return {
        ...prev,
        [btn]: {
          isPressed: true,
          pressCount: prevState.pressCount + 1,
          doubleClickCount: prevState.doubleClickCount + (isDouble ? 1 : 0),
          lastPressTime: now,
        },
      };
    });

    clickTimestampsRef.current.push(now);

    setClickEvents((prev) => {
      const prevState = buttonStates[btn];
      const interval = now - prevState.lastPressTime;
      const isDouble = interval < DOUBLE_CLICK_THRESHOLD && interval > 0;
      const ev: ClickEvent = {
        id: `click-${++eventIdRef.current}`,
        button: btn,
        x: e.clientX,
        y: e.clientY,
        timestamp: now,
        isDouble,
        intervalMs: interval > 0 ? interval : undefined,
      };
      return [ev, ...prev].slice(0, 150);
    });
  }, [buttonStates]);

  const handleMouseUp = useCallback((e: MouseEvent) => {
    const btn = getButtonName(e.button);
    setButtonStates((prev) => ({
      ...prev,
      [btn]: { ...prev[btn], isPressed: false },
    }));
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const now = Date.now();
    pollingTimestampsRef.current.push(now);

    const pos: MousePosition = { x: e.clientX, y: e.clientY, timestamp: now };
    setPositions((prev) => [...prev.slice(-500), pos]);

    if (lastPositionRef.current) {
      const dx = e.clientX - lastPositionRef.current.x;
      const dy = e.clientY - lastPositionRef.current.y;
      if (Math.abs(dx) < 20 && Math.abs(dy) < 20) {
        setJitterData((prev) => [
          ...prev.slice(-99),
          { id: `jitter-${++jitterIdRef.current}`, dx, dy, t: now },
        ]);
      }
    }
    lastPositionRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleWheel = useCallback((e: WheelEvent) => {
    setScrollDelta((prev) => prev + e.deltaY);
    setScrollEvents((prev) => prev + 1);
  }, []);

  const handleContextMenu = useCallback((e: MouseEvent) => {
    e.preventDefault();
  }, []);

  useEffect(() => {
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('contextmenu', handleContextMenu);
    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [handleMouseDown, handleMouseUp, handleMouseMove, handleWheel, handleContextMenu]);

  const totalClicks = Object.values(buttonStates).reduce((s, b) => s + b.pressCount, 0);
  const totalDoubleClicks = Object.values(buttonStates).reduce((s, b) => s + b.doubleClickCount, 0);
  const jitterRms = jitterData.length > 0
    ? Math.sqrt(jitterData.reduce((s, j) => s + j.dx ** 2 + j.dy ** 2, 0) / jitterData.length).toFixed(2)
    : '0.00';
  const healthScore = Math.max(0, 100 - totalDoubleClicks * 8 - (parseFloat(jitterRms) > 2 ? 10 : 0));

  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleReset = () => {
    setButtonStates({
      left: { isPressed: false, pressCount: 0, doubleClickCount: 0, lastPressTime: 0 },
      right: { isPressed: false, pressCount: 0, doubleClickCount: 0, lastPressTime: 0 },
      middle: { isPressed: false, pressCount: 0, doubleClickCount: 0, lastPressTime: 0 },
      back: { isPressed: false, pressCount: 0, doubleClickCount: 0, lastPressTime: 0 },
      forward: { isPressed: false, pressCount: 0, doubleClickCount: 0, lastPressTime: 0 },
    });
    setClickEvents([]);
    setPositions([]);
    setScrollDelta(0);
    setScrollEvents(0);
    setCpsHistory([]);
    setCurrentCps(0);
    setJitterData([]);
    setIsActive(false);
    clickTimestampsRef.current = [];
    toast.success('Mouse test session reset');
  };

  const handleExport = () => {
    // Backend integration point: POST /api/reports/mouse with session data
    const data = {
      sessionDuration,
      totalClicks,
      totalDoubleClicks,
      pollingRate,
      jitterRms,
      scrollEvents,
      healthScore,
      buttonStates,
      events: clickEvents,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mouse-diagnostic-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Mouse diagnostic report exported as JSON');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(167,139,250,0.12)', color: '#a78bfa' }}
          >
            <Mouse size={20} />
          </div>
          <div>
            <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
              Mouse Tester
            </h1>
            <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
              Click, move, and scroll to begin — all events captured in real time
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isActive && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)' }}>
              <span className="pulse-dot" style={{ background: 'var(--success)' }} />
              <span className="text-xs font-mono" style={{ color: 'var(--success)' }}>
                {formatDuration(sessionDuration)}
              </span>
            </div>
          )}
          <button onClick={handleExport} className="btn-secondary text-xs px-3 py-1.5">
            <Download size={13} />
            Export JSON
          </button>
          <button onClick={handleReset} className="btn-danger text-xs px-3 py-1.5">
            <RotateCcw size={13} />
            Reset
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 2xl:grid-cols-6 gap-3">
        <StatCard
          label="Total Clicks"
          value={totalClicks}
          icon={Mouse}
          status="normal"
          sublabel="All buttons"
        />
        <StatCard
          label="CPS"
          value={currentCps}
          unit="c/s"
          icon={Zap}
          status={currentCps > 10 ? 'warning' : 'normal'}
          sublabel="Clicks per second"
        />
        <StatCard
          label="Double Clicks"
          value={totalDoubleClicks}
          icon={AlertTriangle}
          status={totalDoubleClicks > 0 ? 'danger' : 'success'}
          sublabel={totalDoubleClicks > 0 ? 'Hardware issue' : 'None detected'}
        />
        <StatCard
          label="Polling Rate"
          value={pollingRate}
          unit="Hz"
          icon={Activity}
          status={pollingRate >= 500 ? 'success' : 'warning'}
          sublabel="Reports/sec"
        />
        <StatCard
          label="Jitter RMS"
          value={jitterRms}
          unit="px"
          icon={Target}
          status={parseFloat(jitterRms) < 1 ? 'success' : parseFloat(jitterRms) < 2 ? 'warning' : 'danger'}
          sublabel="Movement noise"
        />
        <StatCard
          label="Health Score"
          value={`${healthScore}%`}
          icon={Shield}
          status={healthScore >= 90 ? 'success' : healthScore >= 70 ? 'warning' : 'danger'}
          sublabel={healthScore >= 90 ? 'Excellent' : 'Issues found'}
        />
      </div>

      {/* Main grid: diagram + canvas */}
      <div className="grid grid-cols-1 xl:grid-cols-5 2xl:grid-cols-5 gap-6">
        <div className="xl:col-span-2 2xl:col-span-2 space-y-4">
          <MouseButtonDiagram buttonStates={buttonStates} />
          <ScrollTester scrollDelta={scrollDelta} scrollEvents={scrollEvents} />
        </div>
        <div className="xl:col-span-3 2xl:col-span-3">
          <CursorTrackingCanvas positions={positions} clickEvents={clickEvents} />
        </div>
      </div>

      {/* Bottom panels */}
      <div className="grid grid-cols-1 xl:grid-cols-5 2xl:grid-cols-5 gap-6">
        <div className="xl:col-span-3 2xl:col-span-3">
          <ClickEventLog events={clickEvents} />
        </div>
        <div className="xl:col-span-2 2xl:col-span-2">
          <JitterChart jitterData={jitterData} />
        </div>
      </div>
    </div>
  );
}