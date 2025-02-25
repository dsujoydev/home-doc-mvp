'use client';

import RouteProtection from '@/components/auth/route-protection';
import { authClient } from '@/lib/auth/auth-client';
import { ROLES } from '@/lib/auth/auth-config';

export default async function DoctorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await authClient.getSession();
  return (
    <RouteProtection
      allowedRoles={[ROLES.DOCTOR]}
      userRole={session.data?.user.role as ROLES}
    >
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">{children}</div>
      </div>
    </RouteProtection>
  );
}
