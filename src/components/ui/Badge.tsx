import React from 'react';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'muted';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
}

export default function Badge({ children, variant = 'info', dot = false, className = '' }: BadgeProps) {
  return (
    <span className={`badge badge-${variant} ${className}`}>
      {dot && (
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{
            background:
              variant === 'success' ? 'var(--success)' :
              variant === 'warning' ? 'var(--warning)' :
              variant === 'danger' ? 'var(--danger)' :
              variant === 'info' ? 'var(--primary)' :
              'var(--muted-foreground)',
          }}
        />
      )}
      {children}
    </span>
  );
}