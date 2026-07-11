import React from 'react';
import Link from 'next/link';
import { Keyboard, Mouse, Activity, Shield, BarChart2, Clock, Layers, ArrowRight,  } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const features = [
  {
    id: 'feat-keyboard',
    href: '/keyboard-tester',
    icon: Keyboard,
    title: 'Keyboard Tester',
    description: 'Visual key layout with live highlights. Detect chatter, ghosting, N-Key Rollover, and stuck keys in real time.',
    tags: ['Chatter', 'NKRO', 'Ghosting'],
    accent: 'var(--primary)',
    bg: 'rgba(0,212,255,0.06)',
  },
  {
    id: 'feat-mouse',
    href: '/mouse-tester',
    icon: Mouse,
    title: 'Mouse Tester',
    description: 'Button testing, cursor tracking, CPS counter, jitter analysis, double-click detection and debounce testing.',
    tags: ['CPS', 'Jitter', 'Double-click'],
    accent: '#a78bfa',
    bg: 'rgba(167,139,250,0.06)',
  },
  {
    id: 'feat-latency',
    href: '/keyboard-tester',
    icon: Clock,
    title: 'Latency Analyzer',
    description: 'Measure input latency with sub-millisecond precision. Compare against device spec polling rates.',
    tags: ['< 1ms', 'Polling Rate'],
    accent: 'var(--warning)',
    bg: 'rgba(245,158,11,0.06)',
  },
  {
    id: 'feat-polling',
    href: '/mouse-tester',
    icon: Activity,
    title: 'Polling Rate Test',
    description: 'Verify your device reports at 125Hz, 500Hz, 1000Hz, or 8000Hz. Identify polling rate drops.',
    tags: ['1000Hz', '8000Hz'],
    accent: 'var(--success)',
    bg: 'rgba(34,197,94,0.06)',
  },
  {
    id: 'feat-nkro',
    href: '/keyboard-tester',
    icon: Layers,
    title: 'N-Key Rollover',
    description: 'Test how many simultaneous key presses your keyboard can register without ghost inputs.',
    tags: ['6-KRO', 'Full NKRO'],
    accent: '#f472b6',
    bg: 'rgba(244,114,182,0.06)',
  },
  {
    id: 'feat-health',
    href: '/',
    icon: Shield,
    title: 'Health Score',
    description: 'Composite device health score based on chatter rate, response consistency, and polling stability.',
    tags: ['Score 0–100', 'AI Engine'],
    accent: 'var(--accent)',
    bg: 'rgba(255,107,53,0.06)',
  },
];

export default function FeatureGrid() {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
            Diagnostic Tools
          </h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
            Professional-grade testing suite, all browser-native
          </p>
        </div>
        <BarChart2 size={18} style={{ color: 'var(--muted-foreground)' }} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3 gap-4">
        {features?.map((feat) => {
          const Icon = feat?.icon;
          return (
            <Link
              key={feat?.id}
              href={feat?.href}
              className="group p-5 rounded-xl transition-all duration-200 hover:scale-[1.01] block"
              style={{
                background: feat?.bg,
                border: `1px solid ${feat?.accent}22`,
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: `${feat?.accent}18`, color: feat?.accent }}
                >
                  <Icon size={18} />
                </div>
                <ArrowRight
                  size={15}
                  className="opacity-0 group-hover:opacity-100 transition-opacity -translate-x-1 group-hover:translate-x-0 transition-transform duration-150"
                  style={{ color: feat?.accent }}
                />
              </div>
              <h3 className="font-semibold text-sm mb-1.5" style={{ color: 'var(--foreground)' }}>
                {feat?.title}
              </h3>
              <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--muted-foreground)' }}>
                {feat?.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {feat?.tags?.map((tag) => (
                  <span
                    key={`${feat?.id}-tag-${tag}`}
                    className="px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{ background: `${feat?.accent}15`, color: feat?.accent, border: `1px solid ${feat?.accent}25` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}