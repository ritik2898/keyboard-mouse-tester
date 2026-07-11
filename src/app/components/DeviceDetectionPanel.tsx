'use client';

import React, { useState, useEffect } from 'react';
import { Keyboard, Mouse, Usb, Bluetooth, Radio, CheckCircle, AlertTriangle, RefreshCw, Cpu } from 'lucide-react';
import Badge from '@/components/ui/Badge';

interface DetectedDevice {
  id: string;
  type: 'keyboard' | 'mouse';
  name: string;
  connection: 'USB' | 'Bluetooth' | '2.4GHz' | 'Unknown';
  vendor: string;
  status: 'healthy' | 'warning' | 'unknown';
  healthScore: number;
  pollingRate?: number;
  dpi?: number;
}

const mockDevices: DetectedDevice[] = [
  {
    id: 'device-kbd-001',
    type: 'keyboard',
    name: 'Redragon K552 TKL',
    connection: 'USB',
    vendor: 'Redragon',
    status: 'healthy',
    healthScore: 97,
    pollingRate: 1000,
  },
  {
    id: 'device-mouse-001',
    type: 'mouse',
    name: 'Logitech G304 LIGHTSPEED',
    connection: '2.4GHz',
    vendor: 'Logitech',
    status: 'healthy',
    healthScore: 94,
    pollingRate: 500,
    dpi: 800,
  },
];

const connectionIcon = (conn: DetectedDevice['connection']) => {
  switch (conn) {
    case 'USB': return Usb;
    case 'Bluetooth': return Bluetooth;
    case '2.4GHz': return Radio;
    default: return Cpu;
  }
};

export default function DeviceDetectionPanel() {
  const [devices, setDevices] = useState<DetectedDevice[]>([]);
  const [scanning, setScanning] = useState(true);
  const [permissionState, setPermissionState] = useState<'idle' | 'requesting' | 'granted' | 'denied'>('idle');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDevices(mockDevices);
      setScanning(false);
      setPermissionState('granted');
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const handleRescan = () => {
    setScanning(true);
    setDevices([]);
    setTimeout(() => {
      setDevices(mockDevices);
      setScanning(false);
    }, 1400);
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
            Detected Devices
          </h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
            Input devices connected to this system
          </p>
        </div>
        <button
          onClick={handleRescan}
          disabled={scanning}
          className="btn-secondary text-xs gap-1.5 px-3 py-1.5"
        >
          <RefreshCw size={13} className={scanning ? 'animate-spin' : ''} />
          {scanning ? 'Scanning...' : 'Re-scan'}
        </button>
      </div>

      {/* WebHID permission notice */}
      {permissionState === 'idle' && (
        <div
          className="flex items-center gap-3 p-4 rounded-lg mb-4"
          style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)' }}
        >
          <AlertTriangle size={16} style={{ color: 'var(--warning)', flexShrink: 0 }} />
          <div className="flex-1">
            <p className="text-sm font-medium" style={{ color: 'var(--warning)' }}>
              WebHID Permission Required
            </p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
              Grant WebHID access to detect device model, vendor, and connection type.
            </p>
          </div>
          <button className="btn-primary text-xs px-3 py-1.5" onClick={() => setPermissionState('requesting')}>
            Grant Access
          </button>
        </div>
      )}

      {scanning ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {['skeleton-device-1', 'skeleton-device-2'].map((key) => (
            <div
              key={key}
              className="p-5 rounded-lg animate-pulse"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg" style={{ background: 'var(--muted)' }} />
                <div className="flex-1 space-y-2">
                  <div className="h-4 rounded w-2/3" style={{ background: 'var(--muted)' }} />
                  <div className="h-3 rounded w-1/3" style={{ background: 'var(--muted)' }} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['s1', 's2', 's3'].map((s) => (
                  <div key={s} className="h-12 rounded" style={{ background: 'var(--muted)' }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : devices.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 rounded-lg"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <Cpu size={40} className="mb-4" style={{ color: 'var(--muted-foreground)' }} />
          <p className="text-base font-medium mb-1" style={{ color: 'var(--foreground)' }}>No devices detected</p>
          <p className="text-sm mb-4" style={{ color: 'var(--muted-foreground)' }}>
            Connect a keyboard or mouse and grant WebHID permission
          </p>
          <button onClick={handleRescan} className="btn-primary text-sm">
            <RefreshCw size={14} />
            Scan for Devices
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {devices.map((device) => {
            const DeviceIcon = device.type === 'keyboard' ? Keyboard : Mouse;
            const ConnIcon = connectionIcon(device.connection);
            const statusBadge = device.status === 'healthy' ? 'success' : device.status === 'warning' ? 'warning' : 'muted';

            return (
              <div
                key={device.id}
                className="p-5 rounded-lg transition-all duration-200 hover:border-primary/40 animate-fade-in"
                style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: 'rgba(0,212,255,0.1)', color: 'var(--primary)' }}
                    >
                      <DeviceIcon size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: 'var(--foreground)' }}>
                        {device.name}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                        {device.vendor}
                      </p>
                    </div>
                  </div>
                  <Badge variant={statusBadge} dot>
                    {device.status === 'healthy' ? 'Healthy' : device.status === 'warning' ? 'Warning' : 'Unknown'}
                  </Badge>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div
                    className="p-2.5 rounded-lg text-center"
                    style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
                  >
                    <p className="text-xs font-mono mb-0.5" style={{ color: 'var(--primary)' }}>
                      {device.pollingRate ?? '—'}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Hz</p>
                  </div>
                  <div
                    className="p-2.5 rounded-lg text-center"
                    style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
                  >
                    <p className="text-xs font-mono mb-0.5" style={{ color: 'var(--success)' }}>
                      {device.healthScore}%
                    </p>
                    <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Health</p>
                  </div>
                  <div
                    className="p-2.5 rounded-lg text-center"
                    style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
                  >
                    <p className="text-xs font-mono mb-0.5" style={{ color: 'var(--foreground)' }}>
                      {device.dpi ? `${device.dpi}` : device.type === 'keyboard' ? 'TKL' : '—'}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                      {device.dpi ? 'DPI' : 'Layout'}
                    </p>
                  </div>
                </div>

                {/* Connection + action */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <ConnIcon size={13} style={{ color: 'var(--muted-foreground)' }} />
                    <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                      {device.connection}
                    </span>
                    <CheckCircle size={12} style={{ color: 'var(--success)' }} />
                  </div>
                  <a
                    href={device.type === 'keyboard' ? '/keyboard-tester' : '/mouse-tester'}
                    className="text-xs font-medium transition-colors hover:text-primary"
                    style={{ color: 'var(--primary)' }}
                  >
                    Run Test →
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}