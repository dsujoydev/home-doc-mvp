'use client';

import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface DisabledFeatureProps {
  children: ReactNode;
  message?: string;
  className?: string;
  enabled?: boolean;
}

export function DisabledFeature({
  children,
  message = 'Coming Soon',
  className,
  enabled = false,
}: DisabledFeatureProps) {
  // If enabled is true, render children normally without the disabled overlay
  if (enabled) {
    return <>{children}</>;
  }

  return (
    <div className={cn('relative group', className)}>
      {/* Original content (blurred) */}
      <div className="filter blur-[1px] pointer-events-none">{children}</div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white">
        <div className="bg-blue-600 px-4 py-2 rounded-full text-sm font-medium">
          {message}
        </div>
        <p className="mt-2 text-sm opacity-80">
          This feature is under development
        </p>
      </div>
    </div>
  );
}
