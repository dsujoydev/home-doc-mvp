'use client';
import RouteProtection from '@/components/auth/route-protection';
import { useAuth } from '@/hooks/use-auth';
import { ROLES } from '@/lib/auth/auth-config';

export default function DoctorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // No need for authorization checks - middleware handles it
  const { user } = useAuth();

  return (
    <RouteProtection
      allowedRoles={[ROLES.DOCTOR]}
      userRole={user?.role as ROLES}
    >
      <div className="doctor-layout">
        {/* Doctor-specific navigation component could go here */}
        <main>{children}</main>
      </div>
    </RouteProtection>
  );
}
