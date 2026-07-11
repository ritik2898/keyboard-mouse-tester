import React from 'react';
import Link from 'next/link';
import { Keyboard, Mouse, Zap, Shield, Activity } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


export default function HomeHero() {
  return (
    <section className="relative overflow-hidden rounded-2xl px-6 py-14 text-center grid-bg">
      {/* Background glow blobs */}
      <div
        className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full -translate-y-1/2 -translate-x-1/2 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }}
      />
      <div
        className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,107,53,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }}
      />
      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6" style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)' }}>
          <span className="pulse-dot" style={{ background: 'var(--primary)' }} />
          <span className="text-xs font-medium font-mono" style={{ color: 'var(--primary)' }}>
            Browser-native · No install required
          </span>
        </div>

        <h1 className="text-hero mb-4" style={{ color: 'var(--foreground)' }}>
          Professional Input Device{' '}
          <span style={{ color: 'var(--primary)' }}>Diagnostics</span>
        </h1>
        <p className="text-base leading-relaxed mb-8 max-w-xl mx-auto" style={{ color: 'var(--muted-foreground)' }}>
          Test your keyboard and mouse in real time — detect chatter, measure polling rate, analyze latency, and verify N-Key Rollover. All in your browser.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/keyboard-tester" className="btn-primary text-sm">
            <Keyboard size={16} />
            Test Keyboard
          </Link>
          <Link href="/mouse-tester" className="btn-secondary text-sm">
            <Mouse size={16} />
            Test Mouse
          </Link>
        </div>

        {/* Quick feature badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {[
            { icon: Zap, text: 'Sub-1ms Precision' },
            { icon: Shield, text: 'Chatter Detection' },
            { icon: Activity, text: 'Polling Rate Analysis' },
          ]?.map((item) => {
            const Icon = item?.icon;
            return (
              <div
                key={`hero-feature-${item?.text}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
                style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--muted-foreground)' }}
              >
                <Icon size={12} style={{ color: 'var(--primary)' }} />
                {item?.text}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}