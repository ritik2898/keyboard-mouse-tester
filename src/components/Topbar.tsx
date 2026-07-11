'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import {
  Keyboard,
  Mouse,
  Home,
  Menu,
  X,
  Activity,
  Zap,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/keyboard-tester', label: 'Keyboard', icon: Keyboard },
  { href: '/mouse-tester', label: 'Mouse', icon: Mouse },
];

export default function Topbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className="sticky top-0 z-50 w-full"
        style={{
          background: 'rgba(10, 14, 26, 0.92)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <AppLogo size={32} />
              <span
                className="font-semibold text-lg hidden sm:block"
                style={{ color: 'var(--foreground)' }}
              >
                Input
                <span style={{ color: 'var(--primary)' }}>Insight</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems?.map((item) => {
                const isActive = pathname === item?.href;
                const Icon = item?.icon;
                return (
                  <Link
                    key={`nav-${item?.href}`}
                    href={item?.href}
                    className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
                  >
                    <Icon size={16} />
                    {item?.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Live indicator */}
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)' }}>
                <span className="pulse-dot" style={{ background: 'var(--success)' }} />
                <span className="text-xs font-medium" style={{ color: 'var(--success)', fontFamily: 'var(--font-mono)' }}>
                  LIVE
                </span>
              </div>

              <Link href="/keyboard-tester" className="btn-primary hidden sm:inline-flex text-xs px-3 py-1.5">
                <Zap size={13} />
                Run Test
              </Link>

              {/* Mobile hamburger */}
              <button
                className="md:hidden p-2 rounded-lg transition-colors"
                style={{ color: 'var(--muted-foreground)' }}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle mobile menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>
      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.6)' }} />
          <div
            className="absolute top-16 left-0 right-0 p-4 animate-slide-up"
            style={{ background: 'var(--card)', borderBottom: '1px solid var(--border)' }}
            onClick={(e) => e?.stopPropagation()}
          >
            <nav className="flex flex-col gap-1">
              {navItems?.map((item) => {
                const isActive = pathname === item?.href;
                const Icon = item?.icon;
                return (
                  <Link
                    key={`mobile-nav-${item?.href}`}
                    href={item?.href}
                    className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    <Icon size={16} />
                    {item?.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
              <Link
                href="/keyboard-tester"
                className="btn-primary w-full justify-center"
                onClick={() => setMobileOpen(false)}
              >
                <Activity size={15} />
                Start Diagnostic
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}