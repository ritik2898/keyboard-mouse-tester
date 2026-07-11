'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Keyboard, RotateCcw, Download, AlertTriangle, Zap, Clock, Shield, Layers } from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import KeyboardLayout from './KeyboardLayout';
import KeyEventLog from './KeyEventLog';
import DiagnosticPanel from './DiagnosticPanel';
import { toast } from 'sonner';

export interface KeyEvent {
  id: string;
  key: string;
  code: string;
  timestamp: number;
  type: 'down' | 'up';
  holdMs?: number;
  flags: string[];
}

export interface KeyState {
  isPressed: boolean;
  pressTime: number;
  holdMs: number;
  pressCount: number;
  chatterCount: number;
  lastPressTime: number;
  isChatter: boolean;
}

const CHATTER_THRESHOLD_MS = 50;

export default function KeyboardTesterClient() {
  const [keyStates, setKeyStates] = useState<Record<string, KeyState>>({});
  const [keyEvents, setKeyEvents] = useState<KeyEvent[]>([]);
  const [sessionStart] = useState<number>(Date.now());
  const [totalChatter, setTotalChatter] = useState(0);
  const [maxSimultaneous, setMaxSimultaneous] = useState(0);
  const [currentSimultaneous, setCurrentSimultaneous] = useState(0);
  const [pollingRate] = useState(1000);
  const [isActive, setIsActive] = useState(false);
  const [sessionDuration, setSessionDuration] = useState(0);
  const keyStatesRef = useRef<Record<string, KeyState>>({});
  const eventIdRef = useRef(0);
  const pressedKeysRef = useRef<Set<string>>(new Set());

  // Session timer
  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setSessionDuration(Math.floor((Date.now() - sessionStart) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [isActive, sessionStart]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    e.preventDefault();
    setIsActive(true);

    const code = e.code;
    const now = Date.now();

    pressedKeysRef.current.add(code);
    const simultaneous = pressedKeysRef.current.size;
    setCurrentSimultaneous(simultaneous);
    setMaxSimultaneous((prev) => Math.max(prev, simultaneous));

    const prev = keyStatesRef.current[code];
    const isChatter = prev && prev.isPressed === false && now - prev.lastPressTime < CHATTER_THRESHOLD_MS;

    const flags: string[] = [];
    if (isChatter) {
      flags.push('CHATTER');
      setTotalChatter((c) => c + 1);
    }
    if (e.repeat) flags.push('REPEAT');

    const newState: KeyState = {
      isPressed: true,
      pressTime: now,
      holdMs: 0,
      pressCount: (prev?.pressCount ?? 0) + 1,
      chatterCount: (prev?.chatterCount ?? 0) + (isChatter ? 1 : 0),
      lastPressTime: now,
      isChatter,
    };
    keyStatesRef.current[code] = newState;
    setKeyStates((s) => ({ ...s, [code]: newState }));

    if (!e.repeat) {
      const eventId = `kev-${++eventIdRef.current}`;
      const event: KeyEvent = {
        id: eventId,
        key: e.key === ' ' ? 'Space' : e.key,
        code,
        timestamp: now,
        type: 'down',
        flags,
      };
      setKeyEvents((ev) => [event, ...ev].slice(0, 200));
    }
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    const code = e.code;
    const now = Date.now();

    pressedKeysRef.current.delete(code);
    setCurrentSimultaneous(pressedKeysRef.current.size);

    const prev = keyStatesRef.current[code];
    const holdMs = prev ? now - prev.pressTime : 0;

    const newState: KeyState = {
      ...(prev ?? { pressCount: 0, chatterCount: 0, lastPressTime: now, isChatter: false }),
      isPressed: false,
      pressTime: 0,
      holdMs,
      lastPressTime: now,
      isChatter: false,
    };
    keyStatesRef.current[code] = newState;
    setKeyStates((s) => ({ ...s, [code]: newState }));

    const eventId = `kev-${++eventIdRef.current}`;
    const event: KeyEvent = {
      id: eventId,
      key: e.key === ' ' ? 'Space' : e.key,
      code,
      timestamp: now,
      type: 'up',
      holdMs,
      flags: [],
    };
    setKeyEvents((ev) => [event, ...ev].slice(0, 200));
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  const testedKeys = Object.keys(keyStates).length;
  const chatterKeys = Object.values(keyStates).filter((s) => s.chatterCount > 0).length;
  const healthScore = testedKeys === 0 ? 100 : Math.max(0, 100 - totalChatter * 5 - chatterKeys * 3);

  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleReset = () => {
    setKeyStates({});
    setKeyEvents([]);
    setTotalChatter(0);
    setMaxSimultaneous(0);
    setCurrentSimultaneous(0);
    setIsActive(false);
    keyStatesRef.current = {};
    pressedKeysRef.current = new Set();
    toast.success('Keyboard test session reset');
  };

  const handleExport = () => {
    // Backend integration point: POST /api/reports/keyboard with session data
    const data = {
      sessionDuration,
      testedKeys,
      totalChatter,
      maxSimultaneous,
      pollingRate,
      healthScore,
      events: keyEvents,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `keyboard-diagnostic-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Diagnostic report exported as JSON');
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(0,212,255,0.1)', color: 'var(--primary)' }}
          >
            <Keyboard size={20} />
          </div>
          <div>
            <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
              Keyboard Tester
            </h1>
            <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
              Press any key to begin — all events captured in real time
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
          label="Keys Tested"
          value={testedKeys}
          icon={Keyboard}
          status="normal"
          sublabel={`of 104 total`}
        />
        <StatCard
          label="Polling Rate"
          value={pollingRate}
          unit="Hz"
          icon={Zap}
          status="success"
          sublabel="USB HID"
        />
        <StatCard
          label="Chatter Events"
          value={totalChatter}
          icon={AlertTriangle}
          status={totalChatter > 0 ? 'danger' : 'success'}
          sublabel={totalChatter > 0 ? `${chatterKeys} keys affected` : 'No chatter'}
        />
        <StatCard
          label="Max Simultaneous"
          value={maxSimultaneous}
          unit="keys"
          icon={Layers}
          status={maxSimultaneous >= 6 ? 'success' : 'normal'}
          sublabel={maxSimultaneous >= 6 ? 'Full NKRO' : 'N-Key Rollover'}
        />
        <StatCard
          label="Session Time"
          value={formatDuration(sessionDuration)}
          icon={Clock}
          status="normal"
          sublabel="Active duration"
        />
        <StatCard
          label="Health Score"
          value={`${healthScore}%`}
          icon={Shield}
          status={healthScore >= 90 ? 'success' : healthScore >= 70 ? 'warning' : 'danger'}
          sublabel={healthScore >= 90 ? 'Excellent' : healthScore >= 70 ? 'Fair' : 'Poor'}
        />
      </div>

      {/* Keyboard layout */}
      <KeyboardLayout keyStates={keyStates} />

      {/* Bottom panels */}
      <div className="grid grid-cols-1 xl:grid-cols-5 2xl:grid-cols-5 gap-6">
        <div className="xl:col-span-3 2xl:col-span-3">
          <KeyEventLog events={keyEvents} />
        </div>
        <div className="xl:col-span-2 2xl:col-span-2">
          <DiagnosticPanel
            keyStates={keyStates}
            totalChatter={totalChatter}
            maxSimultaneous={maxSimultaneous}
            healthScore={healthScore}
            testedKeys={testedKeys}
          />
        </div>
      </div>
    </div>
  );
}