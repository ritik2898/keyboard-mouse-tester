import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { Keyboard, Mouse, Activity, Code2, Share2 } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


export default function Footer() {
  return (
    <footer
      className="mt-16 py-10"
      style={{ borderTop: '1px solid var(--border)', background: 'var(--card)' }}
    >
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <AppLogo size={28} />
              <span className="font-semibold" style={{ color: 'var(--foreground)' }}>
                Input<span style={{ color: 'var(--primary)' }}>Insight</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
              Professional-grade input device diagnostics in your browser. No install required.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="p-2 rounded-lg transition-colors hover:text-primary" style={{ color: 'var(--muted-foreground)', border: '1px solid var(--border)' }}>
                <Code2 size={15} />
              </a>
              <a href="#" className="p-2 rounded-lg transition-colors hover:text-primary" style={{ color: 'var(--muted-foreground)', border: '1px solid var(--border)' }}>
                <Share2 size={15} />
              </a>
            </div>
          </div>

          {/* Tools */}
          <div>
            <p className="stat-label mb-3">Diagnostic Tools</p>
            <ul className="space-y-2">
              {[
                { href: '/keyboard-tester', label: 'Keyboard Tester', icon: Keyboard },
                { href: '/mouse-tester', label: 'Mouse Tester', icon: Mouse },
                { href: '/', label: 'Device Monitor', icon: Activity },
              ]?.map((item) => {
                const Icon = item?.icon;
                return (
                  <li key={`footer-${item?.href}`}>
                    <Link
                      href={item?.href}
                      className="flex items-center gap-2 text-sm transition-colors hover:text-primary"
                      style={{ color: 'var(--muted-foreground)' }}
                    >
                      <Icon size={13} />
                      {item?.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Info */}
          <div>
            <p className="stat-label mb-3">Platform</p>
            <ul className="space-y-2">
              {['WebHID API', 'Web Bluetooth API', 'WebUSB API', 'Browser-native']?.map((item) => (
                <li key={`footer-tech-${item}`} className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <p className="text-xs" style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}>
            © 2026 InputInsight — All diagnostics run locally in your browser
          </p>
          <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
            No data transmitted to servers
          </p>
        </div>
      </div>
    </footer>
  );
}