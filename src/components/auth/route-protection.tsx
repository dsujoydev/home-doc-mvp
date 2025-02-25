'use client';

import type { ROLES } from '@/lib/auth/auth-config';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface RouteProtectionProps {
  children: React.ReactNode;
  allowedRoles: ROLES[];
  userRole?: ROLES;
}

export default function RouteProtection({
  children,
  allowedRoles,
  userRole,
}: RouteProtectionProps) {
  const router = useRouter();

  useEffect(() => {
    if (!userRole) {
      router.push('/sign-in');
      return;
    }

    if (!allowedRoles.includes(userRole)) {
      router.push('/unauthorized');
    }
  }, [allowedRoles, userRole, router]);

  if (!userRole || !allowedRoles.includes(userRole)) {
    return null;
  }

  return <>{children}</>;
}
